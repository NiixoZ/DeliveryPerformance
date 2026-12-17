import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Title from '@/Components/ui/text/Title';
import Card from '@/Components/ui/cards/Card';
import Paragraph from '@/Components/ui/text/Paragraph';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout header={<Title level={3}>Dashboard</Title>}>
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <Card>
                        <Paragraph>You're logged in!</Paragraph>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
