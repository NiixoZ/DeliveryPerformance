import Logo from '@/Components/ui/branding/Logo';
import NavLink from '@/Components/ui/navigation/NavLink';
import ResponsiveNavLink from '@/Components/ui/navigation/ResponsiveNavLink';
import DropdownMenu from '@/Components/ui/navigation/DropdownMenu';
import IconButton from '@/Components/ui/buttons/IconButton';
import ThemeToggle from '@/Components/ui/theme/ThemeToggle';
import Text from '@/Components/ui/text/Text';
import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;

    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        <div className="min-h-screen bg-bg">
            <nav className="border-b border-line bg-card">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            <div className="flex shrink-0 items-center">
                                <Link href="/">
                                    <Logo withLabel={false} />
                                </Link>
                            </div>

                            <div className="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex">
                                <NavLink href={route('dashboard')} active={route().current('dashboard')}>
                                    Dashboard
                                </NavLink>
                            </div>
                        </div>

                        <div className="hidden sm:ms-6 sm:flex sm:items-center gap-3">
                            <ThemeToggle />
                            <DropdownMenu
                                trigger={user.name}
                                align="end"
                                items={[
                                    { label: 'Profile', onClick: () => router.visit(route('profile.edit')) },
                                    { label: 'Log Out', onClick: () => router.post(route('logout')) },
                                ]}
                            />
                        </div>

                        <div className="-me-2 flex items-center sm:hidden">
                            <IconButton
                                variant="ghost"
                                label="Toggle navigation"
                                onClick={() => setShowingNavigationDropdown((state) => !state)}
                            >
                                {showingNavigationDropdown ? '✕' : '☰'}
                            </IconButton>
                        </div>
                    </div>
                </div>

                <div className={(showingNavigationDropdown ? 'block' : 'hidden') + ' sm:hidden'}>
                    <div className="space-y-1 pb-3 pt-2">
                        <ResponsiveNavLink href={route('dashboard')} active={route().current('dashboard')}>
                            Dashboard
                        </ResponsiveNavLink>
                    </div>

                    <div className="border-t border-line pb-1 pt-4">
                        <div className="px-4">
                            <Text as="div" size="base" weight="semibold">
                                {user.name}
                            </Text>
                            <Text as="div" size="sm" color="muted">
                                {user.email}
                            </Text>
                        </div>

                        <div className="mt-3 space-y-1">
                            <ResponsiveNavLink href={route('profile.edit')}>Profile</ResponsiveNavLink>
                            <ResponsiveNavLink method="post" href={route('logout')} as="button">
                                Log Out
                            </ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>

            {header && (
                <header className="bg-card border-b border-line-soft">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{header}</div>
                </header>
            )}

            <main>{children}</main>
        </div>
    );
}
