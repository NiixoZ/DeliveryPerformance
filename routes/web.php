<?php

use App\Http\Controllers\LivreurController;
use App\Http\Controllers\PerformanceController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TourneeController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::redirect('/', '/dashboard');

// Tableau de bord de la performance par livreur.
Route::get('/dashboard', [PerformanceController::class, 'index'])->name('dashboard');

// Tournées: liste filtrable, saisie, modification, suppression.
Route::resource('tournees', TourneeController::class)->except('show')->parameters(['tournees' => 'tournee']);

// Livreurs: liste, ajout, modification, suppression.
Route::resource('livreurs', LivreurController::class)->except('show')->parameters(['livreurs' => 'livreur']);

// Catalogue des composants du design system (projet de base).
Route::get('/design-system', fn () => Inertia::render('DesignSystem'))->name('design-system');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
