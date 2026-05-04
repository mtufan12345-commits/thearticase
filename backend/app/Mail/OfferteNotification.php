<?php

namespace App\Mail;

use App\Models\OfferteAanvraag;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class OfferteNotification extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public OfferteAanvraag $offerte) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "Nieuwe offerte-aanvraag: {$this->offerte->event_type} — {$this->offerte->naam}",
            replyTo: [$this->offerte->email],
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.offerte-notification',
        );
    }
}
