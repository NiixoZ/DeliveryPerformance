import { HiExclamationTriangle } from 'react-icons/hi2';
import cn from '@/Components/ui/utils/cn';
import { formatValue } from '@/utils/format';

/** Valeur d'un indicateur, en rouge avec une icône lorsqu'elle est hors objectif. */
export default function MetricValue({ value, format, alert = false }) {
    return (
        <span className={cn('inline-flex items-center gap-1.5 font-mono', alert ? 'text-danger font-bold' : 'text-ink')}>
            {alert && <HiExclamationTriangle aria-label="Hors objectif" />}
            {formatValue(value, format)}
        </span>
    );
}
