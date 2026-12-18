import { forwardRef } from 'react';
import Text from '@/Components/ui/text/Text';

/**
 * Inline monospace text for metadata, tokens, prices, code-like values.
 * Unlike 'Eyebrow' it is not uppercase/letter-spaced by default.
 */
const MonoText = forwardRef(function MonoText({ size = 'sm', color = 'muted', weight = 'medium', className, children, ...rest }, ref) {
    return (
        <Text ref={ref} as="span" family="mono" size={size} color={color} weight={weight} className={className} {...rest}>
            {children}
        </Text>
    );
});

export default MonoText;
