import { forwardRef } from 'react';
import cn from '@/Components/ui/utils/cn';

const VARIANTS = {
    primary: 'bg-accent text-accent-ink border border-transparent hover:-translate-y-0.5',
    secondary: 'bg-transparent text-ink border border-ink hover:bg-ink hover:text-bg',
    outline: 'bg-transparent text-ink border border-line hover:border-accent hover:text-accent',
    ghost: 'bg-transparent text-ink-soft border border-transparent hover:text-accent',
    danger: 'bg-danger text-white border border-transparent hover:-translate-y-0.5',
    'accent-soft': 'bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-accent border border-transparent hover:bg-accent hover:text-accent-ink',
};

const SIZES = {
    sm: 'px-4 py-2 text-xs gap-1.5',
    md: 'px-[22px] py-[13px] text-sm gap-2',
    lg: 'px-8 py-4 text-base gap-2.5',
};

const WEIGHTS = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
    extrabold: 'font-extrabold',
};

/**
 * The single button primitive for the whole app. Fully parameterized:
 * `variant` picks the color scheme, `size` the padding/text size, and
 * `textWeight` / `rounded` / `fullWidth` fine-tune the rest. Renders a
 * `<button>` by default but accepts `as="a"` or `as={Link}` (Inertia) to
 * render any element/component while keeping the same look.
 */
const Button = forwardRef(function Button(
    {
        as: Tag = 'button',
        variant = 'primary',
        size = 'md',
        rounded = 'full',
        textWeight = 'bold',
        fullWidth = false,
        icon,
        iconPosition = 'left',
        disabled = false,
        className,
        children,
        ...rest
    },
    ref,
) {
    const isButtonTag = Tag === 'button';

    return (
        <Tag
            ref={ref}
            disabled={isButtonTag ? disabled : undefined}
            aria-disabled={!isButtonTag ? disabled : undefined}
            data-cursor
            className={cn(
                'inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 ease-out cursor-pointer select-none',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
                rounded === 'full' ? 'rounded-full' : rounded === 'lg' ? 'rounded-[8px]' : 'rounded-[6px]',
                VARIANTS[variant] ?? VARIANTS.primary,
                SIZES[size] ?? SIZES.md,
                WEIGHTS[textWeight] ?? textWeight,
                fullWidth && 'w-full',
                disabled && 'opacity-50 pointer-events-none',
                className,
            )}
            {...rest}
        >
            {icon && iconPosition === 'left' && <span className="inline-flex">{icon}</span>}
            {children}
            {icon && iconPosition === 'right' && <span className="inline-flex">{icon}</span>}
        </Tag>
    );
});

export default Button;
