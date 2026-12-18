import DeleteButton from '@/Components/app/DeleteButton';
import PageHeader from '@/Components/app/PageHeader';
import LivreurForm from '@/Components/livreurs/LivreurForm';
import AppLayout from '@/Layouts/AppLayout';
import { Head } from '@inertiajs/react';

export default function Edit({ livreur }) {
    const nb = livreur.tournees_count;

    return (
        <AppLayout>
            <Head title={`Modifier ${livreur.nom}`} />
            <PageHeader
                title={`Modifier ${livreur.nom}`}
                description={`${nb} tournée${nb > 1 ? 's' : ''} enregistrée${nb > 1 ? 's' : ''}.`}
                actions={
                    <DeleteButton
                        href={route('livreurs.destroy', livreur.id)}
                        title={`Supprimer ${livreur.nom} ?`}
                        description="Ce livreur sera définitivement supprimé."
                        disabledReason={nb > 0 ? 'A des tournées: désactivez-le plutôt' : undefined}
                    />
                }
            />
            <LivreurForm livreur={livreur} />
        </AppLayout>
    );
}
