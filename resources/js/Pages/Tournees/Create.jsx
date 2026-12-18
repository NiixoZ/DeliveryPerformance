import PageHeader from '@/Components/app/PageHeader';
import TourneeForm from '@/Components/tournees/TourneeForm';
import Button from '@/Components/ui/buttons/Button';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';

export default function Create({ livreurs }) {
    return (
        <AppLayout>
            <Head title="Saisir une tournée" />
            <PageHeader
                title="Saisir une tournée"
                description="Résultats d'une journée de travail d'un livreur."
                actions={
                    <Button as={Link} href={route('tournees.index')} variant="outline" size="sm">
                        Voir les tournées
                    </Button>
                }
            />
            <TourneeForm livreurs={livreurs} />
        </AppLayout>
    );
}
