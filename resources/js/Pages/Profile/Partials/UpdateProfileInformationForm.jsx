import InputError from '@/Components/ui/inputs/InputError';
import InputLabel from '@/Components/ui/inputs/InputLabel';
import InputText from '@/Components/ui/inputs/InputText';
import Button from '@/Components/ui/buttons/Button';
import Title from '@/Components/ui/text/Title';
import Paragraph from '@/Components/ui/text/Paragraph';
import Text from '@/Components/ui/text/Text';
import { Transition } from '@headlessui/react';
import { Link, useForm, usePage } from '@inertiajs/react';

export default function UpdateProfileInformation({ mustVerifyEmail, status, className = '' }) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name: user.name,
        email: user.email,
    });

    const submit = (e) => {
        e.preventDefault();

        patch(route('profile.update'));
    };

    return (
        <section className={className}>
            <header>
                <Title level={3}>Profile Information</Title>

                <Paragraph size="sm" className="mt-1">
                    Update your account's profile information and email address.
                </Paragraph>
            </header>

            <form onSubmit={submit} className="mt-6 space-y-6">
                <div className="flex flex-col gap-1.5">
                    <InputLabel htmlFor="name" value="Name" />

                    <InputText
                        id="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        isFocused
                        autoComplete="name"
                    />

                    <InputError message={errors.name} />
                </div>

                <div className="flex flex-col gap-1.5">
                    <InputLabel htmlFor="email" value="Email" />

                    <InputText
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />

                    <InputError message={errors.email} />
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div>
                        <Paragraph size="sm" className="mt-2">
                            Your email address is unverified.
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="ms-1 rounded-md text-sm text-ink-soft underline hover:text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                            >
                                Click here to re-send the verification email.
                            </Link>
                        </Paragraph>

                        {status === 'verification-link-sent' && (
                            <Text as="div" size="sm" weight="semibold" color="success" className="mt-2">
                                A new verification link has been sent to your email address.
                            </Text>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4">
                    <Button type="submit" disabled={processing}>
                        Save
                    </Button>

                    <Transition show={recentlySuccessful} enter="transition ease-in-out" enterFrom="opacity-0" leave="transition ease-in-out" leaveTo="opacity-0">
                        <Paragraph size="sm">Saved.</Paragraph>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
