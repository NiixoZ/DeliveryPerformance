import cn from '@/Components/ui/utils/cn';

/** Labeled progress bar, or a bare track when `label` is omitted (pass an `items` array for a stacked list instead). */
export default function ProgressBar({ label, value = 0, max = 100, className }) {
    const pct = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div className={className}>
            {label && (
                <div className="flex justify-between text-[13px] font-semibold mb-1.5">
                    <span className="text-ink">{label}</span>
                    <span className="font-mono text-xs text-accent">{Math.round(pct)}%</span>
                </div>
            )}
            <div className="h-[9px] rounded-full bg-surface2 overflow-hidden">
                <div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent-soft transition-[width] duration-500"
                    style={{ width: `${pct}%` }}
                />
            </div>
        </div>
    );
}
