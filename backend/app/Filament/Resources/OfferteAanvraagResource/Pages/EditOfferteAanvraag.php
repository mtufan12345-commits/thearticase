<?php

namespace App\Filament\Resources\OfferteAanvraagResource\Pages;

use App\Filament\Resources\OfferteAanvraagResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditOfferteAanvraag extends EditRecord
{
    protected static string $resource = OfferteAanvraagResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }
}
