<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\OfferteConfirmation;
use App\Mail\OfferteNotification;
use App\Models\OfferteAanvraag;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class OfferteController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'naam' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'telefoon' => 'required|string|max:50',
            'bedrijf' => 'nullable|string|max:255',
            'eventType' => 'required|string|max:255',
            'datum' => 'nullable|date',
            'aantalGasten' => 'nullable|string|max:50',
            'machine' => 'nullable|string|max:255',
            'bericht' => 'required|string|min:10',
        ]);

        $offerte = OfferteAanvraag::create([
            'naam' => $validated['naam'],
            'email' => $validated['email'],
            'telefoon' => $validated['telefoon'],
            'bedrijf' => $validated['bedrijf'] ?? null,
            'event_type' => $validated['eventType'],
            'datum' => $validated['datum'] ?? null,
            'aantal_gasten' => $validated['aantalGasten'] ?? null,
            'machine' => $validated['machine'] ?? null,
            'bericht' => $validated['bericht'],
        ]);

        try {
            Mail::to($offerte->email)->send(new OfferteConfirmation($offerte));
            Mail::to(config('mail.from.address'))->send(new OfferteNotification($offerte));
        } catch (\Exception $e) {
            Log::error('Offerte email failed', ['error' => $e->getMessage()]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Offerte-aanvraag ontvangen. We sturen binnen 24 uur een offerte.',
        ]);
    }
}
