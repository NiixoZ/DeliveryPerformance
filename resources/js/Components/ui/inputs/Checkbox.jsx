import { forwardRef } from 'react';
import { HiCheck } from 'react-icons/hi2';
import cn from '@/Components/ui/utils/cn';

/**
 * Custom-styled checkbox backed by a real (visually hidden) native
 * `<input type="checkbox">`, so it's a drop-in replacement anywhere a
 * plain checkbox is expected — `onChange` still receives the native event.
 */
const Checkbox = forwardRef(function Checkbox({ label, className, checked, ...rest }, ref) {
    return (
        <label className={cn('inline-flex items-center gap-3 cursor-pointer', className)}>
            <span className="relative inline-flex w-[22px] h-[22px] flex-none">
                <input ref={ref} type="checkbox" checked={checked} className="peer sr-only" {...rest} />
                <span
                    className={cn(
                        'w-[22px] h-[22px] rounded-[6px] border flex items-center justify-center text-[14px] transition-colors duration-200',
                        checked ? 'bg-accent border-accent text-accent-ink' : 'bg-transparent border-line text-transparent',
                    )}
                >
                    <HiCheck />
                </span>
            </span>
            {label && <span className={cn('text-sm font-medium', checked ? 'text-ink' : 'text-ink-soft')}>{label}</span>}
        </label>
    );
});

export default Checkbox;
