<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /** Données de démonstration: livreurs et tournées. */
    public function run(): void
    {
        $this->call([
            LivreurSeeder::class,
            TourneeSeeder::class,
        ]);
    }
}
