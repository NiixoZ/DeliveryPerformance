import Logo from '@/Components/ui/branding/Logo';
import cn from '@/Components/ui/utils/cn';

/**
 * Site navbar. `variant="light"` (default) is the card-on-bg pill nav with
 * a logo, inline links and auth actions; `variant="dark"` is the compact
 * ink bar with a square mark, used e.g. inside dashboards.
 */
export default function NavBar({ variant = 'light', label = 'App', links = [], activeIndex, actions, className }) {
    if (variant === 'dark') {
        return (
            <nav className={cn('bg-ink rounded-[16px] px-5 py-3 flex items-center gap-4', className)}>
                <span className="w-[34px] h-[34px] rounded-[8px] bg-accent text-accent-ink flex items-center justify-center font-display font-extrabold text-[15px]">
                    {label.slice(0, 1).toUpperCase()}
                </span>
                <span className="flex-1" />
                <div className="flex gap-[22px] text-[13px] font-semibold text-bg">
                    {links.map((link) => (
                        <a key={link.label} href={link.href ?? '#'} data-cursor className="cursor-pointer opacity-70 transition-opacity hover:opacity-100">
                            {link.label}
                        </a>
                    ))}
                </div>
                {actions}
            </nav>
        );
    }

    return (
        <nav className={cn('bg-card border border-line rounded-[16px] px-5 py-3 flex items-center gap-5', className)}>
            <Logo label={label} />
            <div className="flex gap-1.5">
                {links.map((link, i) => (
                    <span
                        key={link.label}
                        onClick={link.onClick}
                        data-cursor
                        className={cn(
                            'text-[13px] font-semibold px-3.5 py-2 rounded-full cursor-pointer transition-colors duration-200',
                            i === activeIndex ? 'text-accent-ink bg-accent' : 'text-ink-soft bg-transparent hover:text-ink',
                        )}
                    >
                        {link.label}
                    </span>
                ))}
            </div>
            <span className="flex-1" />
            {actions}
        </nav>
    );
}
