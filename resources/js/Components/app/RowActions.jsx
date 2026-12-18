import DeleteButton from '@/Components/app/DeleteButton';
import IconButton from '@/Components/ui/buttons/IconButton';
import { Link } from '@inertiajs/react';
import { HiPencilSquare } from 'react-icons/hi2';

/** Actions d'une ligne de tableau: modifier (lien) + supprimer (avec confirmation). */
export default function RowActions({ editHref, editLabel = 'Modifier', deleteHref, deleteTitle, deleteDescription, deleteDisabledReason }) {
    return (
        <span className="flex items-center justify-end gap-1">
            <IconButton as={Link} href={editHref} variant="ghost" size="sm" label={editLabel}>
                <HiPencilSquare />
            </IconButton>
            <DeleteButton href={deleteHref} title={deleteTitle} description={deleteDescription} disabledReason={deleteDisabledReason} iconOnly />
        </span>
    );
}
