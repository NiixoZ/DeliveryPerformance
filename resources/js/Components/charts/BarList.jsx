import { HiExclamationTriangle } from 'react-icons/hi2';
import cn from '@/Components/ui/utils/cn';
import { DURATION, STAGGER, staggerDelay, transition } from '@/config/motion';
import { motion, useReducedMotion } from 'motion/react';
import { useRef } from 'react';
import useReveal from '@/Components/motion/useReveal';

/**
 * Barres horizontales classées (une ligne par élément, valeur en bout de ligne).
 * 'rows': [{ key, label, value, alert }] — 'reference': { value, label } (seuil en pointillés).
 * Les lignes 'alert' portent la couleur "hors objectif" ET une icône.
 */
export default function BarList({ rows, reference, formatValue = String, color = 'var(--chart-1)', alertColor = 'var(--chart-alert)' }) {
    const max = Math.max(1, reference?.value ?? 0, ...rows.map((r) => r.value));
    const pct = (v) => `${(v / max) * 100}%`;
    const reduce = useReducedMotion();
    const ref = useRef(null);
    const show = useReveal(ref) || reduce;

    return (
        <div ref={ref} className="flex flex-col">
            {reference && (
                <div className="grid grid-cols-[minmax(0,10rem)_1fr_2.5rem] gap-3 pb-1">
                    <span />
                    <span className="relative h-4">
                        <span className="absolute -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold text-ink-soft" style={{ left: pct(reference.value) }}>
                            {reference.label}
                        </span>
                    </span>
                    <span />
                </div>
            )}
            {rows.map((row, index) => (
                <div key={row.key} className="grid grid-cols-[minmax(0,10rem)_1fr_2.5rem] items-center gap-3">
                    <span className={cn('flex min-w-0 items-center gap-1.5 text-sm', row.alert ? 'font-semibold text-ink' : 'text-ink-soft')}>
                        {row.alert && <HiExclamationTriangle className="flex-none text-danger" aria-label="Hors objectif" />}
                        <span className="truncate">{row.label}</span>
                    </span>
                    <span className="relative h-7">
                        {row.value > 0 && (
                            <motion.span
                                className="absolute left-0 top-1/2 h-3 -translate-y-1/2 rounded-r-[4px]"
                                style={{ background: row.alert ? alertColor : color }}
                                initial={reduce ? false : { width: 0 }}
                                animate={{ width: show ? pct(row.value) : 0 }}
                                transition={transition(DURATION.slow, staggerDelay(index, STAGGER.bars))}
                            />
                        )}
                        {reference && <span className="absolute inset-y-0 border-l-[1.5px] border-dashed border-muted" style={{ left: pct(reference.value) }} />}
                    </span>
                    <span className="text-right font-mono text-sm tabular-nums text-ink">{formatValue(row.value)}</span>
                </div>
            ))}
        </div>
    );
}
