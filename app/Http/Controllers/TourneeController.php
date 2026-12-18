<?php

namespace App\Http\Controllers;

use App\Http\Requests\TourneeRequest;
use App\Models\Livreur;
use App\Models\Tournee;
use App\Support\Period;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TourneeController extends Controller
{
    /** Clé de session mémorisant la liste filtrée, pour y revenir après une modification. */
    private const SESSION_RETOUR = 'tournees.retour';

    /** Liste des tournées filtrée par livreur et par période. */
    public function index(Request $request): Response
    {
        $period = Period::fromRequest($request);
        $livreurId = $request->integer('livreur_id') ?: null;

        $request->session()->put(self::SESSION_RETOUR, $request->fullUrl());

        $tournees = Tournee::query()
            ->with('livreur:id,nom')
            ->surPeriode($period)
            ->duLivreur($livreurId)
            ->orderByDesc('date_tournee')
            ->orderBy('livreur_id')
            ->paginate(config('performance.tournees_par_page'))
            ->withQueryString();

        return Inertia::render('Tournees/Index', [
            'tournees' => $tournees,
            'livreurs' => Livreur::orderBy('nom')->get(['id', 'nom', 'actif']),
            'filters' => [...$period->toArray(), 'livreur_id' => $livreurId],
        ]);
    }

    /** Formulaire de saisie des résultats d'une tournée. */
    public function create(): Response
    {
        return Inertia::render('Tournees/Create', [
            'livreurs' => Livreur::actifs()->orderBy('nom')->get(['id', 'nom', 'date_entree', 'actif']),
        ]);
    }

    public function store(TourneeRequest $request): RedirectResponse
    {
        $tournee = Tournee::create($request->validated());

        return $this->retourListe($request, "Tournée du {$this->libelle($tournee)} enregistrée.");
    }

    public function edit(Tournee $tournee): Response
    {
        return Inertia::render('Tournees/Edit', [
            'tournee' => $tournee->load('livreur:id,nom'),
            // Livreurs actifs + le livreur actuel de la tournée, même s'il est inactif.
            'livreurs' => Livreur::query()
                ->where(fn ($q) => $q->where('actif', true)->orWhere('id', $tournee->livreur_id))
                ->orderBy('nom')
                ->get(['id', 'nom', 'date_entree', 'actif']),
        ]);
    }

    public function update(TourneeRequest $request, Tournee $tournee): RedirectResponse
    {
        $tournee->update($request->validated());

        return $this->retourListe($request, "Tournée du {$this->libelle($tournee)} modifiée.");
    }

    public function destroy(Request $request, Tournee $tournee): RedirectResponse
    {
        $libelle = $this->libelle($tournee);
        $tournee->delete();

        return $this->retourListe($request, "Tournée du {$libelle} supprimée.");
    }

    /** Revient à la liste avec les filtres utilisés en dernier. */
    private function retourListe(Request $request, string $message): RedirectResponse
    {
        return redirect()
            ->to($request->session()->get(self::SESSION_RETOUR, route('tournees.index')))
            ->with('success', $message);
    }

    private function libelle(Tournee $tournee): string
    {
        $tournee->loadMissing('livreur:id,nom');

        return "{$tournee->date_tournee->format('d/m/Y')} ({$tournee->livreur->nom})";
    }
}
