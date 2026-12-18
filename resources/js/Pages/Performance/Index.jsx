import PageHeader from '@/Components/app/PageHeader';
import FilterBar from '@/Components/filters/FilterBar';
import PeriodFilter from '@/Components/filters/PeriodFilter';
import PerformanceCharts from '@/Components/performance/PerformanceCharts';
import PerformanceKpis from '@/Components/performance/PerformanceKpis';
import PerformanceTable from '@/Components/performance/PerformanceTable';
import UnderperformersAlert from '@/Components/performance/UnderperformersAlert';
import Switch from '@/Components/ui/inputs/Switch';
import Title from '@/Components/ui/text/Title';
import useFilters from '@/hooks/useFilters';
import AppLayout from '@/Layouts/AppLayout';
import { formatDate } from '@/utils/format';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ livreurs, synthese, jours, objectifs, filters }) {
    const { values, set, apply, reset } = useFilters('dashboard', filters);
    const [seulementSousObjectifs, setSeulementSousObjectifs] = useState(false);

    const lignes = seulementSousObjectifs ? livreurs.filter((l) => l.sous_objectifs) : livreurs;

    return (
        <AppLayout>
            <Head title="Tableau de bord" />
            <PageHeader
                title="Tableau de bord"
                description={`Performance du ${formatDate(filters.date_debut)} au ${formatDate(filters.date_fin)}.`}
            />
            <FilterBar onApply={apply} onReset={reset}>
                <PeriodFilter debut={values.date_debut} fin={values.date_fin} onChange={set} />
            </FilterBar>

            <PerformanceKpis synthese={synthese} objectifs={objectifs} />
            <PerformanceCharts jours={jours} livreurs={livreurs} objectifs={objectifs} periode={filters} />

            <Title level={3} as="h2" className="mt-4">
                Détail par livreur
            </Title>
            <UnderperformersAlert livreurs={livreurs} />
            <Switch
                label="Afficher uniquement les livreurs sous les objectifs"
                checked={seulementSousObjectifs}
                onChange={setSeulementSousObjectifs}
                className="justify-start self-start"
            />
            <PerformanceTable livreurs={lignes} />
        </AppLayout>
    );
}
