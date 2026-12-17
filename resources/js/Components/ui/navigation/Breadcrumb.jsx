import { HiChevronRight } from 'react-icons/hi2';
import cn from '@/Components/ui/utils/cn';

/**
 * Breadcrumb trail. `items`: [{ label, href, icon }] — the last item is
 * rendered as the (non-clickable) current page. `variant="chips"` renders
 * the pill/mono style, `variant="simple"` (default) the plain text style.
 */
export default function Breadcrumb({ items = [], variant = 'simple', className }) {
    const isLast = (i) => i === items.length - 1;

    if (variant === 'chips') {
        return (
            <nav className={cn('bg-card border border-line rounded-[16px] px-5 py-4', className)}>
                <div className="flex items-center gap-2 flex-wrap font-mono text-[12.5px]">
                    {items.map((item, i) => (
                        <span key={item.label} className="flex items-center gap-2">
                            {i > 0 && <HiChevronRight className="text-accent text-[13px]" />}
                            {isLast(i) ? (
                                <span className="text-accent-ink bg-accent px-3 py-1.5 rounded-full">{item.label}</span>
                            ) : (
                                <a
                                    href={item.href ?? '#'}
                                    data-cursor
                                    className={cn(
                                        'text-ink-soft no-underline transition-colors duration-200 hover:text-accent',
                                        i === 0 && 'flex items-center gap-1.5 bg-surface border border-line px-3 py-1.5 rounded-full',
                                    )}
                                >
                                    {item.icon} {item.label}
                                </a>
                            )}
                        </span>
                    ))}
                </div>
            </nav>
        );
    }

    return (
        <nav className={cn('bg-card border border-line rounded-[16px] px-5 py-4', className)}>
            <div className="flex items-center gap-2.5 flex-wrap text-[13.5px]">
                {items.map((item, i) => (
                    <span key={item.label} className="flex items-center gap-2.5">
                        {i > 0 && <span className="text-muted">/</span>}
                        {isLast(i) ? (
                            <span className="text-ink font-bold">{item.label}</span>
                        ) : (
                            <a href={item.href ?? '#'} data-cursor className="text-muted no-underline font-semibold transition-colors duration-200 hover:text-accent">
                                {item.label}
                            </a>
                        )}
                    </span>
                ))}
            </div>
        </nav>
    );
}
