import Button from '@/Components/ui/buttons/Button';
import Title from '@/Components/ui/text/Title';
import Paragraph from '@/Components/ui/text/Paragraph';
import Text from '@/Components/ui/text/Text';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();

        post(route('verification.send'));
    };

    return (
        <GuestLayout>
            <Head title="Vérification de l'email" />

            <div className="mb-6">
                <Title level={3} className="mb-1">
                    Vérifiez votre email
                </Title>
                <Paragraph size="sm">
                    Merci pour votre inscription ! Avant de commencer, vérifiez votre adresse email en cliquant sur le lien
                    que nous venons de vous envoyer. Si vous ne l'avez pas reçu, nous vous en enverrons volontiers un autre.
                </Paragraph>
            </div>

            {status === 'verification-link-sent' && (
                <Text as="div" size="sm" weight="semibold" color="success" className="mb-4">
                    Un nouveau lien de vérification a été envoyé à l'adresse email fournie lors de votre inscription.
                </Text>
            )}

            <form onSubmit={submit} className="flex flex-col gap-4">
                <Button type="submit" fullWidth disabled={processing}>
                    Renvoyer l'email de vérification
                </Button>

                <Text as="p" size="sm" color="ink-soft" align="center">
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="font-semibold text-accent transition-colors hover:text-accent-soft"
                    >
                        Se déconnecter
                    </Link>
                </Text>
            </form>
        </GuestLayout>
    );
}
