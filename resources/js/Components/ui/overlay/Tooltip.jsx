import cn from '@/Components/ui/utils/cn';

/**
 * Pure-CSS hover tooltip. Wrap any trigger element as 'children'; the
 * bubble is positioned above it and fades in on hover/focus.
 */
export default function Tooltip({ content, variant = 'accent', className, children }) {
    return (
        <span className={cn('relative inline-flex group', className)}>
            {children}
            <span
                role="tooltip"
                className={cn(
                    'pointer-events-none absolute bottom-[calc(100%+9px)] left-1/2 -translate-x-1/2 translate-y-1',
                    'whitespace-nowrap rounded-[8px] px-3 py-2 text-[12.5px] font-medium opacity-0 shadow-warm transition-all duration-150',
                    'group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0',
                    variant === 'accent' ? 'bg-accent text-accent-ink' : 'bg-card border border-line text-ink',
                )}
            >
                {content}
            </span>
        </span>
    );
}
