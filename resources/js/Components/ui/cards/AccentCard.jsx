import cn from '@/Components/ui/utils/cn';

/** Solid-accent card with a decorative dashed circle, used to highlight a CTA or key fact. */
export default function AccentCard({ className, children }) {
    return (
        <div className={cn('relative overflow-hidden rounded-[16px] p-6 bg-accent text-accent-ink', className)}>
            <div className="absolute -right-6 -top-6 w-[90px] h-[90px] rounded-full border-2 border-dashed border-[color-mix(in_srgb,var(--accent-ink)_45%,transparent)]" />
            <div className="relative">{children}</div>
        </div>
    );
}
