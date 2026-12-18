import { DURATION, transition } from '@/config/motion';
import { motion } from 'motion/react';

/**
 * Infobulle d'un graphique. 'rows': [{ label, value, color }] — la valeur
 * est mise en avant, le libellé est secondaire, la couleur est une courte ligne-clé.
 */
export default function ChartTooltip({ x, y, containerWidth, title, rows = [] }) {
    const flip = x > containerWidth * 0.6;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={transition(DURATION.fast)}
            role="status"
            className="pointer-events-none absolute z-10 min-w-[150px] rounded-[8px] border border-line bg-card px-3 py-2 shadow-lg"
            style={{ left: x, top: y, transform: `translate(${flip ? 'calc(-100% - 12px)' : '12px'}, -50%)` }}
        >
            {title && <div className="mb-1 font-mono text-[11px] text-muted">{title}</div>}
            {rows.map((row) => (
                <div key={row.label} className="flex items-center gap-2 py-0.5">
                    {row.color && <span className="h-[2px] w-3 flex-none rounded-full" style={{ background: row.color }} />}
                    <span className="font-semibold text-sm text-ink tabular-nums">{row.value}</span>
                    <span className="text-xs text-muted">{row.label}</span>
                </div>
            ))}
        </motion.div>
    );
}
