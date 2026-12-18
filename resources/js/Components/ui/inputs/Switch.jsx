import cn from '@/Components/ui/utils/cn';

/** Toggle switch. Controlled: pass 'checked' + 'onChange(nextChecked)'. */
export default function Switch({ checked = false, onChange, label, disabled = false, className }) {
    return (
        <label className={cn('flex items-center justify-between gap-3', disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer', className)}>
            {label && <span className="text-sm font-semibold text-ink">{label}</span>}
            <input
                type="checkbox"
                checked={checked}
                disabled={disabled}
                onChange={(e) => onChange?.(e.target.checked)}
                className="sr-only peer"
            />
            <span
                aria-hidden="true"
                className={cn(
                    'inline-flex flex-none w-12 h-7 rounded-full p-[3px] transition-colors duration-200',
                    checked ? 'bg-accent' : 'bg-surface2',
                )}
            >
                <span
                    className={cn(
                        'w-[22px] h-[22px] rounded-full bg-white shadow-[0_2px_5px_rgba(0,0,0,.25)] transition-transform duration-200',
                        checked && 'translate-x-5',
                    )}
                />
            </span>
        </label>
    );
}
