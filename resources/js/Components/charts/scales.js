/** Échelle linéaire: domaine [d0, d1] -> plage [r0, r1]. */
export function linearScale([d0, d1], [r0, r1]) {
    const span = d1 - d0 || 1;
    return (v) => r0 + ((v - d0) / span) * (r1 - r0);
}

/** Graduations "rondes" (pas de 1, 2 ou 5 × 10^n) couvrant [min, max]. */
export function niceTicks(min, max, count = 4, { integer = false } = {}) {
    const span = max - min || 1;
    const raw = span / count;
    const magnitude = 10 ** Math.floor(Math.log10(raw));
    let step = [1, 2, 5, 10].map((m) => m * magnitude).find((s) => s >= raw);
    if (integer) step = Math.max(1, Math.round(step));

    const ticks = [];
    for (let v = Math.ceil(min / step) * step; v <= max + step * 1e-6; v += step) {
        ticks.push(Math.round(v * 1e6) / 1e6);
    }
    return ticks;
}

/** 'count' valeurs régulièrement espacées entre a et b (bornes incluses). */
export function evenly(a, b, count) {
    if (count <= 1 || a === b) return [a];
    return Array.from({ length: count }, (_, i) => a + ((b - a) * i) / (count - 1));
}
