import { Link } from '@inertiajs/react';
import cn from '@/Components/ui/utils/cn';

/** Top nav link with an underline-on-active indicator, for desktop nav bars. */
export default function NavLink({ active = false, className = '', children, ...rest }) {
    return (
        <Link
            {...rest}
            data-cursor
            className={cn(
                'inline-flex items-center border-b-2 px-1 pt-1 text-sm font-semibold leading-5 transition-colors duration-150 focus:outline-none',
                active ? 'border-accent text-ink' : 'border-transparent text-ink-soft hover:text-ink hover:border-line',
                className,
            )}
        >
            {children}
        </Link>
    );
}
