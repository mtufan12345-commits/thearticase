<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OfferteAanvraag extends Model
{
    protected $table = 'offerte_aanvragen';

    protected $fillable = [
        'naam',
        'email',
        'telefoon',
        'bedrijf',
        'event_type',
        'datum',
        'aantal_gasten',
        'machine',
        'bericht',
        'status',
        'notes',
        'is_read',
    ];

    protected function casts(): array
    {
        return [
            'datum' => 'date',
            'is_read' => 'boolean',
        ];
    }
}
