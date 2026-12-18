import { HiCheckCircle, HiExclamationTriangle } from 'react-icons/hi2';
import Card from '@/Components/ui/cards/Card';
import Text from '@/Components/ui/text/Text';
import cn from '@/Components/ui/utils/cn';

const STATUS = {
    good: { Icon: HiCheckCircle, className: 'text-success' },
    bad: { Icon: HiExclamationTriangle, className: 'text-danger' },
};

/**
 * Indicateur clé: libellé, valeur, précision (objectif...) et statut optionnel.
 * 'status': { tone: 'good' | 'bad', label } — toujours une icône + un libellé.
 */
export default function StatTile({ label, value, hint, status }) {
    const s = status && STATUS[status.tone];

    return (
        <Card padding="sm" className="flex h-full flex-col gap-1">
            <Text as="p" size="sm" color="muted">
                {label}
            </Text>
            <Text as="p" size="3xl" weight="semibold">
                {value}
            </Text>
            <div className="flex flex-wrap items-center justify-between gap-2">
                {hint && (
                    <Text as="span" size="xs" color="muted">
                        {hint}
                    </Text>
                )}
                {s && (
                    <span className={cn('inline-flex items-center gap-1 text-xs font-semibold', s.className)}>
                        <s.Icon className="flex-none" />
                        {status.label}
                    </span>
                )}
            </div>
        </Card>
    );
}
