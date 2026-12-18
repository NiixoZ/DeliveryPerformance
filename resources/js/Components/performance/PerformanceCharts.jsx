import DailyDnrChart from '@/Components/performance/DailyDnrChart';
import DailyRateChart from '@/Components/performance/DailyRateChart';
import DnrByLivreurChart from '@/Components/performance/DnrByLivreurChart';
import { Stagger, StaggerItem } from '@/Components/motion/Stagger';
import { STAGGER } from '@/config/motion';
import { DAILY_RATE_CHARTS } from '@/config/performance';

/**
 * Grille des graphiques du tableau de bord (tous filtrés par la même période).
 * Les cartes arrivent l'une après l'autre, puis chaque graphe se dessine.
 */
export default function PerformanceCharts({ jours, livreurs, objectifs, periode }) {
    return (
        <Stagger inherit stagger={STAGGER.items} className="grid gap-4 lg:grid-cols-2">
            {DAILY_RATE_CHARTS.map((chart) => (
                <StaggerItem key={chart.taux} className="flex min-w-0 flex-col">
                    <DailyRateChart chart={chart} jours={jours} objectif={objectifs[chart.objectif]} periode={periode} />
                </StaggerItem>
            ))}
            <StaggerItem className="flex min-w-0 flex-col">
                <DailyDnrChart jours={jours} periode={periode} />
            </StaggerItem>
            <StaggerItem className="flex min-w-0 flex-col">
                <DnrByLivreurChart livreurs={livreurs} seuil={objectifs.dnr_seuil} />
            </StaggerItem>
        </Stagger>
    );
}
