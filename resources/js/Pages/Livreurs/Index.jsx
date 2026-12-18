import PageHeader from '@/Components/app/PageHeader';
import LivreursTable from '@/Components/livreurs/LivreursTable';
import Button from '@/Components/ui/buttons/Button';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ livreurs }) {
    const actifs = livreurs.filter((l) => l.actif).length;

    return (
        <AppLayout>
            <Head title="Livreurs" />
            <PageHeader
                title="Livreurs"
                description={`${livreurs.length} livreur${livreurs.length > 1 ? 's' : ''}, dont ${actifs} actif${actifs > 1 ? 's' : ''}. Un livreur qui a des tournées ne peut pas être supprimé: désactivez-le.`}
                actions={
                    <Button as={Link} href={route('livreurs.create')} size="sm">
                        Ajouter un livreur
                    </Button>
                }
            />
            <LivreursTable livreurs={livreurs} />
        </AppLayout>
    );
}
