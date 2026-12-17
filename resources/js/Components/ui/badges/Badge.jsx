import cn from '@/Components/ui/utils/cn';

const HUES = {
    neutral: { dot: 'bg-muted', text: 'text-muted', bg: 'bg-surface2' },
    accent: { dot: 'bg-accent', text: 'text-accent', bg: 'bg-[color-mix(in_srgb,var(--accent)_14%,var(--bg))]' },
    success: { dot: 'bg-success', text: 'text-success', bg: 'bg-[color-mix(in_srgb,var(--success)_14%,var(--bg))]' },
    warning: { dot: 'bg-warning', text: 'text-warning', bg: 'bg-[color-mix(in_srgb,var(--warning)_15%,var(--bg))]' },
    info: { dot: 'bg-info', text: 'text-info', bg: 'bg-[color-mix(in_srgb,var(--info)_14%,var(--bg))]' },
    danger: { dot: 'bg-danger', text: 'text-danger', bg: 'bg-[color-mix(in_srgb,var(--danger)_14%,var(--bg))]' },
};

/**
 * Status badge ("En ligne", "En cours", ...). `hue` picks the semantic
 * color, `dot` toggles the small status dot, `solid` renders it as a
 * filled pill (e.g. "Nouveau") instead of the soft-tinted default.
 */
export default function Badge({ hue = 'neutral', dot = true, solid = false, size = 'md', className, children }) {
    const c = HUES[hue] ?? HUES.neutral;
    const sizeClass = size === 'sm' ? 'text-[11px] px-2.5 py-1' : 'text-xs px-3 py-1.5';

    if (solid) {
        return (
            <span
                className={cn(
                    'inline-flex items-center gap-1.5 rounded-full font-semibold font-sans',
                    'bg-accent text-accent-ink',
                    sizeClass,
                    className,
                )}
            >
                {children}
            </span>
        );
    }

    return (
        <span className={cn('inline-flex items-center gap-1.5 rounded-full font-semibold font-sans', c.text, c.bg, sizeClass, className)}>
            {dot && <span className={cn('w-[7px] h-[7px] rounded-full', c.dot)} />}
            {children}
        </span>
    );
}
