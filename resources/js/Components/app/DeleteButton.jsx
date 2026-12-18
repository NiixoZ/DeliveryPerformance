import Button from '@/Components/ui/buttons/Button';
import IconButton from '@/Components/ui/buttons/IconButton';
import ConfirmModal from '@/Components/ui/overlay/ConfirmModal';
import Tooltip from '@/Components/ui/overlay/Tooltip';
import { router } from '@inertiajs/react';
import { useState } from 'react';
import { HiTrash } from 'react-icons/hi2';

/**
 * Bouton de suppression avec fenêtre de confirmation, puis requête DELETE vers 'href'.
 * 'disabledReason': désactive le bouton et explique pourquoi (infobulle).
 * 'iconOnly': version compacte pour les lignes de tableau.
 */
export default function DeleteButton({ href, title, description, label = 'Supprimer', disabledReason, iconOnly = false }) {
    const [open, setOpen] = useState(false);
    const [processing, setProcessing] = useState(false);

    const confirm = () =>
        router.delete(href, {
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onFinish: () => {
                setProcessing(false);
                setOpen(false);
            },
        });

    const trigger = iconOnly ? (
        <IconButton
            variant="ghost"
            size="sm"
            label={label}
            disabled={!!disabledReason}
            onClick={() => setOpen(true)}
            className="hover:text-danger disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-ink-soft"
        >
            <HiTrash />
        </IconButton>
    ) : (
        <Button variant="outline" size="sm" icon={<HiTrash />} disabled={!!disabledReason} onClick={() => setOpen(true)} className="hover:border-danger hover:text-danger">
            {label}
        </Button>
    );

    return (
        <>
            {disabledReason ? (
                <Tooltip content={disabledReason} variant="neutral">
                    {/* span focusable: l'infobulle reste accessible au clavier sur un bouton désactivé */}
                    <span tabIndex={0}>{trigger}</span>
                </Tooltip>
            ) : (
                trigger
            )}
            <ConfirmModal
                show={open}
                onClose={() => !processing && setOpen(false)}
                onConfirm={confirm}
                variant="danger"
                icon={<HiTrash />}
                title={title}
                description={description}
                confirmLabel={processing ? 'Suppression...' : 'Supprimer'}
            />
        </>
    );
}
