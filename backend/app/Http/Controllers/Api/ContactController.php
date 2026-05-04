<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactConfirmation;
use App\Mail\ContactNotification;
use App\Models\Contact;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'naam' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'telefoon' => 'nullable|string|max:50',
            'onderwerp' => 'required|string|max:255',
            'bericht' => 'required|string|min:10',
        ]);

        $contact = Contact::create($validated);

        try {
            Mail::to($contact->email)->send(new ContactConfirmation($contact));
            Mail::to(config('mail.from.address'))->send(new ContactNotification($contact));
        } catch (\Exception $e) {
            Log::error('Contact email failed', ['error' => $e->getMessage()]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Bericht ontvangen. We nemen zo snel mogelijk contact op.',
        ]);
    }
}
