<?php

namespace App\Filament\Resources;

use App\Filament\Resources\OfferteAanvraagResource\Pages;
use App\Models\OfferteAanvraag;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class OfferteAanvraagResource extends Resource
{
    protected static ?string $model = OfferteAanvraag::class;

    protected static ?string $navigationIcon = 'heroicon-o-document-text';

    protected static ?string $navigationGroup = 'Communicatie';

    protected static ?string $navigationLabel = 'Offertes';

    protected static ?string $modelLabel = 'Offerte-aanvraag';

    protected static ?string $pluralModelLabel = 'Offerte-aanvragen';

    protected static ?int $navigationSort = 2;

    public static function getNavigationBadge(): ?string
    {
        return static::getModel()::where('status', 'nieuw')->count() ?: null;
    }

    public static function getNavigationBadgeColor(): string|array|null
    {
        return 'warning';
    }

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Aanvrager')
                ->schema([
                    Forms\Components\TextInput::make('naam')->disabled(),
                    Forms\Components\TextInput::make('email')->disabled(),
                    Forms\Components\TextInput::make('telefoon')->disabled(),
                    Forms\Components\TextInput::make('bedrijf')->disabled(),
                ])->columns(2),

            Forms\Components\Section::make('Evenement')
                ->schema([
                    Forms\Components\TextInput::make('event_type')
                        ->label('Type evenement')
                        ->disabled(),
                    Forms\Components\TextInput::make('datum')
                        ->disabled(),
                    Forms\Components\TextInput::make('aantal_gasten')
                        ->label('Aantal gasten')
                        ->disabled(),
                    Forms\Components\TextInput::make('machine')
                        ->label('Machine voorkeur')
                        ->disabled(),
                    Forms\Components\Textarea::make('bericht')
                        ->disabled()
                        ->rows(4)
                        ->columnSpanFull(),
                ])->columns(2),

            Forms\Components\Section::make('Afhandeling')
                ->schema([
                    Forms\Components\Select::make('status')
                        ->options([
                            'nieuw' => 'Nieuw',
                            'in_behandeling' => 'In behandeling',
                            'offerte_verstuurd' => 'Offerte verstuurd',
                            'afgewezen' => 'Afgewezen',
                        ])
                        ->required(),
                    Forms\Components\Toggle::make('is_read')
                        ->label('Gelezen'),
                    Forms\Components\Textarea::make('notes')
                        ->label('Interne notities')
                        ->rows(3)
                        ->columnSpanFull(),
                ])->columns(2),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\IconColumn::make('is_read')
                    ->label('')
                    ->boolean()
                    ->trueIcon('heroicon-o-envelope-open')
                    ->falseIcon('heroicon-o-envelope')
                    ->trueColor('gray')
                    ->falseColor('danger'),
                Tables\Columns\TextColumn::make('naam')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('bedrijf')
                    ->searchable()
                    ->placeholder('—'),
                Tables\Columns\TextColumn::make('event_type')
                    ->label('Evenement')
                    ->badge(),
                Tables\Columns\TextColumn::make('datum')
                    ->date('d-m-Y')
                    ->placeholder('—')
                    ->sortable(),
                Tables\Columns\TextColumn::make('status')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'nieuw' => 'Nieuw',
                        'in_behandeling' => 'In behandeling',
                        'offerte_verstuurd' => 'Offerte verstuurd',
                        'afgewezen' => 'Afgewezen',
                        default => $state,
                    })
                    ->color(fn (string $state): string => match ($state) {
                        'nieuw' => 'warning',
                        'in_behandeling' => 'info',
                        'offerte_verstuurd' => 'success',
                        'afgewezen' => 'danger',
                        default => 'gray',
                    }),
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Datum')
                    ->dateTime('d-m-Y H:i')
                    ->sortable(),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                Tables\Filters\SelectFilter::make('status')
                    ->options([
                        'nieuw' => 'Nieuw',
                        'in_behandeling' => 'In behandeling',
                        'offerte_verstuurd' => 'Offerte verstuurd',
                        'afgewezen' => 'Afgewezen',
                    ]),
                Tables\Filters\SelectFilter::make('event_type')
                    ->label('Evenement')
                    ->options([
                        'bruiloft' => 'Bruiloft',
                        'bedrijfsfeest' => 'Bedrijfsfeest',
                        'festival' => 'Festival',
                        'beurs' => 'Beurs',
                        'verjaardag' => 'Verjaardag',
                        'anders' => 'Anders',
                    ]),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListOfferteAanvragen::route('/'),
            'edit' => Pages\EditOfferteAanvraag::route('/{record}/edit'),
        ];
    }
}
