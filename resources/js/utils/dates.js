export const DAY_MS = 86_400_000;

/** "2026-12-17" -> timestamp UTC (minuit). */
export function parseDay(iso) {
    const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
    return Date.UTC(y, m - 1, d);
}

/** Timestamp UTC -> "2026-12-17". */
export function toISODay(ms) {
    return new Date(ms).toISOString().slice(0, 10);
}

/** Tous les jours de 'debut' à 'fin' inclus, au format ISO. */
export function daysBetween(debut, fin) {
    const days = [];
    for (let t = parseDay(debut); t <= parseDay(fin); t += DAY_MS) days.push(toISODay(t));
    return days;
}
