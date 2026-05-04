<?php

namespace App\Mail;

use App\Models\OfferteAanvraag;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class OfferteConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public OfferteAanvraag $offerte) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Je offerte-aanvraag is ontvangen — TheArtiCase',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.offerte-confirmation',
        );
    }
}
