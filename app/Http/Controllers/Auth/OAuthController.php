<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\OAuthProviders;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

/**
 * Social login via Laravel Socialite.
 *
 * The provider passed in the URL is validated against OAuthProviders::enabled()
 * so only configured providers are ever reachable. Socialite itself is an
 * optional dependency: if it isn't installed we fail gracefully with a message
 * rather than a fatal error, which keeps the app healthy until you run
 * `composer require laravel/socialite` (plus any community driver, e.g.
 * `composer require socialiteproviders/discord`).
 */
class OAuthController extends Controller
{
    /**
     * Send the user off to the provider's consent screen.
     */
    public function redirect(string $provider): RedirectResponse
    {
        abort_unless(OAuthProviders::exists($provider), Response::HTTP_NOT_FOUND);

        if (! OAuthProviders::isEnabled($provider)) {
            return redirect()->route('login')->with(
                'status',
                "La connexion « {$provider} » n'est pas encore configurée."
            );
        }

        if (! $this->socialiteInstalled()) {
            return redirect()->route('login')->with(
                'status',
                "Connexion « {$provider} » indisponible : exécutez `composer require laravel/socialite`."
            );
        }

        return \Laravel\Socialite\Facades\Socialite::driver(OAuthProviders::driver($provider))->redirect();
    }

    /**
     * Handle the provider callback: find or create the local user, then log in.
     */
    public function callback(string $provider): RedirectResponse
    {
        $this->ensureProviderIsEnabled($provider);

        if (! $this->socialiteInstalled()) {
            return redirect()->route('login');
        }

        $oauthUser = \Laravel\Socialite\Facades\Socialite::driver(OAuthProviders::driver($provider))->user();

        if (blank($oauthUser->getEmail())) {
            return redirect()->route('login')->with(
                'status',
                "Le fournisseur « {$provider} » n'a pas partagé d'adresse email."
            );
        }

        $user = User::firstOrCreate(
            ['email' => $oauthUser->getEmail()],
            [
                'name' => $oauthUser->getName() ?: $oauthUser->getNickname() ?: 'Utilisateur',
                'password' => Hash::make(Str::random(40)),
            ],
        );

        Auth::login($user, remember: true);

        return redirect()->intended(route('dashboard', absolute: false));
    }

    /**
     * Abort unless the provider is both known and configured.
     */
    protected function ensureProviderIsEnabled(string $provider): void
    {
        abort_unless(OAuthProviders::isEnabled($provider), Response::HTTP_NOT_FOUND);
    }

    protected function socialiteInstalled(): bool
    {
        return class_exists(\Laravel\Socialite\Facades\Socialite::class);
    }
}
