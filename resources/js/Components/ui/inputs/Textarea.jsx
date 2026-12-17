import { forwardRef } from 'react';
import { fieldClasses } from '@/Components/ui/inputs/fieldStyles';
import cn from '@/Components/ui/utils/cn';

const RESIZE = { none: 'resize-none', vertical: 'resize-y', horizontal: 'resize-x', both: 'resize' };

/** Multi-line text field. `resize` controls how the textarea can be resized ("vertical" by default, like the design). */
const Textarea = forwardRef(function Textarea({ error = false, rows = 3, resize = 'vertical', className = '', ...rest }, ref) {
    return (
        <textarea
            ref={ref}
            rows={rows}
            className={cn(fieldClasses({ error }), RESIZE[resize] ?? RESIZE.vertical, className)}
            {...rest}
        />
    );
});

export default Textarea;
