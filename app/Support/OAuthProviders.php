<?php

namespace App\Support;

/**
 * Single source of truth for which social login providers are available.
 *
 * A provider is "enabled" when it is listed in config/oauth.php AND has a
 * 'client_id' configured in config/services.php. This keeps the login screen
 * and the OAuth controller in agreement, and means the buttons appear (and the
 * routes accept a provider) purely as a function of configuration.
 */
class OAuthProviders
{
    /**
     * The whole provider catalog, shaped for the front-end (Inertia) login
     * page. Every provider is returned so its button always shows; the
     * 'enabled' flag tells whether credentials are configured yet.
     *
     * @return array<int, array{name: string, label: string, driver: string, enabled: bool}>
     */
    public static function all(): array
    {
        $providers = [];

        foreach (config('oauth.providers', []) as $name => $meta) {
            $providers[] = [
                'name' => $name,
                'label' => $meta['label'] ?? ucfirst($name),
                'driver' => $meta['driver'] ?? $name,
                'enabled' => self::isEnabled($name),
            ];
        }

        return $providers;
    }

    /**
     * Is this provider part of the catalog at all?
     */
    public static function exists(string $name): bool
    {
        return array_key_exists($name, config('oauth.providers', []));
    }

    /**
     * Is this provider both known and configured with credentials?
     */
    public static function isEnabled(string $name): bool
    {
        return self::exists($name) && filled(config("services.{$name}.client_id"));
    }

    /**
     * The Socialite driver backing a provider (defaults to its own name).
     */
    public static function driver(string $name): string
    {
        return config("oauth.providers.{$name}.driver", $name);
    }
}
