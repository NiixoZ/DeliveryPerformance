<?php

namespace App\Http\Controllers;

use App\Services\PerformanceService;
use App\Support\Period;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PerformanceController extends Controller
{
    /** Tableau de bord par livreur sur une période choisie. */
    public function index(Request $request, PerformanceService $performance): Response
    {
        $period = Period::fromRequest($request);
        $livreurs = $performance->parLivreur($period);

        return Inertia::render('Performance/Index', [
            'livreurs' => $livreurs,
            'synthese' => $performance->synthese($livreurs),
            'jours' => $performance->parJour($period),
            'objectifs' => $performance->objectifs(),
            'filters' => $period->toArray(),
        ]);
    }
}
