<?php

namespace Database\Seeders;

use App\Models\Livreur;
use Illuminate\Database\Seeder;

/** Livreurs aux noms aléatoires (Faker fr_FR). */
class LivreurSeeder extends Seeder
{
    private const NB_ACTIFS = 10;

    private const NB_NOUVELLES_RECRUES = 2;

    private const NB_INACTIFS = 2;

    public function run(): void
    {
        Livreur::factory()->count(self::NB_ACTIFS)->create();
        Livreur::factory()->count(self::NB_NOUVELLES_RECRUES)->nouvelleRecrue()->create();
        Livreur::factory()->count(self::NB_INACTIFS)->inactif()->create();
    }
}
