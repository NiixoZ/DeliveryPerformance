import ChartCard from '@/Components/charts/ChartCard';
import ColumnChart from '@/Components/charts/ColumnChart';
import { CHART_COLORS } from '@/config/performance';
import { daysBetween } from '@/utils/dates';
import { formatDate, formatNumber, formatShortDate } from '@/utils/format';

/** Nombre de DNR de l'équipe par jour (tous les jours de la période, y compris sans tournée). */
export default function DailyDnrChart({ jours, periode }) {
    const parDate = Object.fromEntries(jours.map((j) => [j.date, j]));
    const total = jours.reduce((sum, j) => sum + j.dnr, 0);

    const data = daysBetween(periode.date_debut, periode.date_fin).map((date) => {
        const jour = parDate[date];
        const dnr = jour?.dnr ?? 0;
        return {
            key: date,
            label: date,
            value: dnr,
            tooltip: {
                title: formatDate(date),
                rows: jour
                    ? [
                          { label: 'DNR', value: formatNumber(dnr), color: CHART_COLORS.serie },
                          { label: 'Tournées', value: formatNumber(jour.nb_tournees) },
                      ]
                    : [{ label: 'Aucune tournée', value: '—' }],
            },
        };
    });

    const table = {
        rowKey: 'date',
        rows: jours,
        columns: [
            { key: 'date', header: 'Date', render: (j) => formatDate(j.date) },
            { key: 'dnr', header: 'DNR', align: 'right', render: (j) => <span className="font-mono">{formatNumber(j.dnr)}</span> },
            { key: 'nb_tournees', header: 'Tournées', align: 'right', render: (j) => <span className="font-mono">{formatNumber(j.nb_tournees)}</span> },
        ],
    };

    return (
        <ChartCard
            title="DNR par jour"
            subtitle={`${formatNumber(total)} DNR sur la période, toute l'équipe`}
            table={table}
            empty={jours.length === 0}
        >
            <ColumnChart
                data={data}
                formatYTick={formatNumber}
                formatXTick={formatShortDate}
                color={CHART_COLORS.serie}
                ariaLabel="DNR par jour. Utilisez les flèches pour parcourir les jours."
            />
        </ChartCard>
    );
}
