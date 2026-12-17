import { HiCheck } from 'react-icons/hi2';
import cn from '@/Components/ui/utils/cn';

const VARIANTS = {
    success: 'bg-success text-white',
    info: 'bg-info text-white',
    warning: 'bg-warning text-white',
    danger: 'bg-danger text-white',
};

/** A single filled toast bubble (title + message + icon). Presentational — see `ToastProvider` for the imperative stack. */
export default function Toast({ variant = 'success', icon = <HiCheck />, title, message, className }) {
    return (
        <div className={cn('flex items-center gap-3.5 rounded-[16px] px-[18px] py-[15px] shadow-warm', VARIANTS[variant] ?? VARIANTS.success, className)}>
            <span className="text-lg flex-none">{icon}</span>
            <div className="flex-1">
                {title && <div className="font-display font-semibold text-sm">{title}</div>}
                {message && <div className="text-xs opacity-90">{message}</div>}
            </div>
        </div>
    );
}
