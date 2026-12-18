import FormField from '@/Components/app/FormField';
import InputText from '@/Components/ui/inputs/InputText';

/** Sélection d'une période (dates de début et de fin incluses). */
export default function PeriodFilter({ debut, fin, onChange }) {
    return (
        <>
            <FormField id="date_debut" label="Du" className="w-44">
                <InputText id="date_debut" type="date" value={debut ?? ''} max={fin || undefined} onChange={(e) => onChange('date_debut', e.target.value)} />
            </FormField>
            <FormField id="date_fin" label="Au" className="w-44">
                <InputText id="date_fin" type="date" value={fin ?? ''} min={debut || undefined} onChange={(e) => onChange('date_fin', e.target.value)} />
            </FormField>
        </>
    );
}
