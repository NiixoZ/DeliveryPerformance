import cn from '@/Components/ui/utils/cn';

/**
 * Two-thumb range slider for picking a [min, max] window (e.g. a price
 * range). 'value' = [min, max], 'onChange([min, max])'.
 */
export default function DualRangeSlider({ min = 0, max = 100, value, onChange, label, unit = '', className }) {
    const [lo, hi] = value;
    const left = ((lo - min) / (max - min)) * 100;
    const right = 100 - ((hi - min) / (max - min)) * 100;

    const setLo = (v) => onChange?.([Math.min(v, hi - 1), hi]);
    const setHi = (v) => onChange?.([lo, Math.max(v, lo + 1)]);

    return (
        <div className={className}>
            {label && (
                <div className="flex items-baseline justify-between mb-4">
                    <span className="font-mono text-xs text-muted">{label}</span>
                    <span className="font-mono text-sm font-semibold text-accent">
                        {lo}
                        {unit} &ndash; {hi}
                        {unit}
                    </span>
                </div>
            )}
            <div className="relative h-[22px] flex items-center">
                <div className="absolute left-0 right-0 h-2 rounded-full bg-surface2" />
                <div className="absolute h-2 rounded-full bg-accent" style={{ left: `${left}%`, right: `${right}%` }} />
                <input
                    type="range"
                    min={min}
                    max={max}
                    value={lo}
                    onChange={(e) => setLo(parseInt(e.target.value, 10))}
                    className="so-dual"
                />
                <input
                    type="range"
                    min={min}
                    max={max}
                    value={hi}
                    onChange={(e) => setHi(parseInt(e.target.value, 10))}
                    className="so-dual"
                />
            </div>
        </div>
    );
}
