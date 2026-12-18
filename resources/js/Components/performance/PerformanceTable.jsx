import MetricValue from '@/Components/performance/MetricValue';
import Badge from '@/Components/ui/badges/Badge';
import Table from '@/Components/ui/data/Table';
import Text from '@/Components/ui/text/Text';
import { PERFORMANCE_METRICS } from '@/config/performance';

/** Tableau de bord: une ligne par livreur, lignes et valeurs hors objectif mises en évidence. */
export default function PerformanceTable({ livreurs }) {
    const columns = [
        {
            key: 'nom',
            header: 'Livreur',
            width: '1.6fr',
            render: (row) => (
                <span className="flex flex-col">
                    <Text as="span" weight="semibold">
                        {row.nom}
                    </Text>
                    {!row.actif && (
                        <Text as="span" size="xs" color="muted">
                            Inactif
                        </Text>
                    )}
                </span>
            ),
        },
        ...PERFORMANCE_METRICS.map((m) => ({
            key: m.key,
            header: m.header,
            align: 'right',
            render: (row) => <MetricValue value={row[m.key]} format={m.format} alert={m.alerte && row.alertes.includes(m.alerte)} />,
        })),
        {
            key: 'statut',
            header: 'Statut',
            width: '1.2fr',
            align: 'right',
            render: (row) =>
                row.sous_objectifs ? (
                    <Badge hue="danger" size="sm">
                        Sous objectifs
                    </Badge>
                ) : (
                    <Badge hue="success" size="sm">
                        Objectifs atteints
                    </Badge>
                ),
        },
    ];

    return (
        <Table
            animateRows
            columns={columns}
            rows={livreurs}
            rowKey="livreur_id"
            emptyMessage="Aucune tournée sur cette période."
            rowClassName={(row) => row.sous_objectifs && 'bg-[color-mix(in_srgb,var(--danger)_7%,var(--card))]'}
        />
    );
}
