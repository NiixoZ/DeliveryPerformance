import { forwardRef } from 'react';
import Text from '@/Components/ui/text/Text';

const LEVELS = {
    display: { as: 'h1', size: 'text-[clamp(2.1rem,5vw,3.5rem)]', weight: 'extrabold', tracking: 'tight' },
    1: { as: 'h1', size: '4xl', weight: 'bold', tracking: 'tight' },
    2: { as: 'h2', size: '3xl', weight: 'bold', tracking: 'tight' },
    3: { as: 'h3', size: 'xl', weight: 'semibold', tracking: 'normal' },
    4: { as: 'h4', size: 'lg', weight: 'semibold', tracking: 'normal' },
};

/**
 * Heading built on top of `Text`. `level` (1-4, or "display") picks the
 * default tag + type scale; pass `as` to render a different tag while
 * keeping that level's styling (e.g. a level=2 title rendered as a `span`).
 * Any Text prop (size, color, weight, ...) can still override the default.
 */
const Title = forwardRef(function Title({ level = 2, as, children, ...rest }, ref) {
    const preset = LEVELS[level] ?? LEVELS[2];

    return (
        <Text
            ref={ref}
            as={as ?? preset.as}
            family="display"
            size={preset.size}
            weight={preset.weight}
            tracking={preset.tracking}
            leading="tight"
            {...rest}
        >
            {children}
        </Text>
    );
});

export default Title;
