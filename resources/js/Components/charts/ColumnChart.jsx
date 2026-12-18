import ChartTooltip from '@/Components/charts/ChartTooltip';
import { linearScale, niceTicks } from '@/Components/charts/scales';
import useActiveIndex from '@/Components/charts/useActiveIndex';
import useElementWidth from '@/Components/charts/useElementWidth';
import useReveal from '@/Components/motion/useReveal';
import { DURATION, STAGGER, staggerDelay, transition } from '@/config/motion';
import { motion, useReducedMotion } from 'motion/react';

const MARGIN = { top: 16, right: 12, bottom: 28, left: 40 };
const MAX_BAR = 24;
const RADIUS = 4;

/**
 * Histogramme en colonnes (une colonne par catégorie, p. ex. par jour).
 * 'data': [{ key, label, value, tooltip: { title, rows } }]. Une valeur nulle ne dessine rien.
 */
export default function ColumnChart({ data, formatYTick = String, formatXTick = String, color = 'var(--chart-1)', height = 230, ariaLabel }) {
    const [ref, width] = useElementWidth();
    const [active, setActive, keyboard] = useActiveIndex(data.length);
    const reduce = useReducedMotion();
    const show = useReveal(ref) || reduce;
    // Clé des données: les colonnes repoussent quand la période change (pas au redimensionnement).
    const growKey = data.map((d) => `${d.key}:${d.value}`).join('|');

    const plotW = Math.max(0, width - MARGIN.left - MARGIN.right);
    const plotH = height - MARGIN.top - MARGIN.bottom;
    const baseline = MARGIN.top + plotH;

    const max = Math.max(1, ...data.map((d) => d.value));
    const yTicks = niceTicks(0, max, Math.min(4, max), { integer: true });
    const yMax = Math.max(max, yTicks[yTicks.length - 1]);
    const y = linearScale([0, yMax], [baseline, MARGIN.top]);

    const band = data.length ? plotW / data.length : 0;
    const barW = Math.max(2, Math.min(MAX_BAR, band - 2, band * 0.7));
    const labelEvery = Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor(plotW / 60))));
    const current = active !== null ? data[active] : null;

    return (
        <div ref={ref} className="relative" style={{ height }}>
            {width > 0 && (
                <svg
                    width={width}
                    height={height}
                    role="img"
                    aria-label={ariaLabel}
                    className="block overflow-visible rounded-[8px] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    onPointerLeave={() => setActive(null)}
                    {...keyboard}
                >
                    {yTicks.map((t) => (
                        <g key={t}>
                            <line x1={MARGIN.left} x2={MARGIN.left + plotW} y1={y(t)} y2={y(t)} stroke="var(--line-soft)" />
                            <text x={MARGIN.left - 8} y={y(t)} dy="0.32em" textAnchor="end" className="fill-muted font-mono text-[11px] tabular-nums">
                                {formatYTick(t)}
                            </text>
                        </g>
                    ))}

                    {data.map((d, i) => {
                        const cx = MARGIN.left + band * i + band / 2;
                        const top = y(d.value);
                        const h = baseline - top;
                        const r = Math.min(RADIUS, barW / 2, h);
                        const x0 = cx - barW / 2;
                        return (
                            <g key={d.key} onPointerEnter={() => setActive(i)}>
                                {i === active && <rect x={cx - band / 2} y={MARGIN.top} width={band} height={plotH} fill="var(--line-soft)" />}
                                {d.value > 0 && (
                                    <motion.path
                                        key={growKey}
                                        style={{ transformBox: 'fill-box', originY: 1 }}
                                        initial={reduce ? false : { scaleY: 0 }}
                                        animate={{ scaleY: show ? 1 : 0 }}
                                        transition={transition(DURATION.column, staggerDelay(i, STAGGER.bars))}
                                        d={`M${x0},${baseline}V${top + r}Q${x0},${top} ${x0 + r},${top}H${x0 + barW - r}Q${x0 + barW},${top} ${x0 + barW},${top + r}V${baseline}Z`}
                                        fill={color}
                                        opacity={active === null || i === active ? 1 : 0.7}
                                    />
                                )}
                                {/* Zone de survol: toute la hauteur de la colonne */}
                                <rect x={cx - band / 2} y={MARGIN.top} width={band} height={plotH} fill="transparent" />
                                {i % labelEvery === 0 && (
                                    <text x={cx} y={height - 8} textAnchor="middle" className="fill-muted font-mono text-[11px] tabular-nums">
                                        {formatXTick(d.label)}
                                    </text>
                                )}
                            </g>
                        );
                    })}

                    <line x1={MARGIN.left} x2={MARGIN.left + plotW} y1={baseline} y2={baseline} stroke="var(--line)" />
                </svg>
            )}
            {current && (
                <ChartTooltip
                    x={MARGIN.left + band * active + band / 2}
                    y={Math.min(y(current.value), baseline - 20)}
                    containerWidth={width}
                    {...current.tooltip}
                />
            )}
        </div>
    );
}
