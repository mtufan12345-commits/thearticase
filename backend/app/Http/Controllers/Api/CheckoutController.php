<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\NewOrderNotification;
use App\Mail\OrderConfirmation;
use App\Mail\PaymentFailed;
use App\Mail\PaymentFailedNotification;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class CheckoutController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'caseType' => 'required|string|in:test,standard,premium',
            'threeDPrint' => 'required|boolean',
            'designType' => 'required|string',
            'amount' => 'required|numeric|min:0.01',
            'customerName' => 'required|string|max:255',
            'customerEmail' => 'required|email|max:255',
            'customerPhone' => 'nullable|string|max:50',
            'phoneModel' => 'required|string|max:255',
            'shippingAddress' => 'required|string|max:500',
            'designImageUrl' => 'nullable|string|max:500',
        ]);

        // Layer 3 — defense-in-depth: if customer picked their own photo,
        // we MUST have a working file. Block the order otherwise — admin
        // can't print a hoesje without a design.
        $isOwnPhoto = $validated['designType'] === 'Eigen foto';
        if ($isOwnPhoto) {
            $url = $validated['designImageUrl'] ?? null;
            if (!$url) {
                return response()->json([
                    'error' => 'design_required',
                    'message' => 'Je hebt een eigen foto gekozen maar de upload is niet doorgekomen. Verwijder de foto, upload opnieuw, en probeer dan af te rekenen.',
                ], 422);
            }
            // Verify the file actually exists on disk (URL was reported but
            // file never landed on the server — defends against rogue clients
            // posting fake URLs).
            $relativePath = ltrim($url, '/');
            $absolutePath = base_path('../public/' . $relativePath);
            if (!file_exists($absolutePath)) {
                Log::warning('Checkout rejected — designImageUrl points to missing file', [
                    'url' => $url,
                    'absolutePath' => $absolutePath,
                ]);
                return response()->json([
                    'error' => 'design_file_missing',
                    'message' => 'De geüploade foto kon niet worden gevonden op de server. Upload de foto opnieuw en probeer dan af te rekenen.',
                ], 422);
            }
        }

        $orderId = 'TAC-' . now()->timestamp . rand(100, 999);

        $order = Order::create([
            'order_id' => $orderId,
            'status' => 'pending',
            'case_type' => $validated['caseType'],
            'three_d_print' => $validated['threeDPrint'],
            'design_type' => $validated['designType'],
            'amount' => $validated['amount'],
            'customer_name' => $validated['customerName'],
            'customer_email' => $validated['customerEmail'],
            'customer_phone' => $validated['customerPhone'] ?? null,
            'phone_model' => $validated['phoneModel'],
            'shipping_address' => $validated['shippingAddress'],
            'design_image_url' => $validated['designImageUrl'] ?? null,
        ]);

        $mollieKey = config('services.mollie.key');
        if (!$mollieKey) {
            return response()->json([
                'checkoutUrl' => null,
                'orderId' => $orderId,
                'fallback' => true,
            ]);
        }

        $caseLabel = match ($validated['caseType']) {
            'premium' => 'Magnetisch Hoesje',
            'standard' => 'Softcase Hoesje',
            'test' => 'Testhoesje',
            default => 'Hoesje',
        };

        $description = $validated['threeDPrint']
            ? "{$caseLabel} + 3D Print — {$orderId}"
            : "{$caseLabel} — {$orderId}";

        try {
            $response = Http::withToken($mollieKey)->post('https://api.mollie.com/v2/payments', [
                'amount' => [
                    'currency' => 'EUR',
                    'value' => number_format($validated['amount'], 2, '.', ''),
                ],
                'description' => $description,
                'redirectUrl' => config('app.url') . "/webshop/bedankt?order={$orderId}",
                'webhookUrl' => config('app.url') . '/api/webhook/mollie',
                'metadata' => [
                    'order_id' => $orderId,
                ],
            ]);

            if ($response->failed()) {
                Log::error('Mollie payment creation failed', [
                    'status' => $response->status(),
                    'body' => $response->body(),
                ]);
                return response()->json([
                    'checkoutUrl' => null,
                    'orderId' => $orderId,
                    'fallback' => true,
                ]);
            }

            $payment = $response->json();
            $order->update(['mollie_payment_id' => $payment['id']]);

            return response()->json([
                'checkoutUrl' => $payment['_links']['checkout']['href'],
                'orderId' => $orderId,
                'paymentId' => $payment['id'],
            ]);
        } catch (\Exception $e) {
            Log::error('Checkout error', ['error' => $e->getMessage()]);
            return response()->json([
                'checkoutUrl' => null,
                'orderId' => $orderId,
                'fallback' => true,
            ]);
        }
    }

    public function webhook(Request $request): JsonResponse
    {
        $paymentId = $request->input('id');
        $mollieKey = config('services.mollie.key');

        if (!$paymentId || !$mollieKey) {
            return response()->json(['error' => 'Invalid'], 400);
        }

        try {
            $response = Http::withToken($mollieKey)
                ->get("https://api.mollie.com/v2/payments/{$paymentId}");

            if ($response->failed()) {
                Log::error('Mollie webhook fetch failed', ['paymentId' => $paymentId]);
                return response()->json(['error' => 'Mollie error'], 500);
            }

            $payment = $response->json();
            $orderId = $payment['metadata']['order_id'] ?? null;

            $order = $orderId ? Order::where('order_id', $orderId)->first() : null;

            if (!$order) {
                $order = Order::where('mollie_payment_id', $paymentId)->first();
            }

            if (!$order) {
                Log::warning('Webhook for unknown order', [
                    'paymentId' => $paymentId,
                    'orderId' => $orderId,
                ]);
                return response()->json(['received' => true]);
            }

            $mollieStatus = $payment['status'];
            Log::info("Mollie webhook: {$orderId} → {$mollieStatus}");

            if ($mollieStatus === 'paid' && $order->status !== 'paid') {
                $consumerName = $payment['details']['consumerName'] ?? null;
                $order->update([
                    'status' => 'paid',
                    'mollie_payment_id' => $paymentId,
                    'paid_at' => now(),
                    'consumer_name' => $consumerName,
                    'payment_method' => $payment['method'] ?? null,
                ]);

                // Telegram notification — instant ops alert.
                $tgToken = env('TELEGRAM_BOT_TOKEN');
                $tgChat = env('TELEGRAM_CHAT_ID');
                if ($tgToken && $tgChat) {
                    $msg = "💰 <b>Nieuwe Bestelling Betaald</b>\n\n"
                        . "Order: <code>{$order->order_id}</code>\n"
                        . "Bedrag: <b>EUR {$order->amount}</b>\n"
                        . "Hoesje: " . ($order->case_type ?: '-') . "\n"
                        . "3D Print: " . ($order->three_d_print ? 'Ja' : 'Nee') . "\n"
                        . "Telefoon: " . ($order->phone_model ?: '-') . "\n"
                        . "Klant: " . ($order->customer_name ?: '-') . "\n"
                        . "Email: " . ($order->customer_email ?: '-') . "\n"
                        . "Adres: " . ($order->shipping_address ?: '-') . "\n"
                        . ($order->design_image_url ? "Design: https://thearticase.nl{$order->design_image_url}\n" : '')
                        . "\nAdmin: https://thearticase.nl/admin/orders/{$order->id}/edit";
                    try {
                        Http::asJson()->post("https://api.telegram.org/bot{$tgToken}/sendMessage", [
                            'chat_id' => $tgChat,
                            'text' => $msg,
                            'parse_mode' => 'HTML',
                            'disable_web_page_preview' => true,
                        ]);
                    } catch (\Exception $e) {
                        Log::warning('Telegram notification failed', ['error' => $e->getMessage()]);
                    }
                }

                if ($order->customer_email) {
                    Mail::to($order->customer_email)->send(new OrderConfirmation($order));
                }

                Mail::to(config('mail.from.address'))->send(new NewOrderNotification($order));
            } elseif (in_array($mollieStatus, ['canceled', 'expired', 'failed']) && $order->status !== 'cancelled') {
                $order->update(['status' => 'cancelled']);

                if ($order->customer_email) {
                    Mail::to($order->customer_email)->send(new PaymentFailed($order));
                }

                Mail::to(config('mail.from.address'))->send(new PaymentFailedNotification($order));
            }

            return response()->json(['received' => true]);
        } catch (\Exception $e) {
            Log::error('Webhook error', ['error' => $e->getMessage()]);
            return response()->json(['error' => 'Server error'], 500);
        }
    }
}
