import Alert from '@/Components/ui/feedback/Alert';
import { ALERTE_LABELS } from '@/config/performance';

/** Encadré récapitulant les livreurs sous les objectifs sur la période. */
export default function UnderperformersAlert({ livreurs }) {
    const sousObjectifs = livreurs.filter((l) => l.sous_objectifs);

    if (livreurs.length === 0) return null;

    if (sousObjectifs.length === 0) {
        return (
            <Alert variant="success" title="Tous les objectifs sont atteints">
                Aucun livreur n'est sous les objectifs sur cette période.
            </Alert>
        );
    }

    return (
        <Alert
            variant="danger"
            title={`${sousObjectifs.length} livreur${sousObjectifs.length > 1 ? 's' : ''} sous les objectifs`}
            tag={`${sousObjectifs.length} / ${livreurs.length}`}
        >
            <ul className="mt-1 space-y-0.5">
                {sousObjectifs.map((l) => (
                    <li key={l.livreur_id}>
                        <strong className="text-ink">{l.nom}</strong>: {l.alertes.map((a) => ALERTE_LABELS[a]).join(', ')}
                    </li>
                ))}
            </ul>
        </Alert>
    );
}
