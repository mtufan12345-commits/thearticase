<?php

namespace App\Filament\Resources;

use App\Filament\Resources\OrderResource\Pages;
use App\Models\Order;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Support\HtmlString;

class OrderResource extends Resource
{
    protected static ?string $model = Order::class;

    protected static ?string $navigationIcon = 'heroicon-o-shopping-bag';

    protected static ?string $navigationGroup = 'Bestellingen';

    protected static ?string $navigationLabel = 'Bestellingen';

    protected static ?string $modelLabel = 'Bestelling';

    protected static ?string $pluralModelLabel = 'Bestellingen';

    protected static ?int $navigationSort = 1;

    public static function getNavigationBadge(): ?string
    {
        return static::getModel()::where('status', 'pending')->count() ?: null;
    }

    public static function getNavigationBadgeColor(): string|array|null
    {
        return 'warning';
    }

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Bestelling')
                ->schema([
                    Forms\Components\TextInput::make('order_id')
                        ->label('Bestelnummer')
                        ->disabled(),
                    Forms\Components\Select::make('case_type')
                        ->label('Hoesje type')
                        ->options([
                            'test' => 'Testhoesje',
                            'standard' => 'Softcase',
                            'premium' => 'Magnetisch',
                        ])
                        ->disabled(),
                    Forms\Components\Toggle::make('three_d_print')
                        ->label('3D Print')
                        ->disabled(),
                    Forms\Components\TextInput::make('design_type')
                        ->label('Design')
                        ->disabled(),
                    Forms\Components\TextInput::make('amount')
                        ->label('Bedrag')
                        ->prefix('€')
                        ->disabled(),
                ])->columns(2),

            Forms\Components\Section::make('Design')
                ->description('Het ontwerp dat de klant heeft geüpload (eigen foto) of gekozen template.')
                ->schema([
                    Forms\Components\Placeholder::make('design_preview')
                        ->label('')
                        ->columnSpanFull()
                        ->content(function ($record) {
                            if (!$record) {
                                return new HtmlString('<div class="text-sm text-gray-500">Nieuwe order — geen design data</div>');
                            }
                            $url = $record->design_image_url;
                            if (!$url) {
                                return new HtmlString(
                                    '<div class="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">'
                                    . '<strong>⚠️ Geen design afbeelding geüpload.</strong><br>'
                                    . 'design_type = <code>' . e($record->design_type ?? '-') . '</code><br>'
                                    . 'Vraag de klant via mail of WhatsApp om de foto opnieuw te sturen.'
                                    . '</div>'
                                );
                            }
                            $absUrl = str_starts_with($url, 'http') ? $url : 'https://thearticase.nl' . $url;
                            return new HtmlString(
                                '<div class="space-y-2">'
                                . '<a href="' . e($absUrl) . '" target="_blank" rel="noopener" class="block">'
                                . '<img src="' . e($absUrl) . '" alt="Klant design" class="max-w-md rounded-lg border border-gray-200 shadow-sm" />'
                                . '</a>'
                                . '<div class="flex items-center gap-3 text-xs text-gray-500">'
                                . '<a href="' . e($absUrl) . '" target="_blank" rel="noopener" class="text-purple-600 hover:underline">Open in nieuw tabblad ↗</a>'
                                . '<span class="text-gray-400">·</span>'
                                . '<a href="' . e($absUrl) . '" download class="text-purple-600 hover:underline">Download voor print ⬇</a>'
                                . '</div>'
                                . '<div class="text-xs text-gray-400 break-all">' . e($absUrl) . '</div>'
                                . '</div>'
                            );
                        }),
                    Forms\Components\TextInput::make('design_image_url')
                        ->label('Design URL (raw)')
                        ->disabled()
                        ->columnSpanFull(),
                ]),

            Forms\Components\Section::make('Klantgegevens')
                ->schema([
                    Forms\Components\TextInput::make('customer_name')
                        ->label('Naam'),
                    Forms\Components\TextInput::make('customer_email')
                        ->label('Email')
                        ->email(),
                    Forms\Components\TextInput::make('customer_phone')
                        ->label('Telefoon')
                        ->tel(),
                    Forms\Components\TextInput::make('phone_model')
                        ->label('Telefoonmodel'),
                    Forms\Components\Textarea::make('shipping_address')
                        ->label('Verzendadres')
                        ->rows(3)
                        ->columnSpanFull(),
                ])->columns(2),

