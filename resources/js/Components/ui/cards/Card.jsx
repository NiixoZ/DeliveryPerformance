import { forwardRef } from 'react';
import cn from '@/Components/ui/utils/cn';

const PADDING = { none: '', sm: 'p-4', md: 'p-6', lg: 'p-[26px]' };

/**
 * Barely-there background washes for the `gradient` prop — a soft tint fading
 * back into the card surface. All token-based, so they follow the light/dark
 * theme like the rest of Solaris.
 */
const SUBTLE_GRADIENTS = {
    warm: 'linear-gradient(160deg, color-mix(in srgb, var(--accent) 7%, var(--card)), var(--card) 62%)',
    accent: 'linear-gradient(160deg, color-mix(in srgb, var(--accent) 13%, var(--card)), var(--card) 55%)',
    cool: 'linear-gradient(160deg, color-mix(in srgb, var(--info) 9%, var(--card)), var(--card) 62%)',
    sand: 'linear-gradient(160deg, color-mix(in srgb, var(--sand) 16%, var(--card)), var(--card) 60%)',
};

/**
 * The base surface every panel/card in the app sits on. `hoverLift` adds
 * the Solaris "lift + warm shadow" hover treatment used on project cards.
 * `gradient` gives the card a subtle background wash: `true` for the default
 * "warm" tint, a preset key (warm | accent | cool | sand), or any custom CSS
 * gradient string.
 */
const Card = forwardRef(function Card(
    { as: Tag = 'div', padding = 'md', hoverLift = false, gradient = false, className, style, children, ...rest },
    ref,
) {
    const background =
        gradient === true ? SUBTLE_GRADIENTS.warm : SUBTLE_GRADIENTS[gradient] ?? (typeof gradient === 'string' ? gradient : null);

    return (
        <Tag
            ref={ref}
            data-cursor={hoverLift ? true : undefined}
            className={cn(
                'border border-line rounded-[16px]',
                !background && 'bg-card',
                hoverLift && 'transition-all duration-300 hover:-translate-y-1 hover:shadow-warm hover:border-accent',
                PADDING[padding] ?? PADDING.md,
                className,
            )}
            style={background ? { background, ...style } : style}
            {...rest}
        >
            {children}
        </Tag>
    );
});

export default Card;
export { SUBTLE_GRADIENTS };
