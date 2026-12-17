import Avatar from '@/Components/ui/avatar/Avatar';
import cn from '@/Components/ui/utils/cn';

const OVERLAP = { sm: '-ml-2.5', md: '-ml-3.5', lg: '-ml-4' };
const OVERFLOW_SIZE = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-[13px]', lg: 'w-14 h-14 text-base' };

/** Overlapping stack of avatars with a "+N" overflow badge. */
export default function AvatarGroup({ items = [], max = 4, size = 'md', className }) {
    const visible = items.slice(0, max);
    const rest = items.length - visible.length;

    return (
        <div className={cn('flex items-center', className)}>
            {visible.map((item, i) => (
                <Avatar key={item.key ?? i} {...item} size={size} ringed className={i === 0 ? '' : OVERLAP[size]} />
            ))}
            {rest > 0 && (
                <span
                    className={cn(
                        'inline-flex items-center justify-center rounded-full border-2 border-card bg-surface2 text-ink-soft font-mono font-semibold',
                        OVERFLOW_SIZE[size],
                        OVERLAP[size],
                    )}
                >
                    +{rest}
                </span>
            )}
        </div>
    );
}
