import InputError from '@/Components/ui/inputs/InputError';
import InputLabel from '@/Components/ui/inputs/InputLabel';
import InputText from '@/Components/ui/inputs/InputText';
import Button from '@/Components/ui/buttons/Button';
import Title from '@/Components/ui/text/Title';
import Paragraph from '@/Components/ui/text/Paragraph';
import Text from '@/Components/ui/text/Text';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Mot de passe oublié" />

            <div className="mb-6">
                <Title level={3} className="mb-1">
                    Mot de passe oublié
                </Title>
                <Paragraph size="sm">
                    Indiquez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
                </Paragraph>
            </div>

            {status && (
                <Text as="div" size="sm" weight="semibold" color="success" className="mb-4">
                    {status}
                </Text>
            )}

            <form onSubmit={submit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                    <InputLabel htmlFor="email" value="Email" />

                    <InputText
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />

                    <InputError message={errors.email} />
                </div>

                <Button type="submit" fullWidth className="mt-2" disabled={processing}>
                    Envoyer le lien de réinitialisation
                </Button>

                <Text as="p" size="sm" color="ink-soft" align="center">
                    <Link href={route('login')} className="font-semibold text-accent transition-colors hover:text-accent-soft">
                        Retour à la connexion
                    </Link>
                </Text>
            </form>
        </GuestLayout>
    );
}
