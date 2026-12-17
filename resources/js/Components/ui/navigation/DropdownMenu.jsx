import { HiChevronDown } from 'react-icons/hi2';
import usePopover from '@/Components/ui/overlay/usePopover';
import PopoverPanel from '@/Components/ui/overlay/PopoverPanel';
import cn from '@/Components/ui/utils/cn';

/**
 * Action menu opened from a trigger button. `items`: [{ label, icon,
 * hint, onClick, danger }]. Closes itself after an item is clicked or on
 * outside click.
 */
export default function DropdownMenu({ trigger = 'Options', items = [], align = 'start', className }) {
    const { open, toggle, close, placement, triggerRef, contentRef } = usePopover();

    return (
        <div className={cn('relative inline-block', className)}>
            <button
                ref={triggerRef}
                type="button"
                onClick={toggle}
                data-cursor
                className={cn(
                    'flex items-center gap-2.5 text-sm font-semibold text-ink bg-card border rounded-[12px] px-4 py-3 cursor-pointer transition-colors duration-200',
                    open ? 'border-accent' : 'border-line hover:border-accent',
                )}
            >
                {trigger}
                <HiChevronDown className={cn('text-accent flex-none transition-transform duration-200', open && 'rotate-180')} />
            </button>
            {open && (
                <PopoverPanel ref={contentRef} placement={placement} align={align} width="min-w-[220px]">
                    {items.map((item, i) => (
                        <div key={item.label ?? i}>
                            {item.divider && <div className="h-px bg-line-soft my-1.5 mx-2" />}
                            {!item.divider && (
                                <div
                                    onClick={() => {
                                        item.onClick?.();
                                        close();
                                    }}
                                    data-cursor
                                    className={cn(
                                        'flex items-center gap-3 text-sm font-medium px-3 py-2.5 rounded-[8px] cursor-pointer transition-colors duration-150 hover:bg-surface2',
                                        item.danger ? 'text-danger font-semibold' : 'text-ink',
                                    )}
                                >
                                    {item.icon && (
                                        <span className={cn('w-5 text-center', item.danger ? 'text-danger' : 'text-accent')}>{item.icon}</span>
                                    )}
                                    <span className="flex-1">{item.label}</span>
                                    {item.hint && <span className="font-mono text-[10.5px] text-muted">{item.hint}</span>}
                                </div>
                            )}
                        </div>
                    ))}
                </PopoverPanel>
            )}
        </div>
    );
}