            Forms\Components\Section::make('Status & Notities')
                ->schema([
                    Forms\Components\Select::make('status')
                        ->options([
                            'pending' => 'In afwachting',
                            'paid' => 'Betaald',
                            'shipped' => 'Verzonden',
                            'cancelled' => 'Geannuleerd',
                        ])
                        ->required(),
                    Forms\Components\TextInput::make('mollie_payment_id')
                        ->label('Mollie Payment ID')
                        ->disabled(),
                    Forms\Components\DateTimePicker::make('paid_at')
                        ->label('Betaald op'),
                    Forms\Components\DateTimePicker::make('shipped_at')
                        ->label('Verzonden op'),
                    Forms\Components\Textarea::make('notes')
                        ->label('Notities')
                        ->rows(3)
                        ->columnSpanFull(),
                ])->columns(2),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('order_id')
                    ->label('Bestelnummer')
                    ->searchable()
                    ->sortable()
                    ->copyable(),
                Tables\Columns\TextColumn::make('case_type')
                    ->label('Type')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'test' => 'Test',
                        'standard' => 'Softcase',
                        'premium' => 'Magnetisch',
                        default => $state,
                    })
                    ->color(fn (string $state): string => match ($state) {
                        'premium' => 'primary',
                        'standard' => 'gray',
                        'test' => 'warning',
                        default => 'gray',
                    }),
                Tables\Columns\TextColumn::make('amount')
                    ->label('Bedrag')
                    ->money('EUR')
                    ->sortable(),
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
                Tables\Columns\TextColumn::make('design_status')
                    ->label('Design')
                    ->state(function (\App\Models\Order $record): string {
                        if ($record->design_image_url) return 'present';
                        if ($record->design_type === 'Eigen foto') return 'missing';
                        return 'template';
                    })
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'present' => '✓ Foto',
                        'missing' => '⚠️ MIST',
                        'template' => 'Template',
                    })
                    ->color(fn (string $state): string => match ($state) {
                        'present' => 'success',
                        'missing' => 'danger',
                        'template' => 'gray',
                    })
                    ->tooltip(fn (\App\Models\Order $record): ?string =>
                        $record->design_image_url
                            ? null
                            : ($record->design_type === 'Eigen foto'
                                ? 'Klant koos eigen foto maar deze is niet binnengekomen — vraag klant om foto via mail/WhatsApp'
                                : 'Template-design — geen foto nodig')
                    ),
                Tables\Columns\ImageColumn::make('design_image_url')
                    ->label('Foto')
                    ->size(48)
                    ->circular()
                    ->toggleable(),
                Tables\Columns\TextColumn::make('customer_email')
                    ->label('Email')
                    ->searchable()
                    ->toggleable(),
                Tables\Columns\TextColumn::make('customer_name')
                    ->label('Naam')
                    ->searchable()
                    ->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\IconColumn::make('three_d_print')
                    ->label('3D')
                    ->boolean()
                    ->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Datum')
                    ->dateTime('d-m-Y H:i')
                    ->sortable(),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                Tables\Filters\SelectFilter::make('status')
                    ->options([
                        'pending' => 'In afwachting',
                        'paid' => 'Betaald',
                        'shipped' => 'Verzonden',
                        'cancelled' => 'Geannuleerd',
                    ]),
                Tables\Filters\SelectFilter::make('case_type')
                    ->label('Type')
                    ->options([
                        'test' => 'Test',
                        'standard' => 'Softcase',
                        'premium' => 'Magnetisch',
                    ]),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\Action::make('markShipped')
                    ->label('Verzonden')
                    ->icon('heroicon-o-truck')
                    ->color('info')
                    ->form([
                        Forms\Components\TextInput::make('track_trace')
                            ->label('Track & Trace URL')
                            ->placeholder('https://postnl.nl/tracktrace/...')
                            ->url()
                            ->helperText('Optioneel — wordt meegestuurd in de verzendmail naar de klant'),
                    ])
                    ->visible(fn (Order $record) => $record->status === 'paid')
                    ->action(fn (Order $record, array $data) => $record->markAsShipped($data['track_trace'] ?? null)),
            ])
            ->bulkActions([
                Tables\Actions\BulkAction::make('markShipped')
                    ->label('Markeer als verzonden')
                    ->icon('heroicon-o-truck')
                    ->requiresConfirmation()
                    ->action(fn ($records) => $records->each->markAsShipped()),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListOrders::route('/'),
            'edit' => Pages\EditOrder::route('/{record}/edit'),
        ];
    }
}
