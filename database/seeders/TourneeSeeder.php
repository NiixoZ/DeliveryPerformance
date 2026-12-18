<?php

namespace Database\Seeders;

use App\Models\Livreur;
use App\Models\Tournee;
use Carbon\CarbonImmutable;
use Carbon\CarbonPeriod;
use Database\Factories\TourneeFactory;
use Illuminate\Database\Seeder;

/**
 * Génère l'historique des tournées (du lundi au samedi, avec des jours de repos)
 * en attribuant à chaque livreur un profil de performance tiré au sort, de sorte
 * que certains passent sous les objectifs.
 */
class TourneeSeeder extends Seeder
{
    private const JOURS_HISTORIQUE = 60;

    /** Probabilité (en %) qu'un livreur soit de repos un jour ouvré. */
    private const PROBA_REPOS = 12;

    /** Poids de tirage des profils (voir TourneeFactory::PROFILS). */
    private const POIDS_PROFILS = [
        'standard' => 55,
        'livraison_faible' => 15,
        'photos_non_conformes' => 15,
        'dnr_frequents' => 15,
    ];

    public function run(): void
    {
        $fin = CarbonImmutable::today();
        $debutHistorique = $fin->subDays(self::JOURS_HISTORIQUE);

        foreach (Livreur::all() as $livreur) {
            $profil = $this->tirerProfil();
            $debut = CarbonImmutable::parse($livreur->date_entree)->max($debutHistorique);
            // Un livreur inactif a cessé de travailler il y a quelques semaines.
            $finLivreur = $livreur->actif ? $fin : $fin->subDays(fake()->numberBetween(15, 45));

            $lignes = [];
            foreach (CarbonPeriod::create($debut, $finLivreur) as $jour) {
                if ($jour->isSunday() || fake()->boolean(self::PROBA_REPOS)) {
                    continue;
                }

                $lignes[] = Tournee::factory()->profil($profil)->make([
                    'livreur_id' => $livreur->id,
                    'date_tournee' => $jour->toDateString(),
                ])->getAttributes();
            }

            Tournee::insert($lignes);
        }
    }

    private function tirerProfil(): string
    {
        $tirage = fake()->numberBetween(1, array_sum(self::POIDS_PROFILS));

        foreach (self::POIDS_PROFILS as $profil => $poids) {
            if (($tirage -= $poids) <= 0) {
                return $profil;
            }
        }

        return array_key_first(TourneeFactory::PROFILS);
    }
}
