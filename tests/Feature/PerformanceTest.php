<?php

namespace Tests\Feature;

use App\Models\Livreur;
use App\Models\Tournee;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PerformanceTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Carbon::setTestNow('2026-12-17');
    }

    private function tournee(Livreur $livreur, string $date, int $prevus, int $livres, int $dnr, int $photos): void
    {
        Tournee::create([
            'livreur_id' => $livreur->id,
            'date_tournee' => $date,
            'colis_prevus' => $prevus,
            'colis_livres' => $livres,
            'dnr' => $dnr,
            'photos_conformes' => $photos,
        ]);
    }

    public function test_indicateurs_et_alertes_par_livreur(): void
    {
        $bon = Livreur::create(['nom' => 'A - Bon', 'date_entree' => '2024-01-01', 'actif' => true]);
        $mauvais = Livreur::create(['nom' => 'B - Mauvais', 'date_entree' => '2024-01-01', 'actif' => true]);

        // Bon: 198/200 = 99 %, photos 190/198 ≈ 95,96 %, 1 DNR.
        $this->tournee($bon, '2026-12-01', 100, 99, 1, 95);
        $this->tournee($bon, '2026-12-02', 100, 99, 0, 95);
        // Hors période: ignorée.
        $this->tournee($bon, '2026-11-30', 100, 0, 5, 0);

        // Mauvais: 97/100 = 97 %, photos 90/97 ≈ 92,8 %, 2 DNR.
        $this->tournee($mauvais, '2026-12-03', 100, 97, 2, 90);

        $this->get(route('dashboard', ['date_debut' => '2026-12-01', 'date_fin' => '2026-12-17']))
            ->assertInertia(fn (Assert $page) => $page
                ->component('Performance/Index')
                ->has('livreurs', 2)
                ->where('livreurs.0.jours_travailles', 2)
                ->where('livreurs.0.taux_livraison', 99)
                ->where('livreurs.0.dnr', 1)
                ->where('livreurs.0.sous_objectifs', false)
                ->where('livreurs.1.alertes', ['taux_livraison', 'taux_photos', 'dnr'])
                ->where('livreurs.1.sous_objectifs', true));
    }

    public function test_un_livreur_pile_aux_objectifs_n_est_pas_signale(): void
    {
        $livreur = Livreur::create(['nom' => 'Pile', 'date_entree' => '2024-01-01', 'actif' => true]);
        // 980/1000 = 98 %, 931/980 = 95 %, 1 DNR (< 2).
        $this->tournee($livreur, '2026-12-05', 1000, 980, 1, 931);

        $this->get(route('dashboard'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('livreurs.0.taux_livraison', 98)
                ->where('livreurs.0.taux_photos', 95)
                ->where('livreurs.0.alertes', []));
    }

    public function test_periode_par_defaut_mois_en_cours(): void
    {
        $this->get(route('dashboard'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('filters.date_debut', '2026-12-01')
                ->where('filters.date_fin', '2026-12-17'));
    }

    public function test_series_journalieres_et_synthese(): void
    {
        $a = Livreur::create(['nom' => 'A', 'date_entree' => '2024-01-01', 'actif' => true]);
        $b = Livreur::create(['nom' => 'B', 'date_entree' => '2024-01-01', 'actif' => true]);
        $this->tournee($a, '2026-12-01', 100, 100, 0, 100);
        $this->tournee($b, '2026-12-01', 100, 90, 2, 81);
        $this->tournee($a, '2026-12-02', 50, 50, 1, 50);

        $this->get(route('dashboard'))
            ->assertInertia(fn (Assert $page) => $page
                ->has('jours', 2)
                ->where('jours.0.date', '2026-12-01')
                ->where('jours.0.nb_tournees', 2)
                ->where('jours.0.taux_livraison', 95)
                ->where('jours.0.dnr', 2)
                ->where('synthese.nb_livreurs', 2)
                ->where('synthese.nb_sous_objectifs', 1)
                ->where('synthese.nb_alertes_dnr', 1)
                ->where('synthese.nb_tournees', 3)
                ->where('synthese.dnr', 3)
                ->where('synthese.taux_livraison', 96));
    }
}
