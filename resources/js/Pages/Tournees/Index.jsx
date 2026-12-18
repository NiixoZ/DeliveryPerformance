import PageHeader from '@/Components/app/PageHeader';
import FilterBar from '@/Components/filters/FilterBar';
import LivreurSelect from '@/Components/filters/LivreurSelect';
import PeriodFilter from '@/Components/filters/PeriodFilter';
import FormField from '@/Components/app/FormField';
import TourneesTable from '@/Components/tournees/TourneesTable';
import Button from '@/Components/ui/buttons/Button';
import useFilters from '@/hooks/useFilters';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ tournees, livreurs, filters }) {
    const { values, set, apply, reset } = useFilters('tournees.index', { ...filters, livreur_id: filters.livreur_id ?? '' });

    return (
        <AppLayout>
            <Head title="Tournées" />
            <PageHeader
                title="Tournées"
                description="Résultats des tournées, filtrables par livreur et par période."
                actions={
                    <Button as={Link} href={route('tournees.create')} size="sm">
                        Saisir une tournée
                    </Button>
                }
            />
            <FilterBar onApply={apply} onReset={reset}>
                <FormField label="Livreur" className="w-64">
                    <LivreurSelect livreurs={livreurs} value={values.livreur_id} onChange={(v) => set('livreur_id', v)} allLabel="Tous les livreurs" />
                </FormField>
                <PeriodFilter debut={values.date_debut} fin={values.date_fin} onChange={set} />
            </FilterBar>
            <TourneesTable tournees={tournees} filters={filters} />
        </AppLayout>
    );
}
