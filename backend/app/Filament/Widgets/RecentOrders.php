<?php

namespace App\Filament\Widgets;

use App\Models\Order;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class RecentOrders extends BaseWidget
{
    protected static ?int $sort = 2;

    protected int|string|array $columnSpan = 'full';

    protected static ?string $heading = 'Recente bestellingen';

    public function table(Table $table): Table
    {
        return $table
            ->query(Order::query()->latest()->limit(10))
            ->columns([
                Tables\Columns\TextColumn::make('order_id')
                    ->label('Bestelnummer'),
                Tables\Columns\TextColumn::make('case_type')
                    ->label('Type')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'test' => 'Test',
                        'standard' => 'Softcase',
                        'premium' => 'Magnetisch',
                        default => $state,
                    }),
                Tables\Columns\TextColumn::make('amount')
                    ->label('Bedrag')
                    ->money('EUR'),
                Tables\Columns\TextColumn::make('status')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'pending' => 'In afwachting',
                        'paid' => 'Betaald',
                        'shipped' => 'Verzonden',
                        'cancelled' => 'Geannuleerd',
                        default => $state,
                    })
                    ->color(fn (string $state): string => match ($state) {
                        'paid' => 'success',
                        'pending' => 'warning',
                        'shipped' => 'info',
                        'cancelled' => 'danger',
                        default => 'gray',
                    }),
                Tables\Columns\TextColumn::make('customer_email')
                    ->label('Klant'),
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Datum')
                    ->dateTime('d-m-Y H:i'),
            ])
            ->paginated(false);
    }
}
