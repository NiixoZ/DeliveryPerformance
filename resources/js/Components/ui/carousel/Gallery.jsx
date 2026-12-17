import { useState } from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import cn from '@/Components/ui/utils/cn';

/**
 * Multi-card horizontal gallery ("Projets récents") with prev/next
 * controls and a bottom scroll-progress bar. `items`: [{ title, cat,
 * glyph, bg, fg }], `cardWidth` in px, `visible` = how many cards show.
 */
export default function Gallery({ title = 'Galerie', items = [], visible = 3, cardWidth = 232, gap = 16, className }) {
    const [index, setIndex] = useState(0);
    const maxIndex = Math.max(0, items.length - visible);

    const prev = () => setIndex((i) => Math.max(0, i - 1));
    const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

    return (
        <div className={cn('bg-card border border-line rounded-[24px] p-[22px]', className)}>
            <div className="flex items-center justify-between mb-4">
                <span className="font-display font-semibold text-[17px] text-ink">{title}</span>
                <div className="flex gap-2">
                    <button type="button" onClick={prev} disabled={index === 0} data-cursor className="w-[38px] h-[38px] rounded-[12px] border border-line bg-bg text-ink flex items-center justify-center transition-colors duration-200 hover:border-accent hover:text-accent disabled:opacity-40">
                        <HiChevronLeft />
                    </button>
                    <button type="button" onClick={next} disabled={index === maxIndex} data-cursor className="w-[38px] h-[38px] rounded-[12px] border border-line bg-bg text-ink flex items-center justify-center transition-colors duration-200 hover:border-accent hover:text-accent disabled:opacity-40">
                        <HiChevronRight />
                    </button>
                </div>
            </div>
            <div className="overflow-hidden">
                <div
                    className="flex transition-transform duration-500 ease-out"
                    style={{ gap, transform: `translateX(calc(${-index} * (${cardWidth}px + ${gap}px)))` }}
                >
                    {items.map((item) => (
                        <div
                            key={item.title}
                            data-cursor
                            className="flex-none bg-bg border border-line rounded-[18px] overflow-hidden transition-all duration-200 hover:border-accent hover:-translate-y-1 hover:shadow-warm"
                            style={{ width: cardWidth }}
                        >
                            <div className="h-[120px] relative flex items-end p-3 overflow-hidden" style={{ background: item.bg }}>
                                <span className="absolute -right-5 -top-5 w-20 h-20 rounded-full border-2 border-dashed" style={{ borderColor: item.deco ?? 'rgba(255,255,255,.4)' }} />
                                <span className="font-display font-extrabold text-2xl opacity-90" style={{ color: item.fg ?? '#fff' }}>
                                    {item.glyph}
                                </span>
                            </div>
                            <div className="px-4 py-3.5">
                                <div className="font-display font-semibold text-[15px] text-ink mb-1">{item.title}</div>
                                <div className="text-xs text-ink-soft">{item.cat}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="h-[5px] rounded-full bg-surface2 mt-[18px] overflow-hidden">
                <div
                    className="h-full rounded-full bg-accent transition-[width] duration-500"
                    style={{ width: `${((index + visible) / items.length) * 100}%` }}
                />
            </div>
        </div>
    );
}
