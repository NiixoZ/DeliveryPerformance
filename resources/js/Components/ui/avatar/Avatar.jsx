import cn from '@/Components/ui/utils/cn';

const SIZES = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-lg',
};

const COLORS = {
    accent: 'bg-accent text-accent-ink',
    'accent-soft': 'bg-accent-soft text-accent-ink',
    sand: 'bg-sand text-white',
    neutral: 'bg-surface2 text-ink',
};

/**
 * Avatar with initials or an image, an optional online/offline status
 * dot, and a ring so it can be stacked in an `AvatarGroup`.
 */
export default function Avatar({ initials, src, alt = '', color = 'accent', size = 'md', status, ringed = false, className }) {
    return (
        <span className={cn('relative inline-flex', className)}>
            <span
                className={cn(
                    'inline-flex items-center justify-center rounded-full font-display font-bold overflow-hidden',
                    SIZES[size] ?? SIZES.md,
                    !src && (COLORS[color] ?? COLORS.accent),
                    ringed && 'border-2 border-card',
                )}
            >
                {src ? <img src={src} alt={alt} className="w-full h-full object-cover" /> : initials}
            </span>
            {status && (
                <span
                    className={cn(
                        'absolute -right-0.5 -bottom-0.5 w-3.5 h-3.5 rounded-full border-[2.5px] border-card',
                        status === 'online' && 'bg-success',
                        status === 'busy' && 'bg-warning',
                        status === 'offline' && 'bg-muted',
                    )}
                />
            )}
        </span>
    );
}
