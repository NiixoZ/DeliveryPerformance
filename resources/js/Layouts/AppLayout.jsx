import FlashMessage from '@/Components/app/FlashMessage';
import { Stagger, StaggerItem } from '@/Components/motion/Stagger';
import Logo from '@/Components/ui/branding/Logo';
import NavLink from '@/Components/ui/navigation/NavLink';
import ThemeToggle from '@/Components/ui/theme/ThemeToggle';
import { APP_NAME, NAVIGATION } from '@/config/navigation';
import { Head, Link } from '@inertiajs/react';
import { Children } from 'react';

const isActive = (item) => route().current(item.match) && !(item.exclude && route().current(item.exclude));

/**
 * Layout de l'outil de suivi: barre de navigation + contenu.
 * Chaque bloc de la page apparaît en cascade à l'arrivée sur la page.
 */
export default function AppLayout({ children }) {
    const blocks = Children.toArray(children);

    return (
        <div className="min-h-screen bg-bg">
            <nav className="border-b border-line bg-card">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
                    <Link href={route('dashboard')}>
                        <Logo label={APP_NAME} />
                    </Link>
                    <div className="flex flex-wrap items-center gap-6">
                        {NAVIGATION.map((item) => (
                            <NavLink key={item.route} href={route(item.route)} active={isActive(item)} className="h-10">
                                {item.label}
                            </NavLink>
                        ))}
                        <ThemeToggle />
                    </div>
                </div>
            </nav>

            <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
                <FlashMessage />
                {/* Head ne rend rien: il reste hors de la cascade pour ne pas créer d'espace vide */}
                {blocks.filter((child) => child.type === Head)}
                <Stagger className="flex flex-col gap-6">
                    {blocks
                        .filter((child) => child.type !== Head)
                        .map((child) => (
                            <StaggerItem key={child.key} className="flex flex-col">
                                {child}
                            </StaggerItem>
                        ))}
                </Stagger>
            </main>
        </div>
    );
}
