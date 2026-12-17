import SocialButton from '@/Components/ui/buttons/SocialButton';

/**
 * Social / SSO login buttons under the auth form. Renders nothing unless the
 * server passed at least one provider, so the auth page degrades to plain
 * email/password out of the box. Each button is a full-page navigation (not an
 * Inertia visit) to the OAuth redirect route.
 */
export default function SocialLogin({ providers = [] }) {
    if (!providers.length) return null;

    return (
        <div className="mt-6">
            <div className="mb-4 flex items-center gap-3">
                <span className="h-px flex-1 bg-line" />
                <span className="font-mono text-[11px] uppercase tracking-wide text-muted">ou continuer avec</span>
                <span className="h-px flex-1 bg-line" />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
                {providers.map((provider) =>
                    provider.enabled ? (
                        <SocialButton
                            key={provider.name}
                            as="a"
                            href={route('oauth.redirect', { provider: provider.name })}
                            provider={provider.name}
                            label={provider.label}
                        />
                    ) : (
                        <SocialButton
                            key={provider.name}
                            type="button"
                            provider={provider.name}
                            label={provider.label}
                            disabled
                            title="Non configuré — voir config/services.php"
                        />
                    ),
                )}
            </div>
        </div>
    );
}
