const LOCALE = 'fr-FR';

const numberFormatter = new Intl.NumberFormat(LOCALE);
const percentFormatter = new Intl.NumberFormat(LOCALE, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dateFormatter = new Intl.DateTimeFormat(LOCALE, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' });

/** 1234 -> "1 234". */
export function formatNumber(value) {
    return value === null || value === undefined ? '—' : numberFormatter.format(value);
}

/** 97.5 -> "97,50 %". 'null' (dénominateur nul) -> "—". */
export function formatPercent(value) {
    return value === null || value === undefined ? '—' : `${percentFormatter.format(value)} %`;
}

/** "2026-12-17" -> "17/12/2026". */
export function formatDate(value) {
    if (!value) return '—';
    return dateFormatter.format(new Date(`${String(value).slice(0, 10)}T00:00:00Z`));
}

export const FORMATTERS = { number: formatNumber, percent: formatPercent, date: formatDate };

export function formatValue(value, type) {
    return (FORMATTERS[type] ?? ((v) => v))(value);
}

/** Date du jour (fuseau local) au format "YYYY-MM-DD". */
export function todayISO() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}

const shortDateFormatter = new Intl.DateTimeFormat(LOCALE, { day: '2-digit', month: '2-digit', timeZone: 'UTC' });

/** Timestamp UTC ou "2026-12-17" -> "17/12" (axes des graphiques). */
export function formatShortDate(value) {
    const date = typeof value === 'number' ? new Date(value) : new Date(`${String(value).slice(0, 10)}T00:00:00Z`);
    return shortDateFormatter.format(date);
}

/** Pourcentage compact pour les axes: 97,5 -> "97,5 %", 98 -> "98 %". */
export function formatPercentTick(value) {
    return `${numberFormatter.format(Math.round(value * 10) / 10)} %`;
}
