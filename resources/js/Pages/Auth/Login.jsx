import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import Checkbox from '@/Components/ui/inputs/Checkbox';
import InputError from '@/Components/ui/inputs/InputError';
import InputLabel from '@/Components/ui/inputs/InputLabel';
import InputText from '@/Components/ui/inputs/InputText';
import Button from '@/Components/ui/buttons/Button';
import Title from '@/Components/ui/text/Title';
import Paragraph from '@/Components/ui/text/Paragraph';
import Text from '@/Components/ui/text/Text';
import GuestLayout from '@/Layouts/GuestLayout';
import SocialLogin from '@/Components/auth/SocialLogin';
import cn from '@/Components/ui/utils/cn';

const COPY = {
    login: { title: 'Connexion', subtitle: 'Content de vous revoir. Connectez-vous pour continuer.' },
    register: { title: 'Créer un compte', subtitle: 'Quelques informations et vous êtes prêt à démarrer.' },
};

export default function Login({ status, canResetPassword, initialTab = 'login', oauthProviders = [] }) {
    const [tab, setTab] = useState(initialTab === 'register' ? 'register' : 'login');

    const loginForm = useForm({ email: '', password: '', remember: false });
    const registerForm = useForm({ name: '', email: '', password: '', password_confirmation: '' });

    const switchTab = (next) => {
        if (next === tab) return;
        setTab(next);
        // Keep the URL honest (/login ↔ /register) without a full Inertia visit.
        window.history.replaceState(window.history.state, '', route(next));
    };

    const submitLogin = (e) => {
        e.preventDefault();
        loginForm.post(route('login'), { onFinish: () => loginForm.reset('password') });
    };

    const submitRegister = (e) => {
        e.preventDefault();
        registerForm.post(route('register'), { onFinish: () => registerForm.reset('password', 'password_confirmation') });
    };

    return (
        <GuestLayout>
            <Head title={COPY[tab].title} />

            {/* Segmented tab control */}
            <div className="mb-6 flex gap-1 rounded-[12px] bg-bg p-1.5">
                {['login', 'register'].map((key) => (
                    <button
                        key={key}
                        type="button"
                        onClick={() => switchTab(key)}
                        data-cursor
                        className={cn(
                            'flex-1 rounded-[8px] border-none px-3.5 py-2.5 text-[13.5px] font-semibold transition-colors duration-200',
                            tab === key ? 'bg-accent text-accent-ink shadow-[0_6px_16px_-6px_var(--accent)]' : 'bg-transparent text-muted hover:text-ink',
                        )}
                    >
                        {key === 'login' ? 'Connexion' : 'Inscription'}
                    </button>
                ))}
            </div>

            <div className="mb-6">
                <Title level={3} className="mb-1">
                    {COPY[tab].title}
                </Title>
                <Paragraph size="sm">{COPY[tab].subtitle}</Paragraph>
            </div>

            {status && (
                <Text as="div" size="sm" weight="semibold" color="success" className="mb-4">
                    {status}
                </Text>
            )}

            {tab === 'login' ? (
                <form onSubmit={submitLogin} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <InputLabel htmlFor="login_email" value="Email" />
                        <InputText
                            id="login_email"
                            type="email"
                            name="email"
                            value={loginForm.data.email}
                            autoComplete="username"
                            isFocused={true}
                            onChange={(e) => loginForm.setData('email', e.target.value)}
                        />
                        <InputError message={loginForm.errors.email} />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <InputLabel htmlFor="login_password" value="Mot de passe" />
                        <InputText
                            id="login_password"
                            type="password"
                            name="password"
                            value={loginForm.data.password}
                            autoComplete="current-password"
                            onChange={(e) => loginForm.setData('password', e.target.value)}
                        />
                        <InputError message={loginForm.errors.password} />
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <Checkbox
                            label="Se souvenir de moi"
                            name="remember"
                            checked={loginForm.data.remember}
                            onChange={(e) => loginForm.setData('remember', e.target.checked)}
                        />
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-sm font-medium text-accent transition-colors hover:text-accent-soft focus:outline-none"
                            >
                                Mot de passe oublié ?
                            </Link>
                        )}
                    </div>

                    <Button type="submit" fullWidth className="mt-2" disabled={loginForm.processing}>
                        Se connecter
                    </Button>
                </form>
            ) : (
                <form onSubmit={submitRegister} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <InputLabel htmlFor="register_name" value="Nom" />
                        <InputText
                            id="register_name"
                            name="name"
                            value={registerForm.data.name}
                            autoComplete="name"
                            isFocused={true}
                            onChange={(e) => registerForm.setData('name', e.target.value)}
                            required
                        />
                        <InputError message={registerForm.errors.name} />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <InputLabel htmlFor="register_email" value="Email" />
                        <InputText
                            id="register_email"
                            type="email"
                            name="email"
                            value={registerForm.data.email}
                            autoComplete="username"
                            onChange={(e) => registerForm.setData('email', e.target.value)}
                            required
                        />
                        <InputError message={registerForm.errors.email} />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <InputLabel htmlFor="register_password" value="Mot de passe" />
                        <InputText
                            id="register_password"
                            type="password"
                            name="password"
                            value={registerForm.data.password}
                            autoComplete="new-password"
                            onChange={(e) => registerForm.setData('password', e.target.value)}
                            required
                        />
                        <InputError message={registerForm.errors.password} />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <InputLabel htmlFor="register_password_confirmation" value="Confirmer le mot de passe" />
                        <InputText
                            id="register_password_confirmation"
                            type="password"
                            name="password_confirmation"
                            value={registerForm.data.password_confirmation}
                            autoComplete="new-password"
                            onChange={(e) => registerForm.setData('password_confirmation', e.target.value)}
                            required
                        />
                        <InputError message={registerForm.errors.password_confirmation} />
                    </div>

                    <Button type="submit" fullWidth className="mt-2" disabled={registerForm.processing}>
                        S'inscrire
                    </Button>
                </form>
            )}

            <SocialLogin providers={oauthProviders} />
        </GuestLayout>
    );
}
