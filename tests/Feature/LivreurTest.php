<?php

namespace Tests\Feature;

use App\Models\Livreur;
use App\Models\Tournee;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class LivreurTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Carbon::setTestNow('2026-12-17');
    }

    private function livreurAvecTournee(): Livreur
    {
        $livreur = Livreur::create(['nom' => 'Karim', 'date_entree' => '2024-01-01', 'actif' => true]);
        Tournee::create([
            'livreur_id' => $livreur->id, 'date_tournee' => '2026-12-01',
            'colis_prevus' => 100, 'colis_livres' => 100, 'dnr' => 0, 'photos_conformes' => 100,
        ]);

        return $livreur;
    }

    public function test_la_liste_affiche_le_nombre_de_tournees(): void
    {
        $this->livreurAvecTournee();

        $this->get(route('livreurs.index'))
            ->assertInertia(fn (Assert $page) => $page->component('Livreurs/Index')->where('livreurs.0.tournees_count', 1));
    }

    public function test_un_livreur_peut_etre_ajoute(): void
    {
        $this->post(route('livreurs.store'), ['nom' => 'Sophie Martin', 'date_entree' => '2026-12-01', 'actif' => true])
            ->assertRedirect(route('livreurs.index'));

        $this->assertDatabaseHas('livreurs', ['nom' => 'Sophie Martin', 'actif' => true]);
    }

    public function test_un_livreur_peut_etre_modifie_et_desactive(): void
    {
        $livreur = $this->livreurAvecTournee();

        $this->put(route('livreurs.update', $livreur), ['nom' => 'Karim B.', 'date_entree' => '2024-01-01', 'actif' => false])
            ->assertRedirect(route('livreurs.index'));

        $this->assertDatabaseHas('livreurs', ['id' => $livreur->id, 'nom' => 'Karim B.', 'actif' => false]);
    }

    public function test_la_date_d_entree_ne_peut_pas_suivre_la_premiere_tournee(): void
    {
        $livreur = $this->livreurAvecTournee();

        $this->put(route('livreurs.update', $livreur), ['nom' => 'Karim', 'date_entree' => '2026-12-05', 'actif' => true])
            ->assertSessionHasErrors('date_entree');
    }

    public function test_un_livreur_sans_tournee_peut_etre_supprime(): void
    {
        $livreur = Livreur::create(['nom' => 'Nouveau', 'date_entree' => '2026-12-01', 'actif' => true]);

        $this->delete(route('livreurs.destroy', $livreur))->assertRedirect(route('livreurs.index'));

        $this->assertModelMissing($livreur);
    }

    public function test_un_livreur_avec_tournees_n_est_pas_supprime(): void
    {
        $livreur = $this->livreurAvecTournee();

        $this->delete(route('livreurs.destroy', $livreur))->assertSessionHas('error');

        $this->assertModelExists($livreur);
    }
}
