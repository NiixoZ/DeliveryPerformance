import cn from '@/Components/ui/utils/cn';

/** Wordmark de l'application, utilisé dans les barres de navigation et les layouts. */
export default function Logo({ label = 'App', className }) {
    return (
        <span className={cn('inline-flex items-center font-display font-extrabold text-lg tracking-tight text-ink', className)}>
            {label}
            <span className="text-accent">.</span>
        </span>
    );
}
