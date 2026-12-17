import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi2';
import cn from '@/Components/ui/utils/cn';

/**
 * FAQ-style accordion. `items`: [{ title, content }]. By default only one
 * panel is open at a time; pass `allowMultiple` to let several stay open.
 */
export default function Accordion({ items = [], allowMultiple = false, defaultOpen = 0, className }) {
    const [openSet, setOpenSet] = useState(() => new Set(defaultOpen === null ? [] : [defaultOpen]));

    const toggle = (i) => {
        setOpenSet((prev) => {
            const next = new Set(allowMultiple ? prev : []);
            if (prev.has(i)) {
                if (allowMultiple) next.delete(i);
                else return new Set();
            } else {
                next.add(i);
            }
            return next;
        });
    };

    return (
        <div className={cn('flex flex-col gap-2.5', className)}>
            {items.map((item, i) => {
                const open = openSet.has(i);
                return (
                    <div key={item.title} className={cn('bg-card border rounded-[16px] overflow-hidden transition-colors duration-200', open ? 'border-accent' : 'border-line')}>
                        <div
                            onClick={() => toggle(i)}
                            data-cursor
                            className="flex items-center justify-between gap-3.5 px-5 py-[18px] cursor-pointer"
                        >
                            <span className="font-display font-semibold text-[15px] text-ink">{item.title}</span>
                            <span
                                className={cn(
                                    'w-7 h-7 flex-none rounded-full flex items-center justify-center text-sm transition-transform duration-200',
                                    open ? 'bg-accent text-accent-ink rotate-180' : 'bg-surface2 text-muted',
                                )}
                            >
                                <HiChevronDown />
                            </span>
                        </div>
                        <div
                            className="overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out"
                            style={{ maxHeight: open ? '400px' : '0px', opacity: open ? 1 : 0 }}
                        >
                            <p className="px-5 pb-[18px] text-sm leading-relaxed text-ink-soft">{item.content}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
