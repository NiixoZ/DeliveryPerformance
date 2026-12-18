import FormField from '@/Components/app/FormField';
import LivreurSelect from '@/Components/filters/LivreurSelect';
import Button from '@/Components/ui/buttons/Button';
import Card from '@/Components/ui/cards/Card';
import InputNumber from '@/Components/ui/inputs/InputNumber';
import InputText from '@/Components/ui/inputs/InputText';
import { TOURNEE_DEFAULTS, TOURNEE_NUMERIC_FIELDS } from '@/config/tournees';
import { todayISO } from '@/utils/format';
import { Link, useForm } from '@inertiajs/react';

/** Champs éditables d'une tournée existante, au format du formulaire. */
function fromTournee(tournee) {
    return Object.fromEntries(Object.keys(TOURNEE_DEFAULTS).map((key) => [key, tournee[key] ?? '']));
}

/**
 * Formulaire de saisie (création) ou de modification d'une tournée.
 * Avec 'tournee', le formulaire est pré-rempli et envoie un PUT.
 */
export default function TourneeForm({ livreurs, tournee }) {
    const editing = !!tournee;
    const { data, setData, post, put, processing, errors, reset } = useForm(editing ? fromTournee(tournee) : TOURNEE_DEFAULTS);

    const submit = (e) => {
        e.preventDefault();
        if (editing) put(route('tournees.update', tournee.id));
        else post(route('tournees.store'), { onSuccess: () => reset() });
    };

    return (
        <Card as="form" onSubmit={submit} className="flex flex-col gap-6">
            <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Livreur" error={errors.livreur_id}>
                    <LivreurSelect livreurs={livreurs} value={data.livreur_id} onChange={(v) => setData('livreur_id', v)} error={errors.livreur_id} />
                </FormField>
                <FormField id="date_tournee" label="Date de la tournée" error={errors.date_tournee}>
                    <InputText
                        id="date_tournee"
                        type="date"
                        value={data.date_tournee}
                        max={todayISO()}
                        onChange={(e) => setData('date_tournee', e.target.value)}
                        error={!!errors.date_tournee}
                    />
                </FormField>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {TOURNEE_NUMERIC_FIELDS.map((field) => (
                    <FormField key={field.name} id={field.name} label={field.label} help={field.help} error={errors[field.name]}>
                        <InputNumber
                            id={field.name}
                            min={field.min}
                            step={1}
                            value={data[field.name]}
                            onChange={(e) => setData(field.name, e.target.value)}
                            error={!!errors[field.name]}
                        />
                    </FormField>
                ))}
            </div>

            <div className="flex justify-end gap-3">
                {editing && (
                    <Button as={Link} href={route('tournees.index')} variant="ghost">
                        Annuler
                    </Button>
                )}
                <Button type="submit" disabled={processing}>
                    {editing ? 'Enregistrer les modifications' : 'Enregistrer la tournée'}
                </Button>
            </div>
        </Card>
    );
}
