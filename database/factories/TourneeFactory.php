<?php

namespace Database\Factories;

use App\Models\Livreur;
use App\Models\Tournee;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Tournee>
 */
class TourneeFactory extends Factory
{
    /**
     * Profils de performance: plages de taux de livraison et de photos conformes,
     * et probabilité d'avoir un DNR dans la journée.
     */
    public const PROFILS = [
        'standard' => ['livraison' => [0.985, 1.0], 'photos' => [0.96, 1.0], 'proba_dnr' => 0.02],
        'livraison_faible' => ['livraison' => [0.93, 0.99], 'photos' => [0.95, 1.0], 'proba_dnr' => 0.03],
        'photos_non_conformes' => ['livraison' => [0.985, 1.0], 'photos' => [0.82, 0.95], 'proba_dnr' => 0.02],
        'dnr_frequents' => ['livraison' => [0.98, 1.0], 'photos' => [0.95, 1.0], 'proba_dnr' => 0.15],
    ];

    /** Plage du nombre de colis prévus par tournée. */
    public const COLIS_PREVUS = [90, 160];

    public function definition(): array
    {
        return [
            'livreur_id' => Livreur::factory(),
            'date_tournee' => fake()->dateTimeBetween('-2 months')->format('Y-m-d'),
            ...$this->resultats(self::PROFILS['standard']),
        ];
    }

    /** Résultats tirés selon un profil de self::PROFILS. */
    public function profil(string $nom): static
    {
        return $this->state(fn () => $this->resultats(self::PROFILS[$nom]));
    }

    private function resultats(array $profil): array
    {
        $prevus = fake()->numberBetween(...self::COLIS_PREVUS);
        $livres = min($prevus, (int) round($prevus * fake()->randomFloat(4, ...$profil['livraison'])));
        $photos = min($livres, (int) round($livres * fake()->randomFloat(4, ...$profil['photos'])));
        $dnr = fake()->boolean($profil['proba_dnr'] * 100) ? fake()->numberBetween(1, 2) : 0;

        return [
            'colis_prevus' => $prevus,
            'colis_livres' => $livres,
            'dnr' => min($dnr, $livres),
            'photos_conformes' => $photos,
        ];
    }
}
