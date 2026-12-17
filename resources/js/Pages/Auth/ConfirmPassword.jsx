import InputError from '@/Components/ui/inputs/InputError';
import InputLabel from '@/Components/ui/inputs/InputLabel';
import InputText from '@/Components/ui/inputs/InputText';
import Button from '@/Components/ui/buttons/Button';
import Title from '@/Components/ui/text/Title';
import Paragraph from '@/Components/ui/text/Paragraph';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Confirmer le mot de passe" />

            <div className="mb-6">
                <Title level={3} className="mb-1">
                    Zone sécurisée
                </Title>
                <Paragraph size="sm">Merci de confirmer votre mot de passe avant de continuer.</Paragraph>
            </div>

            <form onSubmit={submit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                    <InputLabel htmlFor="password" value="Mot de passe" />

                    <InputText
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        isFocused={true}
                        onChange={(e) => setData('password', e.target.value)}
                    />

                    <InputError message={errors.password} />
                </div>

                <Button type="submit" fullWidth className="mt-2" disabled={processing}>
                    Confirmer
                </Button>
            </form>
        </GuestLayout>
    );
}
