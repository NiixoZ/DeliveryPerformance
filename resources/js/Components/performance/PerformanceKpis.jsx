import StatTile from '@/Components/charts/StatTile';
import AnimatedNumber from '@/Components/motion/AnimatedNumber';
import { Stagger, StaggerItem } from '@/Components/motion/Stagger';
import { STAGGER } from '@/config/motion';
import { formatNumber, formatPercent } from '@/utils/format';

const OK = { tone: 'good', label: 'Objectif atteint' };
const KO = { tone: 'bad', label: "Sous l'objectif" };
const WATCH = { tone: 'bad', label: 'À surveiller' };

const formatInteger = (v) => formatNumber(Math.round(v));

function rateStatus(taux, min) {
    if (taux === null || taux === undefined) return undefined;
    return taux < min ? KO : OK;
}

/** Rangée d'indicateurs clés de l'équipe sur la période (les valeurs défilent jusqu'au résultat). */
export default function PerformanceKpis({ synthese: s, objectifs: o }) {
    const pluriel = (n) => (n > 1 ? 's' : '');

    const tiles = [
        {
            label: 'Taux de livraison',
            value: <AnimatedNumber value={s.taux_livraison} format={formatPercent} />,
            hint: `Objectif ≥ ${o.taux_livraison_min} %`,
            status: rateStatus(s.taux_livraison, o.taux_livraison_min),
        },
        {
            label: 'Photos conformes',
            value: <AnimatedNumber value={s.taux_photos} format={formatPercent} />,
            hint: `Objectif ≥ ${o.taux_photos_min} %`,
            status: rateStatus(s.taux_photos, o.taux_photos_min),
        },
        {
            label: 'DNR',
            value: <AnimatedNumber value={s.dnr} format={formatInteger} />,
            hint: `${s.nb_alertes_dnr} livreur${pluriel(s.nb_alertes_dnr)} à ${o.dnr_seuil} DNR ou plus`,
            status: s.nb_livreurs ? (s.nb_alertes_dnr > 0 ? WATCH : OK) : undefined,
        },
        {
            label: 'Livreurs sous les objectifs',
            value: (
                <>
                    <AnimatedNumber value={s.nb_sous_objectifs} format={formatInteger} /> / {s.nb_livreurs}
                </>
            ),
            hint: `${formatNumber(s.nb_tournees)} tournée${pluriel(s.nb_tournees)} sur la période`,
            status: s.nb_livreurs ? (s.nb_sous_objectifs > 0 ? WATCH : OK) : undefined,
        },
    ];

    return (
        <Stagger inherit stagger={STAGGER.items} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tiles.map((tile) => (
                <StaggerItem key={tile.label}>
                    <StatTile {...tile} />
                </StaggerItem>
            ))}
        </Stagger>
    );
}
