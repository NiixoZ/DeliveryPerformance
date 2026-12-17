import { HiCheck, HiChevronRight } from 'react-icons/hi2';
import cn from '@/Components/ui/utils/cn';

/** Clickable row with a badge (initials/emoji), title + subtitle, and a trailing arrow. */
export default function ListRow({ badge, title, subtitle, active = false, onClick, className }) {
    return (
        <div
            onClick={onClick}
            data-cursor
            className={cn(
                'flex items-center gap-3.5 px-3 py-3.5 rounded-[12px] cursor-pointer transition-colors duration-150 hover:bg-surface2',
                active && 'bg-surface2',
                className,
            )}
        >
            <span
                className={cn(
                    'w-9 h-9 flex-none rounded-[8px] flex items-center justify-center font-extrabold',
                    active ? 'bg-accent text-accent-ink' : 'bg-surface2 text-ink',
                )}
            >
                {badge}
            </span>
            <span className="flex flex-col gap-0.5 min-w-0">
                <span className="text-sm font-semibold text-ink truncate">{title}</span>
                <span className="text-xs text-muted truncate">{subtitle}</span>
            </span>
            <span className="ml-auto text-accent flex-none">{active ? <HiCheck /> : <HiChevronRight />}</span>
        </div>
    );
}
