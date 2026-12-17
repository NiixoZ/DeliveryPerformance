import { Link } from '@inertiajs/react';
import cn from '@/Components/ui/utils/cn';

/** Full-width nav link for mobile/off-canvas menus. */
export default function ResponsiveNavLink({ active = false, className = '', children, ...rest }) {
    return (
        <Link
            {...rest}
            data-cursor
            className={cn(
                'flex w-full items-start border-l-4 py-2 pe-4 ps-3 text-base font-medium transition-colors duration-150 focus:outline-none',
                active ? 'border-accent bg-surface2 text-ink' : 'border-transparent text-ink-soft hover:border-line hover:bg-surface hover:text-ink',
                className,
            )}
        >
            {children}
        </Link>
    );
}
