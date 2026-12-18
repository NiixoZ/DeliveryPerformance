import { forwardRef } from 'react';
import cn from '@/Components/ui/utils/cn';

/** Single custom radio button, backed by a real (visually hidden) native '<input type="radio">'. */
const Radio = forwardRef(function Radio({ label, className, checked, ...rest }, ref) {
    return (
        <label className={cn('inline-flex items-center gap-3 cursor-pointer', className)}>
            <span className="relative inline-flex w-[22px] h-[22px] flex-none">
                <input ref={ref} type="radio" checked={checked} className="peer sr-only" {...rest} />
                <span
                    className={cn(
                        'w-[22px] h-[22px] rounded-full border flex items-center justify-center transition-colors duration-200',
                        checked ? 'border-accent' : 'border-line',
                    )}
                >
                    <span className={cn('w-2.5 h-2.5 rounded-full bg-accent transition-transform duration-200', checked ? 'scale-100' : 'scale-0')} />
                </span>
            </span>
            {label && <span className="text-sm font-medium text-ink">{label}</span>}
        </label>
    );
});

export default Radio;
