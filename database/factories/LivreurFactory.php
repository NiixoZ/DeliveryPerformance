<?php

namespace Database\Factories;

use App\Models\Livreur;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Livreur>
 */
class LivreurFactory extends Factory
{
    /** Locale Faker des noms générés. */
    private const LOCALE = 'fr_FR';

    public function definition(): array
    {
        return [
            'nom' => fake(self::LOCALE)->unique()->firstName().' '.fake(self::LOCALE)->lastName(),
            'date_entree' => fake()->dateTimeBetween('-5 years', '-3 months')->format('Y-m-d'),
            'actif' => true,
        ];
    }

    /** Livreur ayant quitté l'entreprise. */
    public function inactif(): static
    {
        return $this->state(['actif' => false]);
    }

    /** Nouvelle recrue (entrée au cours des 2 derniers mois). */
    public function nouvelleRecrue(): static
    {
        return $this->state(fn () => ['date_entree' => fake()->dateTimeBetween('-2 months', '-2 weeks')->format('Y-m-d')]);
    }
}
