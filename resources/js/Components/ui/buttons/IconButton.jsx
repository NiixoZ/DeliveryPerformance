import { forwardRef } from 'react';
import cn from '@/Components/ui/utils/cn';

const VARIANTS = {
    solid: 'bg-accent text-accent-ink border border-transparent hover:-translate-y-0.5',
    surface: 'bg-surface text-ink border border-line hover:border-accent hover:text-accent',
    ghost: 'bg-transparent text-ink-soft border border-transparent hover:bg-surface2 hover:text-ink',
};

const SIZES = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-11 h-11 text-base',
    lg: 'w-[52px] h-[52px] text-lg',
};

/** A round, icon-only button (e.g. cursor arrows, close buttons, avatars-as-actions). */
const IconButton = forwardRef(function IconButton(
    { as: Tag = 'button', variant = 'surface', size = 'md', label, className, children, ...rest },
    ref,
) {
    return (
        <Tag
            ref={ref}
            aria-label={label}
            data-cursor
            className={cn(
                'inline-flex items-center justify-center rounded-full cursor-pointer transition-all duration-200 ease-out',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
                VARIANTS[variant] ?? VARIANTS.surface,
                SIZES[size] ?? SIZES.md,
                className,
            )}
            {...rest}
        >
            {children}
        </Tag>
    );
});

export default IconButton;
