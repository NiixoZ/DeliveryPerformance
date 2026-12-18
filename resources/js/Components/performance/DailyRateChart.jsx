import ChartCard from '@/Components/charts/ChartCard';
import ChartLegend from '@/Components/charts/ChartLegend';
import LineChart from '@/Components/charts/LineChart';
import Badge from '@/Components/ui/badges/Badge';
import { CHART_COLORS } from '@/config/performance';
import { parseDay } from '@/utils/dates';
import { formatDate, formatNumber, formatPercent, formatPercentTick, formatShortDate } from '@/utils/format';

/** Évolution journalière d'un taux de l'équipe, avec sa ligne d'objectif. 'chart': entrée de DAILY_RATE_CHARTS. */
export default function DailyRateChart({ chart, jours, objectif, periode }) {
    const rows = jours.filter((j) => j[chart.taux] !== null);
    const sousObjectif = (j) => j[chart.taux] < objectif;

    const data = rows.map((j) => ({
        key: j.date,
        x: parseDay(j.date),
        y: j[chart.taux],
        alert: sousObjectif(j),
        tooltip: {
            title: formatDate(j.date),
            rows: [
                { label: sousObjectif(j) ? "Sous l'objectif" : 'Taux du jour', value: formatPercent(j[chart.taux]), color: sousObjectif(j) ? CHART_COLORS.alerte : CHART_COLORS.serie },
                { label: `${chart.numerateur.label} / ${chart.denominateur.label.toLowerCase()}`, value: `${formatNumber(j[chart.numerateur.key])} / ${formatNumber(j[chart.denominateur.key])}` },
            ],
        },
    }));

    // Axe Y resserré autour des valeurs et de l'objectif, plafonné à 100 %.
    const min = Math.min(objectif, ...rows.map((j) => j[chart.taux]));
    const yDomain = [Math.max(0, Math.floor(min - 1)), 100];

    const table = {
        rowKey: 'date',
        rows,
        emptyMessage: 'Aucune donnée.',
        columns: [
            { key: 'date', header: 'Date', render: (j) => formatDate(j.date) },
            { key: chart.taux, header: 'Taux', align: 'right', render: (j) => <span className="font-mono">{formatPercent(j[chart.taux])}</span> },
            { key: chart.numerateur.key, header: chart.numerateur.label, align: 'right', render: (j) => <span className="font-mono">{formatNumber(j[chart.numerateur.key])}</span> },
            { key: chart.denominateur.key, header: chart.denominateur.label, align: 'right', render: (j) => <span className="font-mono">{formatNumber(j[chart.denominateur.key])}</span> },
            {
                key: 'statut',
                header: 'Statut',
                align: 'right',
                render: (j) =>
                    sousObjectif(j) ? (
                        <Badge hue="danger" size="sm">
                            Sous l'objectif
                        </Badge>
                    ) : (
                        <Badge hue="success" size="sm">
                            OK
                        </Badge>
                    ),
            },
        ],
    };

    return (
        <ChartCard
            title={chart.title}
            subtitle={chart.subtitle}
            table={table}
            empty={rows.length === 0}
            legend={
                <ChartLegend
                    items={[
                        { type: 'line', color: CHART_COLORS.serie, label: 'Taux du jour' },
                        { type: 'dot', color: CHART_COLORS.alerte, label: "Jour sous l'objectif" },
                        { type: 'reference', label: `Objectif ${objectif} %` },
                    ]}
                />
            }
        >
            <LineChart
                data={data}
                xDomain={[parseDay(periode.date_debut), parseDay(periode.date_fin)]}
                yDomain={yDomain}
                reference={{ value: objectif, label: `Objectif ${objectif} %` }}
                formatY={formatPercent}
                formatYTick={formatPercentTick}
                formatXTick={formatShortDate}
                color={CHART_COLORS.serie}
                alertColor={CHART_COLORS.alerte}
                ariaLabel={`${chart.title}. Utilisez les flèches pour parcourir les jours.`}
            />
        </ChartCard>
    );
}
