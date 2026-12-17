import { forwardRef } from 'react';
import cn from '@/Components/ui/utils/cn';

/**
 * Floating card used by every dropdown-like component. `placement` flips
 * it above/below the trigger, `align` controls horizontal anchoring.
 */
const PopoverPanel = forwardRef(function PopoverPanel({ placement = 'bottom', align = 'start', width = 'trigger', className, children }, ref) {
    return (
        <div
            ref={ref}
            className={cn(
                'absolute z-30 rounded-[16px] border border-line bg-card p-1.5 shadow-warm animate-so-pop',
                placement === 'top' ? 'bottom-[calc(100%+8px)]' : 'top-[calc(100%+8px)]',
                align === 'start' && 'left-0',
                align === 'end' && 'right-0',
                align === 'stretch' && 'left-0 right-0',
                width === 'trigger' ? 'min-w-full' : width,
                className,
            )}
        >
            {children}
        </div>
    );
});

export default PopoverPanel;
