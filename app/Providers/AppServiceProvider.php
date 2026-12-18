<?php

namespace App\Providers;

use App\Services\PerformanceService;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        // Les objectifs viennent de config/performance.php (surchargeables via .env).
        $this->app->singleton(PerformanceService::class, fn () => new PerformanceService(config('performance.objectifs')));
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        // URLs en français: /tournees/saisie, /livreurs/{livreur}/modifier...
        Route::resourceVerbs(['create' => 'saisie', 'edit' => 'modifier']);
    }
}
