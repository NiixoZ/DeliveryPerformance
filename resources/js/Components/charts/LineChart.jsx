import ChartTooltip from '@/Components/charts/ChartTooltip';
import { evenly, linearScale, niceTicks } from '@/Components/charts/scales';
import useActiveIndex from '@/Components/charts/useActiveIndex';
import useElementWidth from '@/Components/charts/useElementWidth';
import useReveal from '@/Components/motion/useReveal';
import { DURATION, EASE, transition } from '@/config/motion';
import { motion, useReducedMotion } from 'motion/react';

const MARGIN = { top: 16, right: 60, bottom: 28, left: 52 };

/**
 * Courbe d'une série dans le temps (SVG).
 * - 'data': [{ key, x (timestamp), y, alert, tooltip: { title, rows } }]
 * - 'xDomain' / 'yDomain': bornes des axes
 * - 'reference': { value, label } — ligne d'objectif en pointillés
 * - à l'affichage (et à chaque changement de données), la courbe se trace de gauche à droite
 * - les points 'alert' sont marqués dans la couleur "hors objectif"
 */
export default function LineChart({
    data,
    xDomain,
    yDomain,
    reference,
    formatY = String,
    formatYTick = formatY,
    formatXTick = String,
    color = 'var(--chart-1)',
    alertColor = 'var(--chart-alert)',
    height = 230,
    ariaLabel,
}) {
    const [ref, width] = useElementWidth();
    const reduce = useReducedMotion();
    const show = useReveal(ref) || reduce;
    const points = data.filter((d) => d.y !== null && d.y !== undefined);
    const [active, setActive, keyboard] = useActiveIndex(points.length);

    const plotW = Math.max(0, width - MARGIN.left - MARGIN.right);
    const plotH = height - MARGIN.top - MARGIN.bottom;
    const x = linearScale(xDomain, [MARGIN.left, MARGIN.left + plotW]);
    const y = linearScale(yDomain, [MARGIN.top + plotH, MARGIN.top]);
    const px = (d) => (xDomain[0] === xDomain[1] ? MARGIN.left + plotW / 2 : x(d.x));

    const path = points.map((d, i) => `${i ? 'L' : 'M'}${px(d)},${y(d.y)}`).join('');
    const yTicks = niceTicks(yDomain[0], yDomain[1], 4);
    const xTicks = evenly(xDomain[0], xDomain[1], Math.max(2, Math.min(6, Math.floor(plotW / 90))));
    const last = points[points.length - 1];
    const current = active !== null ? points[active] : null;

    // Clé des données: change quand la période change, ce qui rejoue le tracé (pas au redimensionnement).
    const drawKey = points.map((d) => `${d.key}:${d.y}`).join('|');
    // Un point apparaît quand le trait passe dessus.
    const pointDelay = (i) => (points.length > 1 ? (DURATION.chart * i) / (points.length - 1) : 0);

    const onPointerMove = (e) => {
        const left = e.currentTarget.getBoundingClientRect().left;
        const pointer = e.clientX - left;
        let best = 0;
        points.forEach((d, i) => {
            if (Math.abs(px(d) - pointer) < Math.abs(px(points[best]) - pointer)) best = i;
        });
        setActive(best);
    };

    return (
        <div ref={ref} className="relative" style={{ height }}>
            {width > 0 && (
                <svg
                    width={width}
                    height={height}
                    role="img"
                    aria-label={ariaLabel}
                    className="block overflow-visible rounded-[8px] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    onPointerMove={points.length ? onPointerMove : undefined}
                    onPointerLeave={() => setActive(null)}
                    {...keyboard}
                >
                    {/* Grille horizontale + graduations Y */}
                    {yTicks.map((t) => (
                        <g key={t}>
                            <line x1={MARGIN.left} x2={MARGIN.left + plotW} y1={y(t)} y2={y(t)} stroke="var(--line-soft)" />
                            <text x={MARGIN.left - 8} y={y(t)} dy="0.32em" textAnchor="end" className="fill-muted font-mono text-[11px] tabular-nums">
                                {formatYTick(t)}
                            </text>
                        </g>
                    ))}
                    {/* Graduations X */}
                    {xTicks.map((t) => (
                        <text key={t} x={x(t)} y={height - 8} textAnchor="middle" className="fill-muted font-mono text-[11px] tabular-nums">
                            {formatXTick(t)}
                        </text>
                    ))}
                    <line x1={MARGIN.left} x2={MARGIN.left + plotW} y1={MARGIN.top + plotH} y2={MARGIN.top + plotH} stroke="var(--line)" />

                    {/* Ligne d'objectif */}
                    {reference && (
                        <g>
                            <line
                                x1={MARGIN.left}
                                x2={MARGIN.left + plotW}
                                y1={y(reference.value)}
                                y2={y(reference.value)}
                                stroke="var(--muted)"
                                strokeWidth={1.5}
                                strokeDasharray="6 4"
                            />
                            <text
                                x={MARGIN.left + 6}
                                y={y(reference.value) - 6}
                                stroke="var(--card)"
                                strokeWidth={4}
                                strokeLinejoin="round"
                                paintOrder="stroke"
                                className="fill-ink-soft text-[11px] font-semibold"
                            >
                                {reference.label}
                            </text>
                        </g>
                    )}

                    {/* Curseur vertical */}
                    {current && <line x1={px(current)} x2={px(current)} y1={MARGIN.top} y2={MARGIN.top + plotH} stroke="var(--line)" />}

                    <motion.path
                        key={drawKey}
                        d={path}
                        fill="none"
                        stroke={color}
                        strokeWidth={2}
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        initial={reduce ? false : { pathLength: 0 }}
                        animate={{ pathLength: show ? 1 : 0 }}
                        transition={{ duration: DURATION.chart, ease: EASE }}
                    />

                    {/* Points hors objectif et dernier point (anneau couleur de la carte) */}
                    {points.map((d, i) =>
                        d.alert || d === last ? (
                            <motion.circle
                                key={`${drawKey}-${d.key}`}
                                cx={px(d)}
                                cy={y(d.y)}
                                r={4}
                                fill={d.alert ? alertColor : color}
                                stroke="var(--card)"
                                strokeWidth={2}
                                initial={reduce ? false : { opacity: 0, scale: 0 }}
                                animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                                style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
                                transition={transition(DURATION.base, pointDelay(i))}
                            />
                        ) : null,
                    )}

                    {/* Point survolé */}
                    {current && (
                        <circle
                            cx={px(current)}
                            cy={y(current.y)}
                            r={5.5}
                            fill={current.alert ? alertColor : color}
                            stroke="var(--card)"
                            strokeWidth={2}
                        />
                    )}

                    {/* Valeur en bout de courbe */}
                    {last && (
                        <motion.text
                            key={`${drawKey}-label`}
                            initial={reduce ? false : { opacity: 0 }}
                            animate={{ opacity: show ? 1 : 0 }}
                            transition={transition(DURATION.base, DURATION.chart)}
                            x={px(last) + 9}
                            y={y(last.y)}
                            dy="0.32em"
                            stroke="var(--card)"
                            strokeWidth={4}
                            strokeLinejoin="round"
                            paintOrder="stroke"
                            className="fill-ink text-[11px] font-semibold tabular-nums"
                        >
                            {formatY(last.y)}
                        </motion.text>
                    )}
                </svg>
            )}
            {current && <ChartTooltip x={px(current)} y={y(current.y)} containerWidth={width} {...current.tooltip} />}
        </div>
    );
}
