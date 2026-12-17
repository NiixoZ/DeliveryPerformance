import cn from '@/Components/ui/utils/cn';

const VARIANTS = {
    solid: 'bg-accent text-accent-ink',
    soft: 'bg-surface2 text-ink',
    outline: 'bg-transparent text-ink border border-line',
    mono: 'bg-surface2 text-ink-soft font-mono',
};

const SIZES = {
    sm: 'text-[11px] px-2.5 py-1 rounded-[8px]',
    md: 'text-[12.5px] px-3.5 py-1.5 rounded-full',
};

/** A simple tech/skill pill ("React", "Docker", "Python", ...). */
export default function Tag({ variant = 'soft', size = 'md', className, children }) {
    return (
        <span className={cn('inline-flex items-center font-semibold', VARIANTS[variant] ?? VARIANTS.soft, SIZES[size] ?? SIZES.md, className)}>
            {children}
        </span>
    );
}
