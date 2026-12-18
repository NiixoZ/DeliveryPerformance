import DeleteButton from '@/Components/app/DeleteButton';
import PageHeader from '@/Components/app/PageHeader';
import TourneeForm from '@/Components/tournees/TourneeForm';
import AppLayout from '@/Layouts/AppLayout';
import { formatDate } from '@/utils/format';
import { Head } from '@inertiajs/react';

export default function Edit({ tournee, livreurs }) {
    return (
        <AppLayout>
            <Head title="Modifier une tournée" />
            <PageHeader
                title="Modifier une tournée"
                description={`Tournée du ${formatDate(tournee.date_tournee)} de ${tournee.livreur.nom}.`}
                actions={
                    <DeleteButton
                        href={route('tournees.destroy', tournee.id)}
                        title="Supprimer cette tournée ?"
                        description={`La tournée du ${formatDate(tournee.date_tournee)} de ${tournee.livreur.nom} sera définitivement supprimée.`}
                    />
                }
            />
            <TourneeForm livreurs={livreurs} tournee={tournee} />
        </AppLayout>
    );
}
