import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import cn from '@/Components/ui/utils/cn';

function pageList(page, totalPages) {
    const nums = [];
    for (let i = 1; i <= totalPages; i += 1) {
        if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
            nums.push(i);
        } else if (nums[nums.length - 1] !== '…') {
            nums.push('…');
        }
    }
    return nums;
}

/**
 * Page navigator. `variant="numbered"` (default) shows numbered buttons
 * with ellipses like the design; `variant="compact"` shows just
 * "‹ Précédent / N / M / Suivant ›".
 */
export default function Pagination({ page, totalPages, onChange, variant = 'numbered', className }) {
    const goPrev = () => onChange(Math.max(1, page - 1));
    const goNext = () => onChange(Math.min(totalPages, page + 1));

    if (variant === 'compact') {
        return (
            <div className={cn('flex flex-wrap items-center gap-2.5', className)}>
                <button
                    type="button"
                    onClick={goPrev}
                    disabled={page === 1}
                    data-cursor
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink bg-surface border border-line rounded-full px-4 py-2.5 transition-colors duration-200 hover:border-accent hover:text-accent disabled:opacity-40"
                >
                    <HiChevronLeft /> Précédent
                </button>
                <span className="font-display font-bold text-sm text-accent">{page}</span>
                <span className="font-mono text-xs text-muted">/ {totalPages}</span>
                <button
                    type="button"
                    onClick={goNext}
                    disabled={page === totalPages}
                    data-cursor
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-accent-ink bg-accent rounded-full px-4 py-2.5 transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-40"
                >
                    Suivant <HiChevronRight />
                </button>
            </div>
        );
    }

    return (
        <div className={cn('bg-card border border-line rounded-[16px] p-[22px] flex flex-wrap items-center justify-between gap-3.5', className)}>
            <span className="font-mono text-xs text-muted">
                Page {page} sur {totalPages}
            </span>
            <div className="flex items-center gap-1.5">
                <button
                    type="button"
                    onClick={goPrev}
                    disabled={page === 1}
                    data-cursor
                    className="inline-flex items-center justify-center w-10 h-10 rounded-[12px] border border-line bg-surface text-ink text-sm transition-colors duration-200 hover:border-accent hover:text-accent disabled:opacity-40"
                >
                    <HiChevronLeft />
                </button>
                {pageList(page, totalPages).map((n, i) =>
                    n === '…' ? (
                        <span key={`e${i}`} className="text-muted px-1">
                            …
                        </span>
                    ) : (
                        <button
                            key={n}
                            type="button"
                            onClick={() => onChange(n)}
                            data-cursor
                            className={cn(
                                'min-w-[40px] h-10 px-3 rounded-[12px] border text-sm transition-colors duration-200 hover:border-accent',
                                n === page ? 'bg-accent text-accent-ink border-accent font-bold' : 'bg-surface text-ink border-line font-medium',
                            )}
                        >
                            {n}
                        </button>
                    ),
                )}
                <button
                    type="button"
                    onClick={goNext}
                    disabled={page === totalPages}
                    data-cursor
                    className="inline-flex items-center justify-center w-10 h-10 rounded-[12px] border border-line bg-surface text-ink text-sm transition-colors duration-200 hover:border-accent hover:text-accent disabled:opacity-40"
                >
                    <HiChevronRight />
                </button>
            </div>
        </div>
    );
}
