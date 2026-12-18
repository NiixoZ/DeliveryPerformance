import FormField from '@/Components/app/FormField';
import Button from '@/Components/ui/buttons/Button';
import Card from '@/Components/ui/cards/Card';
import InputText from '@/Components/ui/inputs/InputText';
import Switch from '@/Components/ui/inputs/Switch';
import { LIVREUR_DEFAULTS } from '@/config/livreurs';
import { todayISO } from '@/utils/format';
import { Link, useForm } from '@inertiajs/react';

/** Formulaire d'ajout (sans 'livreur') ou de modification d'un livreur. */
export default function LivreurForm({ livreur }) {
    const editing = !!livreur;
    const { data, setData, post, put, processing, errors } = useForm(
        editing ? { nom: livreur.nom, date_entree: livreur.date_entree, actif: livreur.actif } : LIVREUR_DEFAULTS,
    );

    const submit = (e) => {
        e.preventDefault();
        if (editing) put(route('livreurs.update', livreur.id));
        else post(route('livreurs.store'));
    };

    return (
        <Card as="form" onSubmit={submit} className="flex flex-col gap-6">
            <div className="grid gap-5 sm:grid-cols-2">
                <FormField id="nom" label="Nom" error={errors.nom}>
                    <InputText id="nom" value={data.nom} onChange={(e) => setData('nom', e.target.value)} error={!!errors.nom} isFocused={!editing} />
                </FormField>
                <FormField id="date_entree" label="Date d'entrée" error={errors.date_entree}>
                    <InputText
                        id="date_entree"
                        type="date"
                        value={data.date_entree}
                        max={todayISO()}
                        onChange={(e) => setData('date_entree', e.target.value)}
                        error={!!errors.date_entree}
                    />
                </FormField>
            </div>

            <FormField help="Un livreur inactif n'apparaît plus dans la saisie des tournées ; son historique est conservé." error={errors.actif}>
                <Switch label="Livreur actif" checked={data.actif} onChange={(v) => setData('actif', v)} className="justify-start" />
            </FormField>

            <div className="flex justify-end gap-3">
                <Button as={Link} href={route('livreurs.index')} variant="ghost">
                    Annuler
                </Button>
                <Button type="submit" disabled={processing}>
                    {editing ? 'Enregistrer les modifications' : 'Ajouter le livreur'}
                </Button>
            </div>
        </Card>
    );
}
