import { forwardRef } from 'react';
import cn from '@/Components/ui/utils/cn';

export const TEXT_SIZES = {
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    '2xl': 'text-2xl',
    '3xl': 'text-3xl',
    '4xl': 'text-4xl',
    '5xl': 'text-5xl',
    '6xl': 'text-6xl',
};

export const TEXT_COLORS = {
    ink: 'text-ink',
    'ink-soft': 'text-ink-soft',
    muted: 'text-muted',
    accent: 'text-accent',
    'accent-soft': 'text-accent-soft',
    'accent-ink': 'text-accent-ink',
    success: 'text-success',
    warning: 'text-warning',
    info: 'text-info',
    danger: 'text-danger',
    current: 'text-current',
    inherit: 'text-inherit',
};

export const TEXT_WEIGHTS = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
    extrabold: 'font-extrabold',
    black: 'font-black',
};

export const TEXT_FAMILIES = {
    sans: 'font-sans',
    display: 'font-display',
    mono: 'font-mono',
};

const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right', justify: 'text-justify' };
const TRACKING = {
    tighter: 'tracking-tighter',
    tight: 'tracking-tight',
    normal: 'tracking-normal',
    wide: 'tracking-wide',
    wider: 'tracking-wider',
    widest: 'tracking-widest',
};
const LEADING = {
    none: 'leading-none',
    tight: 'leading-tight',
    snug: 'leading-snug',
    normal: 'leading-normal',
    relaxed: 'leading-relaxed',
    loose: 'leading-loose',
};

/**
 * The base text primitive every typographic component (Title, Paragraph,
 * Eyebrow, ...) is built on top of. Fully parameterized: size, color,
 * weight, family, alignment, tracking and the rendered tag can all be
 * overridden, and it forwards refs + any extra DOM props.
 */
const Text = forwardRef(function Text(
    {
        as: Tag = 'p',
        size = 'base',
        color = 'ink',
        weight = 'normal',
        family = 'sans',
        align,
        italic = false,
        uppercase = false,
        truncate = false,
        tracking,
        leading = 'normal',
        className,
        children,
        ...rest
    },
    ref,
) {
    return (
        <Tag
            ref={ref}
            className={cn(
                TEXT_SIZES[size] ?? size,
                TEXT_COLORS[color] ?? color,
                TEXT_WEIGHTS[weight] ?? weight,
                TEXT_FAMILIES[family] ?? family,
                align && (ALIGN[align] ?? align),
                italic && 'italic',
                uppercase && 'uppercase',
                truncate && 'truncate',
                tracking && (TRACKING[tracking] ?? tracking),
                leading && (LEADING[leading] ?? leading),
                className,
            )}
            {...rest}
        >
            {children}
        </Tag>
    );
});

export default Text;
