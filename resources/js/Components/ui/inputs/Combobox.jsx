import { useMemo, useState } from 'react';
import { HiChevronRight, HiMagnifyingGlass, HiXMark } from 'react-icons/hi2';
import usePopover from '@/Components/ui/overlay/usePopover';
import PopoverPanel from '@/Components/ui/overlay/PopoverPanel';
import cn from '@/Components/ui/utils/cn';

/**
 * Searchable select: a text field that filters `options` as you type and
 * shows the matches in a dropdown. `options`: array of strings.
 * `value`/`onChange(value)` control the picked (or typed) value.
 */
export default function Combobox({ options = [], value = '', onChange, placeholder = 'Rechercher…', error = false, className }) {
    const { open, openMenu, close, placement, triggerRef, contentRef } = usePopover();
    const [query, setQuery] = useState(value);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return q ? options.filter((o) => o.toLowerCase().includes(q)) : options;
    }, [options, query]);

    const pick = (option) => {
        setQuery(option);
        onChange?.(option);
        close();
    };

    const clear = () => {
        setQuery('');
        onChange?.('');
        close();
    };

    return (
        <div ref={triggerRef} className={cn('relative', className)}>
            <div
                className={cn(
                    'flex items-center gap-2.5 bg-bg border rounded-[12px] px-3.5 transition-colors duration-200',
                    error ? 'border-danger' : open ? 'border-accent' : 'border-line',
                )}
            >
                <HiMagnifyingGlass className="text-muted flex-none" />
                <input
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        openMenu();
                    }}
                    onFocus={openMenu}
                    placeholder={placeholder}
                    className="flex-1 min-w-0 bg-transparent border-none py-3 text-sm text-ink outline-none placeholder:text-muted"
                />
                {query.length > 0 && (
                    <span onClick={clear} data-cursor className="text-muted flex-none cursor-pointer">
                        <HiXMark />
                    </span>
                )}
            </div>
            {open && (
                <PopoverPanel ref={contentRef} placement={placement} className="max-h-[184px] overflow-y-auto">
                    {filtered.map((option) => (
                        <div
                            key={option}
                            onClick={() => pick(option)}
                            data-cursor
                            className="flex items-center gap-2.5 text-sm font-medium text-ink px-3 py-2.5 rounded-[8px] cursor-pointer transition-colors duration-150 hover:bg-surface2"
                        >
                            <HiChevronRight className="text-accent flex-none" />
                            {option}
                        </div>
                    ))}
                    {filtered.length === 0 && <div className="text-sm text-muted px-3 py-3">Aucun résultat</div>}
                </PopoverPanel>
            )}
        </div>
    );
}
