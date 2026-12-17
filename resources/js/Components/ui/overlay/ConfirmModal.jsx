import { HiCog6Tooth, HiXMark } from 'react-icons/hi2';
import Modal from '@/Components/ui/overlay/Modal';
import Button from '@/Components/ui/buttons/Button';
import Title from '@/Components/ui/text/Title';
import Paragraph from '@/Components/ui/text/Paragraph';

/**
 * Confirmation / destructive-action dialog built on `Modal`. `variant`:
 * "default" (accent icon, left-aligned) or "danger" (red icon, centered,
 * full-width action buttons) — matches the two modal styles in the design.
 */
export default function ConfirmModal({
    show,
    onClose,
    onConfirm,
    variant = 'default',
    icon = <HiCog6Tooth />,
    title,
    description,
    confirmLabel = 'Confirmer',
    cancelLabel = 'Annuler',
    maxWidth = variant === 'danger' ? 'sm' : 'md',
}) {
    const danger = variant === 'danger';

    return (
        <Modal show={show} onClose={onClose} maxWidth={maxWidth}>
            <div className={danger ? 'p-[30px] text-center' : 'p-[30px]'}>
                <div className={danger ? 'flex flex-col items-center' : 'flex items-start justify-between gap-3.5 mb-3.5'}>
                    <span
                        className={
                            danger
                                ? 'w-14 h-14 mb-4 rounded-full bg-[color-mix(in_srgb,var(--danger)_15%,var(--bg))] text-danger flex items-center justify-center text-2xl font-extrabold'
                                : 'w-[46px] h-[46px] rounded-[16px] bg-accent text-accent-ink flex items-center justify-center text-[22px] font-extrabold'
                        }
                    >
                        {icon}
                    </span>
                    {!danger && (
                        <button type="button" onClick={onClose} data-cursor className="text-muted text-[19px] px-1.5 hover:text-accent">
                            <HiXMark />
                        </button>
                    )}
                </div>
                <Title level={3} className="mb-2">
                    {title}
                </Title>
                <Paragraph className="mb-6">{description}</Paragraph>
                <div className={danger ? 'flex gap-2.5' : 'flex gap-2.5 justify-end'}>
                    <Button variant="outline" size="md" onClick={onClose} className={danger ? 'flex-1' : ''}>
                        {cancelLabel}
                    </Button>
                    <Button variant={danger ? 'danger' : 'primary'} size="md" onClick={onConfirm} className={danger ? 'flex-1' : ''}>
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
