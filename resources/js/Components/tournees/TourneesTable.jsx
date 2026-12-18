import RowActions from '@/Components/app/RowActions';
import Table from '@/Components/ui/data/Table';
import Pagination from '@/Components/ui/navigation/Pagination';
import Text from '@/Components/ui/text/Text';
import { TOURNEE_COLUMNS } from '@/config/tournees';
import { clean } from '@/hooks/useFilters';
import { formatDate, formatNumber, formatValue } from '@/utils/format';
import { router } from '@inertiajs/react';

/** Liste paginée (côté serveur) des tournées. 'tournees': paginator Laravel. */
export default function TourneesTable({ tournees, filters }) {
    const columns = [
        ...TOURNEE_COLUMNS.map((col) => ({
            ...col,
            render: col.key === 'livreur' ? (row) => row.livreur?.nom : (row) => <span className="font-mono">{formatValue(row[col.key], col.type)}</span>,
        })),
        {
            key: 'actions',
            header: '',
            width: '88px',
            align: 'right',
            render: (row) => (
                <RowActions
                    editHref={route('tournees.edit', row.id)}
                    deleteHref={route('tournees.destroy', row.id)}
                    deleteTitle="Supprimer cette tournée ?"
                    deleteDescription={`La tournée du ${formatDate(row.date_tournee)} de ${row.livreur?.nom} sera définitivement supprimée.`}
                />
            ),
        },
    ];

    const goToPage = (page) => router.get(route('tournees.index'), { ...clean(filters), page }, { preserveState: true, preserveScroll: true });

    return (
        <div className="flex flex-col gap-4">
            <Text size="sm" color="muted">
                {formatNumber(tournees.total)} tournée{tournees.total > 1 ? 's' : ''}
            </Text>
            <Table animateRows columns={columns} rows={tournees.data} emptyMessage="Aucune tournée sur ces critères." />
            {tournees.last_page > 1 && <Pagination page={tournees.current_page} totalPages={tournees.last_page} onChange={goToPage} />}
        </div>
    );
}
