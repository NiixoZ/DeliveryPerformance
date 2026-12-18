import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import useReveal from '@/Components/motion/useReveal';
import { STAGGER, staggerDelay } from '@/config/motion';
import { HiChevronDoubleLeft, HiChevronDoubleRight, HiChevronDown, HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import usePopover from '@/Components/ui/overlay/usePopover';
import PopoverPanel from '@/Components/ui/overlay/PopoverPanel';
import cn from '@/Components/ui/utils/cn';

/**
 * Data table. 'columns': [{ key, header, render(row), align }]. 'rows':
 * array of plain objects (defaults to 'row[column.key]' when no 'render'
 * is given). Pass 'paginated' to get built-in client-side pagination with
 * a rows-per-page picker, like the Solaris table section.
 * 'rowClassName' (string or '(row) => string') styles individual rows,
 * 'emptyMessage' is shown when there is no row.
 * 'animateRows': rows arrive one after the other once the table is shown,
 * then fade in and out (Motion) when the list changes.
 */
export default function Table({
    columns = [],
    rows = [],
    rowKey = 'id',
    onRowClick,
    rowClassName,
    emptyMessage = 'Aucune donnée.',
    animateRows = false,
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

    // Arrivée des lignes: en cascade la première fois, puis sans délai (filtre, suppression).
    const tableRef = useRef(null);
    const show = useReveal(tableRef, 'some');
    const revealed = useRef(false);
    useEffect(() => {
        if (show) revealed.current = true;
    }, [show]);
    const rowMotion = (index) => ({
        ...ROW_MOTION,
        animate: show ? 'visible' : 'hidden',
        transition: { ...ROW_MOTION.transition, delay: revealed.current ? 0 : staggerDelay(index, STAGGER.rows) },
    });

    const key = useMemo(() => (typeof rowKey === 'function' ? rowKey : (row) => row[rowKey]), [rowKey]);

    return (
        <div ref={tableRef} className={cn('bg-card border border-line rounded-[16px] overflow-hidden', className)}>
            <div className="grid gap-3 px-[22px] py-[15px] bg-surface font-mono text-[11px] tracking-wider uppercase text-muted" style={gridStyle(columns)}>
                {columns.map((col) => (
                    <span key={col.key} className={col.align === 'right' ? 'text-right' : ''}>
                        {col.header}
                    </span>
                ))}
            </div>

            {visibleRows.length === 0 && (
                <div className="px-[22px] py-8 border-t border-line-soft text-center text-sm text-muted">{emptyMessage}</div>
            )}

            <AnimatePresence initial={false} mode="popLayout">
            {visibleRows.map((row, index) => (
                <motion.div
                    key={key(row)}
                    {...(animateRows && rowMotion(index))}
                    onClick={() => onRowClick?.(row)}
                    className={cn(
                        'grid gap-3 px-[22px] py-4 border-t border-line-soft items-center transition-colors duration-150',
                        onRowClick && 'cursor-pointer hover:bg-surface',
                        typeof rowClassName === 'function' ? rowClassName(row) : rowClassName,
                    )}
                    style={gridStyle(columns)}
                >
                    {columns.map((col) => (
                        <span key={col.key} className={col.align === 'right' ? 'justify-self-end' : ''}>
                            {col.render ? col.render(row) : row[col.key]}
                        </span>
                    ))}
                </motion.div>
            ))}
            </AnimatePresence>

            {paginated && (
                <div className="flex flex-wrap items-center justify-between gap-3 px-[22px] py-3.5 border-t border-line bg-surface">
                    <div className="flex items-center gap-2.5 font-mono text-[11.5px] text-muted">
                        <span>Lignes</span>
                        <div className="relative">
                            <span
                                ref={triggerRef}
                                onClick={toggle}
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

const ROW_MOTION = {
    layout: 'position',
    variants: {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 },
    },
    initial: 'hidden',
    exit: { opacity: 0 },
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
};

function gridStyle(columns) {
    return { gridTemplateColumns: columns.map((c) => c.width ?? '1fr').join(' ') };
}

function PageButton({ onClick, disabled, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className="inline-flex items-center justify-center w-[34px] h-[34px] rounded-[8px] border border-line bg-card text-ink text-xs transition-colors duration-200 hover:border-accent hover:text-accent disabled:opacity-40"
        >
            {children}
        </button>
    );
}
