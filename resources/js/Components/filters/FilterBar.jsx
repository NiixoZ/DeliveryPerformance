import Button from '@/Components/ui/buttons/Button';
import Card from '@/Components/ui/cards/Card';

/**
 * Conteneur de filtres: les champs passés en 'children' + boutons Filtrer / Réinitialiser.
 * Le formulaire se soumet aussi avec la touche Entrée.
 */
export default function FilterBar({ onApply, onReset, children }) {
    return (
        <Card padding="sm">
            <form
                className="flex flex-wrap items-end gap-4"
                onSubmit={(e) => {
                    e.preventDefault();
                    onApply();
                }}
            >
                {children}
                <div className="flex gap-2 ms-auto">
                    <Button type="button" variant="ghost" size="sm" onClick={onReset}>
                        Réinitialiser
                    </Button>
                    <Button type="submit" size="sm">
                        Filtrer
                    </Button>
                </div>
            </form>
        </Card>
    );
}
