import { HiCheck, HiChevronDown } from 'react-icons/hi2';
import usePopover from '@/Components/ui/overlay/usePopover';
import PopoverPanel from '@/Components/ui/overlay/PopoverPanel';
import cn from '@/Components/ui/utils/cn';

/**
 * Custom (non-native) select dropdown. `options`: array of strings or
 * `{ label, value }` objects. `value`/`onChange(value)` control the pick.
 */
export default function Select({ options = [], value, onChange, placeholder = 'Sélectionner…', error = false, className }) {
    const { open, toggle, close, placement, triggerRef, contentRef } = usePopover();

    const normalized = options.map((o) => (typeof o === 'string' ? { label: o, value: o } : o));
    const current = normalized.find((o) => o.value === value);

    return (
        <div className={cn('relative', className)}>
            <div
                ref={triggerRef}
                onClick={toggle}
                data-cursor
                className={cn(
                    'flex items-center justify-between gap-2.5 bg-bg border rounded-[12px] px-3.5 py-3 cursor-pointer transition-colors duration-200',
                    error ? 'border-danger' : open ? 'border-accent' : 'border-line',
                )}
            >
                <span className={cn('text-sm', current ? 'text-ink' : 'text-muted')}>{current ? current.label : placeholder}</span>
                <HiChevronDown className={cn('text-accent flex-none transition-transform duration-200', open && 'rotate-180')} />
            </div>
            {open && (
                <PopoverPanel ref={contentRef} placement={placement}>
                    {normalized.map((option) => {
                        const active = option.value === value;
                        return (
                            <div
                                key={option.value}
                                onClick={() => {
                                    onChange?.(option.value);
                                    close();
                                }}
                                data-cursor
                                className={cn(
                                    'flex items-center justify-between text-sm px-3 py-2.5 rounded-[8px] cursor-pointer transition-colors duration-150 hover:bg-surface2',
                                    active ? 'font-bold text-ink' : 'font-medium text-ink',
                                )}
                            >
                                {option.label}
                                {active && <HiCheck className="text-accent flex-none" />}
                            </div>
                        );
                    })}
                </PopoverPanel>
            )}
        </div>
    );
}
