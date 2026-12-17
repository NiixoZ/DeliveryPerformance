import cn from '@/Components/ui/utils/cn';

/** The Solaris sun mark + wordmark, used in navbars and the guest layout. */
export default function Logo({ label = 'App', withLabel = true, className }) {
    return (
        <span className={cn('inline-flex items-center gap-3', className)}>
            <span className="relative w-9 h-9 flex-none">
                <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_35%,var(--accent-soft),var(--accent)_70%)]" />
                <span className="absolute -inset-1.5 rounded-full border border-dashed border-accent opacity-55 animate-so-spin" />
            </span>
            {withLabel && (
                <span className="font-display font-extrabold text-lg tracking-tight text-ink">
                    {label}
                    <span className="text-accent">.</span>
                </span>
            )}
        </span>
    );
}
