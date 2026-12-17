import InputError from '@/Components/ui/inputs/InputError';
import InputLabel from '@/Components/ui/inputs/InputLabel';
import InputText from '@/Components/ui/inputs/InputText';
import Button from '@/Components/ui/buttons/Button';
import Title from '@/Components/ui/text/Title';
import Paragraph from '@/Components/ui/text/Paragraph';
import { Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { useRef } from 'react';

export default function UpdatePasswordForm({ className = '' }) {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <section className={className}>
            <header>
                <Title level={3}>Update Password</Title>

                <Paragraph size="sm" className="mt-1">
                    Ensure your account is using a long, random password to stay secure.
                </Paragraph>
            </header>

            <form onSubmit={updatePassword} className="mt-6 space-y-6">
                <div className="flex flex-col gap-1.5">
                    <InputLabel htmlFor="current_password" value="Current Password" />

                    <InputText
                        id="current_password"
                        ref={currentPasswordInput}
                        value={data.current_password}
                        onChange={(e) => setData('current_password', e.target.value)}
                        type="password"
                        autoComplete="current-password"
                    />

                    <InputError message={errors.current_password} />
                </div>

                <div className="flex flex-col gap-1.5">
                    <InputLabel htmlFor="password" value="New Password" />

                    <InputText
                        id="password"
                        ref={passwordInput}
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        type="password"
                        autoComplete="new-password"
                    />

                    <InputError message={errors.password} />
                </div>

                <div className="flex flex-col gap-1.5">
                    <InputLabel htmlFor="password_confirmation" value="Confirm Password" />

                    <InputText
                        id="password_confirmation"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        type="password"
                        autoComplete="new-password"
                    />

                    <InputError message={errors.password_confirmation} />
                </div>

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
