import { useMemo, useState } from 'react';
import { HiChevronDoubleLeft, HiChevronDoubleRight, HiChevronDown, HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import usePopover from '@/Components/ui/overlay/usePopover';
import PopoverPanel from '@/Components/ui/overlay/PopoverPanel';
import cn from '@/Components/ui/utils/cn';

/**
 * Data table. `columns`: [{ key, header, render(row), align }]. `rows`:
 * array of plain objects (defaults to `row[column.key]` when no `render`
 * is given). Pass `paginated` to get built-in client-side pagination with
 * a rows-per-page picker, like the Solaris table section.
 */
export default function Table({
    columns = [],
    rows = [],
    rowKey = 'id',
    onRowClick,
    paginated = false,
    rowsPerPageOptions = [5, 10, 25],
    defaultRowsPerPage = rowsPerPageOptions[0],
    className,
}) {
    const [page, setPage] = useState(1);
    const [rpp, setRpp] = useState(defaultRowsPerPage);
    const { open, toggle, close, placement, triggerRef, contentRef } = usePopover();

    const totalPages = Math.max(1, Math.ceil(rows.length / rpp));
    const currentPage = Math.min(page, totalPages);
    const start = (currentPage - 1) * rpp;
    const visibleRows = paginated ? rows.slice(start, start + rpp) : rows;

    const key = useMemo(() => (typeof rowKey === 'function' ? rowKey : (row) => row[rowKey]), [rowKey]);

    return (
        <div className={cn('bg-card border border-line rounded-[16px] overflow-hidden', className)}>
            <div className="grid gap-3 px-[22px] py-[15px] bg-surface font-mono text-[11px] tracking-wider uppercase text-muted" style={gridStyle(columns)}>
                {columns.map((col) => (
                    <span key={col.key} className={col.align === 'right' ? 'text-right' : ''}>
                        {col.header}
                    </span>
                ))}
            </div>

            {visibleRows.map((row) => (
                <div
                    key={key(row)}
                    onClick={() => onRowClick?.(row)}
                    data-cursor={onRowClick ? true : undefined}
                    className={cn(
                        'grid gap-3 px-[22px] py-4 border-t border-line-soft items-center transition-colors duration-150',
                        onRowClick && 'cursor-pointer hover:bg-surface',
                    )}
                    style={gridStyle(columns)}
                >
                    {columns.map((col) => (
                        <span key={col.key} className={col.align === 'right' ? 'justify-self-end' : ''}>
                            {col.render ? col.render(row) : row[col.key]}
                        </span>
                    ))}
                </div>
            ))}

            {paginated && (
                <div className="flex flex-wrap items-center justify-between gap-3 px-[22px] py-3.5 border-t border-line bg-surface">
                    <div className="flex items-center gap-2.5 font-mono text-[11.5px] text-muted">
                        <span>Lignes</span>
                        <div className="relative">
                            <span
                                ref={triggerRef}
                                onClick={toggle}
                                data-cursor
                                className="inline-flex items-center gap-1.5 bg-card border border-line rounded-[8px] px-2.5 py-1.5 cursor-pointer text-ink hover:border-accent"
                            >
                                {rpp} <HiChevronDown className="text-accent text-[12px]" />
                            </span>
                            {open && (
                                <PopoverPanel ref={contentRef} placement="top" width="min-w-[80px]">
                                    {rowsPerPageOptions.map((n) => (
                                        <div
                                            key={n}
                                            onClick={() => {
                                                setRpp(n);
                                                setPage(1);
                                                close();
                                            }}
                                            data-cursor
                                            className={cn('px-3 py-1.5 rounded-[8px] cursor-pointer text-ink hover:bg-surface2', n === rpp && 'bg-surface2')}
                                        >
                                            {n}
                                        </div>
                                    ))}
                                </PopoverPanel>
                            )}
                        </div>
                        <span className="ml-1">
                            {start + 1}–{Math.min(rows.length, start + rpp)} sur {rows.length}
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <PageButton onClick={() => setPage(1)} disabled={currentPage === 1}><HiChevronDoubleLeft /></PageButton>
                        <PageButton onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}><HiChevronLeft /></PageButton>
                        <span className="font-mono text-xs text-ink-soft px-2">
                            {currentPage} / {totalPages}
                        </span>
                        <PageButton onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}><HiChevronRight /></PageButton>
                        <PageButton onClick={() => setPage(totalPages)} disabled={currentPage === totalPages}><HiChevronDoubleRight /></PageButton>
                    </div>
                </div>
            )}
        </div>
    );
}

function gridStyle(columns) {
    return { gridTemplateColumns: columns.map((c) => c.width ?? '1fr').join(' ') };
}

function PageButton({ onClick, disabled, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            data-cursor
            className="inline-flex items-center justify-center w-[34px] h-[34px] rounded-[8px] border border-line bg-card text-ink text-xs transition-colors duration-200 hover:border-accent hover:text-accent disabled:opacity-40"
        >
            {children}
        </button>
    );
}
