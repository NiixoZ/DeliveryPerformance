<?php

namespace App\Http\Controllers;

use App\Http\Requests\LivreurRequest;
use App\Models\Livreur;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class LivreurController extends Controller
{
    /** Liste des livreurs avec leur nombre de tournées. */
    public function index(): Response
    {
        return Inertia::render('Livreurs/Index', [
            'livreurs' => Livreur::query()
                ->withCount('tournees')
                ->orderByDesc('actif')
                ->orderBy('nom')
                ->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Livreurs/Create');
    }

    public function store(LivreurRequest $request): RedirectResponse
    {
        $livreur = Livreur::create($request->validated());

        return to_route('livreurs.index')->with('success', "Livreur {$livreur->nom} ajouté.");
    }

    public function edit(Livreur $livreur): Response
    {
        return Inertia::render('Livreurs/Edit', [
            'livreur' => $livreur->loadCount('tournees'),
        ]);
    }

    public function update(LivreurRequest $request, Livreur $livreur): RedirectResponse
    {
        $livreur->update($request->validated());

        return to_route('livreurs.index')->with('success', "Livreur {$livreur->nom} modifié.");
    }

    /**
     * Un livreur qui a des tournées n'est pas supprimé (son historique serait perdu):
     * il faut le désactiver.
     */
    public function destroy(Livreur $livreur): RedirectResponse
    {
        if ($livreur->tournees()->exists()) {
            return back()->with('error', "{$livreur->nom} a des tournées enregistrées: désactivez-le plutôt que de le supprimer.");
        }

        $livreur->delete();

        return to_route('livreurs.index')->with('success', "Livreur {$livreur->nom} supprimé.");
    }
}
