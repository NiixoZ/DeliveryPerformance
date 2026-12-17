import { Link } from '@inertiajs/react';
import Logo from '@/Components/ui/branding/Logo';
import Card from '@/Components/ui/cards/Card';
import ThemeToggle from '@/Components/ui/theme/ThemeToggle';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-bg pt-6 sm:justify-center sm:pt-0">
            <div className="flex w-full max-w-md items-center justify-between px-4 sm:px-0">
                <Link href="/">
                    <Logo />
                </Link>
                <ThemeToggle />
            </div>

            <Card padding="lg" className="mt-6 w-full overflow-hidden sm:max-w-md">
                {children}
            </Card>
        </div>
    );
}
