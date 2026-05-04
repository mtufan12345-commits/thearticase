<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ContactResource\Pages;
use App\Models\Contact;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class ContactResource extends Resource
{
    protected static ?string $model = Contact::class;

    protected static ?string $navigationIcon = 'heroicon-o-envelope';

    protected static ?string $navigationGroup = 'Communicatie';

    protected static ?string $navigationLabel = 'Berichten';

    protected static ?string $modelLabel = 'Bericht';

    protected static ?string $pluralModelLabel = 'Berichten';

    protected static ?int $navigationSort = 1;

    public static function getNavigationBadge(): ?string
    {
        return static::getModel()::where('is_read', false)->count() ?: null;
    }

    public static function getNavigationBadgeColor(): string|array|null
    {
        return 'danger';
    }

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Contactbericht')
                ->schema([
                    Forms\Components\TextInput::make('naam')->disabled(),
                    Forms\Components\TextInput::make('email')->disabled(),
                    Forms\Components\TextInput::make('telefoon')->disabled(),
                    Forms\Components\TextInput::make('onderwerp')->disabled(),
                    Forms\Components\Textarea::make('bericht')
                        ->disabled()
                        ->rows(6)
                        ->columnSpanFull(),
                    Forms\Components\Toggle::make('is_read')
                        ->label('Gelezen'),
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
                Tables\Columns\TextColumn::make('email')
                    ->searchable()
                    ->copyable(),
                Tables\Columns\TextColumn::make('onderwerp')
                    ->badge(),
                Tables\Columns\TextColumn::make('bericht')
                    ->limit(50)
                    ->toggleable(),
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Datum')
                    ->dateTime('d-m-Y H:i')
                    ->sortable(),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                Tables\Filters\TernaryFilter::make('is_read')
                    ->label('Gelezen')
                    ->trueLabel('Gelezen')
                    ->falseLabel('Ongelezen'),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\Action::make('markRead')
                    ->label('Gelezen')
                    ->icon('heroicon-o-check')
                    ->visible(fn (Contact $record) => !$record->is_read)
                    ->action(fn (Contact $record) => $record->update(['is_read' => true])),
            ])
            ->bulkActions([
                Tables\Actions\BulkAction::make('markRead')
                    ->label('Markeer als gelezen')
                    ->icon('heroicon-o-check')
                    ->action(fn ($records) => $records->each(fn ($r) => $r->update(['is_read' => true]))),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListContacts::route('/'),
            'edit' => Pages\EditContact::route('/{record}/edit'),
        ];
    }
}
