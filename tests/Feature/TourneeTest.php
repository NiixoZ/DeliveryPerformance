<?php

namespace Tests\Feature;

use App\Models\Livreur;
use App\Models\Tournee;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TourneeTest extends TestCase
{
    use RefreshDatabase;

    private Livreur $livreur;

    protected function setUp(): void
    {
        parent::setUp();
        Carbon::setTestNow('2026-12-17');
        $this->livreur = Livreur::create(['nom' => 'Karim', 'date_entree' => '2024-01-01', 'actif' => true]);
    }

    private function payload(array $overrides = []): array
    {
        return [
            'livreur_id' => $this->livreur->id,
            'date_tournee' => '2026-12-16',
            'colis_prevus' => 120,
            'colis_livres' => 118,
            'dnr' => 1,
            'photos_conformes' => 115,
            ...$overrides,
        ];
    }

    public function test_une_tournee_valide_est_enregistree(): void
    {
        $this->post(route('tournees.store'), $this->payload())
            ->assertRedirect(route('tournees.index'))
            ->assertSessionHas('success');

        $this->assertDatabaseHas('tournees', ['livreur_id' => $this->livreur->id, 'colis_livres' => 118]);
    }

    public function test_les_valeurs_incoherentes_sont_refusees(): void
    {
        $this->post(route('tournees.store'), $this->payload([
            'colis_livres' => 130,          // > colis prévus
            'photos_conformes' => 131,      // > colis livrés
            'dnr' => 131,                   // > colis livrés
        ]))->assertSessionHasErrors(['colis_livres', 'photos_conformes', 'dnr']);

        $this->assertDatabaseCount('tournees', 0);
    }

    public function test_une_seule_tournee_par_livreur_et_par_jour(): void
    {
        Tournee::create($this->payload());

        $this->post(route('tournees.store'), $this->payload())->assertSessionHasErrors('date_tournee');
    }

    public function test_date_future_ou_avant_entree_refusee(): void
    {
        $this->post(route('tournees.store'), $this->payload(['date_tournee' => '2026-12-18']))->assertSessionHasErrors('date_tournee');
        $this->post(route('tournees.store'), $this->payload(['date_tournee' => '2023-12-31']))->assertSessionHasErrors('date_tournee');
    }

    public function test_un_livreur_inactif_ne_peut_pas_etre_saisi(): void
    {
        $this->livreur->update(['actif' => false]);

        $this->post(route('tournees.store'), $this->payload())->assertSessionHasErrors('livreur_id');
    }

    public function test_la_liste_est_filtree_par_livreur_et_par_periode(): void
    {
        $autre = Livreur::create(['nom' => 'Sophie', 'date_entree' => '2024-01-01', 'actif' => true]);
        Tournee::create($this->payload(['date_tournee' => '2026-12-10']));
        Tournee::create($this->payload(['date_tournee' => '2026-11-10']));
        Tournee::create($this->payload(['livreur_id' => $autre->id, 'date_tournee' => '2026-12-10']));

        $this->get(route('tournees.index', ['livreur_id' => $this->livreur->id, 'date_debut' => '2026-12-01', 'date_fin' => '2026-12-17']))
            ->assertInertia(fn (Assert $page) => $page
                ->component('Tournees/Index')
                ->has('tournees.data', 1)
                ->where('tournees.data.0.date_tournee', '2026-12-10')
                ->where('tournees.data.0.livreur.nom', 'Karim'));
    }

    public function test_une_tournee_peut_etre_modifiee(): void
    {
        $tournee = Tournee::create($this->payload());

        $this->put(route('tournees.update', $tournee), $this->payload(['colis_livres' => 100, 'photos_conformes' => 99]))
            ->assertRedirect()
            ->assertSessionHas('success');

        $this->assertSame(100, $tournee->fresh()->colis_livres);
    }

    public function test_modifier_sa_propre_date_ne_declenche_pas_le_doublon(): void
    {
        $tournee = Tournee::create($this->payload());

        $this->put(route('tournees.update', $tournee), $this->payload())->assertSessionHasNoErrors();
    }

    public function test_la_tournee_d_un_livreur_devenu_inactif_reste_modifiable(): void
    {
        $tournee = Tournee::create($this->payload());
        $this->livreur->update(['actif' => false]);

        $this->put(route('tournees.update', $tournee), $this->payload(['dnr' => 0]))->assertSessionHasNoErrors();
    }

    public function test_une_tournee_peut_etre_supprimee(): void
    {
        $tournee = Tournee::create($this->payload());

        $this->delete(route('tournees.destroy', $tournee))->assertRedirect()->assertSessionHas('success');

        $this->assertModelMissing($tournee);
    }
}
