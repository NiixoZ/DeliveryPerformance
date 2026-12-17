import cn from '@/Components/ui/utils/cn';

/** Small round counter, e.g. next to "Notifications". */
export default function CountBadge({ count, className }) {
    return (
        <span
            className={cn(
                'inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full',
                'bg-accent text-accent-ink font-mono text-[11px]',
                className,
            )}
        >
            {count}
        </span>
    );
}
