import { forwardRef } from 'react';
import Text from '@/Components/ui/text/Text';

/**
 * Small uppercase mono label used above section titles ("01 — Fondations")
 * and as metadata/tags. 'color' defaults to accent.
 */
const Eyebrow = forwardRef(function Eyebrow({ color = 'accent', className, children, ...rest }, ref) {
    return (
        <Text
            ref={ref}
            as="div"
            family="mono"
            size="xs"
            weight="medium"
            color={color}
            uppercase
            tracking="widest"
            className={className}
            {...rest}
        >
            {children}
        </Text>
    );
});

export default Eyebrow;
