import PageHeader from '@/Components/app/PageHeader';
import LivreurForm from '@/Components/livreurs/LivreurForm';
import AppLayout from '@/Layouts/AppLayout';
import { Head } from '@inertiajs/react';

export default function Create() {
    return (
        <AppLayout>
            <Head title="Ajouter un livreur" />
            <PageHeader title="Ajouter un livreur" />
            <LivreurForm />
        </AppLayout>
    );
}
