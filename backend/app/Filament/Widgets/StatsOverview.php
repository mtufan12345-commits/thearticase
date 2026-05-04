<?php

namespace App\Filament\Widgets;

use App\Models\Contact;
use App\Models\OfferteAanvraag;
use App\Models\Order;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StatsOverview extends StatsOverviewWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        return [
            Stat::make('Bestellingen', Order::count())
                ->description(Order::where('status', 'pending')->count() . ' in afwachting')
                ->descriptionIcon('heroicon-o-clock')
                ->color('primary'),

            Stat::make('Omzet', '€' . number_format(Order::where('status', 'paid')->sum('amount') + Order::where('status', 'shipped')->sum('amount'), 2, ',', '.'))
                ->description('Vandaag: €' . number_format(Order::whereIn('status', ['paid', 'shipped'])->whereDate('paid_at', today())->sum('amount'), 2, ',', '.'))
                ->descriptionIcon('heroicon-o-banknotes')
                ->color('success'),

            Stat::make('Offerte-aanvragen', OfferteAanvraag::where('status', 'nieuw')->count())
                ->description('Nieuw / onbehandeld')
                ->descriptionIcon('heroicon-o-document-text')
                ->color('warning'),

            Stat::make('Ongelezen berichten', Contact::where('is_read', false)->count())
                ->description('Contactformulier')
                ->descriptionIcon('heroicon-o-envelope')
                ->color('danger'),
        ];
    }
}
