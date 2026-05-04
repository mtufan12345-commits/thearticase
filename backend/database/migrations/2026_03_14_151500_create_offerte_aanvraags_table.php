<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('offerte_aanvragen', function (Blueprint $table) {
            $table->id();
            $table->string('naam');
            $table->string('email');
            $table->string('telefoon');
            $table->string('bedrijf')->nullable();
            $table->string('event_type');
            $table->date('datum')->nullable();
            $table->string('aantal_gasten')->nullable();
            $table->string('machine')->nullable();
            $table->text('bericht');
            $table->string('status')->default('nieuw');
            $table->text('notes')->nullable();
            $table->boolean('is_read')->default(false);
            $table->timestamps();

            $table->index('status');
            $table->index('is_read');
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('offerte_aanvragen');
    }
};
