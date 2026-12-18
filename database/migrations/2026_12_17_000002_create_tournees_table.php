<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tournees', function (Blueprint $table) {
            $table->id();
            $table->foreignId('livreur_id')->constrained('livreurs')->restrictOnDelete();
            $table->date('date_tournee');
            $table->unsignedInteger('colis_prevus');
            $table->unsignedInteger('colis_livres');
            $table->unsignedInteger('dnr')->default(0);
            $table->unsignedInteger('photos_conformes');

            // Une ligne = une journée de travail d'un livreur.
            $table->unique(['livreur_id', 'date_tournee']);
            $table->index('date_tournee');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tournees');
    }
};
