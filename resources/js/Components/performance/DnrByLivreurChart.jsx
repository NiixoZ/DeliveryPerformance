import BarList from '@/Components/charts/BarList';
import ChartCard from '@/Components/charts/ChartCard';
import ChartLegend from '@/Components/charts/ChartLegend';
import Badge from '@/Components/ui/badges/Badge';
import { CHART_COLORS } from '@/config/performance';
import { formatNumber } from '@/utils/format';

/** DNR par livreur sur la période, classés, avec le seuil d'alerte. */
export default function DnrByLivreurChart({ livreurs, seuil }) {
    const rows = [...livreurs]
        .sort((a, b) => b.dnr - a.dnr || a.nom.localeCompare(b.nom))
        .map((l) => ({ key: l.livreur_id, label: l.nom, value: l.dnr, alert: l.dnr >= seuil }));

    const table = {
        rowKey: 'key',
        rows,
        columns: [
            { key: 'label', header: 'Livreur', width: '2fr' },
            { key: 'value', header: 'DNR', align: 'right', render: (r) => <span className="font-mono">{formatNumber(r.value)}</span> },
            {
                key: 'statut',
                header: 'Statut',
                align: 'right',
                width: '1.4fr',
                render: (r) =>
                    r.alert ? (
                        <Badge hue="danger" size="sm">
                            Seuil atteint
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
            title="DNR par livreur"
            subtitle={`Alerte à partir de ${seuil} DNR sur la période`}
            table={table}
            empty={rows.length === 0}
            legend={
                <ChartLegend
                    items={[
                        { type: 'bar', color: CHART_COLORS.serie, label: 'Sous le seuil' },
                        { type: 'bar', color: CHART_COLORS.alerte, label: 'Seuil atteint' },
                        { type: 'reference', label: `Seuil: ${seuil}` },
                    ]}
                />
            }
        >
            <BarList rows={rows} reference={{ value: seuil, label: `Seuil ${seuil}` }} formatValue={formatNumber} color={CHART_COLORS.serie} alertColor={CHART_COLORS.alerte} />
        </ChartCard>
    );
}
