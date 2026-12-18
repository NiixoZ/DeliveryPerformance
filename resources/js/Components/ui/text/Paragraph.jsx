import { forwardRef } from 'react';
import Text from '@/Components/ui/text/Text';

/**
 * Body copy. Defaults to the warm, readable "ink-soft" tone used for
 * descriptions throughout Solaris; pass 'lead' for a slightly larger
 * intro paragraph.
 */
const Paragraph = forwardRef(function Paragraph({ lead = false, color = 'ink-soft', size, className, children, ...rest }, ref) {
    return (
        <Text
            ref={ref}
            as="p"
            size={size ?? (lead ? 'lg' : 'base')}
            color={color}
            leading="relaxed"
            className={className}
            {...rest}
        >
            {children}
        </Text>
    );
});

export default Paragraph;
