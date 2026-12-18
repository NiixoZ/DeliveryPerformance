import RowActions from '@/Components/app/RowActions';
import Badge from '@/Components/ui/badges/Badge';
import Table from '@/Components/ui/data/Table';
import { formatDate, formatNumber } from '@/utils/format';

/** Liste des livreurs avec statut, nombre de tournées et actions. */
export default function LivreursTable({ livreurs }) {
    const columns = [
        { key: 'nom', header: 'Nom', width: '2fr', render: (l) => <span className="font-semibold">{l.nom}</span> },
        { key: 'date_entree', header: "Date d'entrée", render: (l) => <span className="font-mono">{formatDate(l.date_entree)}</span> },
        {
            key: 'actif',
            header: 'Statut',
            render: (l) => (
                <Badge hue={l.actif ? 'success' : 'neutral'} size="sm">
                    {l.actif ? 'Actif' : 'Inactif'}
                </Badge>
            ),
        },
        { key: 'tournees_count', header: 'Tournées', align: 'right', render: (l) => <span className="font-mono">{formatNumber(l.tournees_count)}</span> },
        {
            key: 'actions',
            header: '',
            width: '88px',
            align: 'right',
            render: (l) => (
                <RowActions
                    editHref={route('livreurs.edit', l.id)}
                    deleteHref={route('livreurs.destroy', l.id)}
                    deleteTitle={`Supprimer ${l.nom} ?`}
                    deleteDescription="Ce livreur sera définitivement supprimé."
                    deleteDisabledReason={l.tournees_count > 0 ? 'A des tournées: désactivez-le plutôt' : undefined}
                />
            ),
        },
    ];

    return <Table animateRows columns={columns} rows={livreurs} emptyMessage="Aucun livreur." />;
}
