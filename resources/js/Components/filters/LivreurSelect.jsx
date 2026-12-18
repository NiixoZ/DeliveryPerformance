import Select from '@/Components/ui/inputs/Select';

/**
 * Liste déroulante des livreurs. 'allLabel' ajoute une option "tous" (valeur '')
 * pour les filtres ; les livreurs inactifs sont signalés.
 */
export default function LivreurSelect({ livreurs, value, onChange, allLabel, placeholder = 'Choisir un livreur...', error, className }) {
    const options = [
        ...(allLabel ? [{ label: allLabel, value: '' }] : []),
        ...livreurs.map((l) => ({ label: l.actif === false ? `${l.nom} (inactif)` : l.nom, value: l.id })),
    ];

    return <Select options={options} value={value ?? ''} onChange={onChange} placeholder={placeholder} error={!!error} className={className} />;
}
