import { forwardRef } from 'react';
import cn from '@/Components/ui/utils/cn';

/**
 * Single-thumb range slider with a filled track. 'value'/'onChange(number)',
 * 'label' + 'unit' render the value readout above the track like the design.
 */
const RangeSlider = forwardRef(function RangeSlider({ min = 0, max = 100, value, onChange, label, unit = '', className, trackClassName }, ref) {
    const pct = ((value - min) / (max - min)) * 100;
    const fill = `linear-gradient(90deg,var(--accent) 0%,var(--accent) ${pct}%,var(--surface2) ${pct}%,var(--surface2) 100%)`;

    return (
        <div className={className}>
            {label && (
                <div className="flex items-baseline justify-between mb-3.5">
                    <span className="text-sm font-semibold text-ink">{label}</span>
                    <span className="font-mono font-semibold text-accent">
                        {value}
                        {unit}
                    </span>
                </div>
            )}
            <input
                ref={ref}
                type="range"
                min={min}
                max={max}
                value={value}
                onChange={(e) => onChange?.(parseInt(e.target.value, 10))}
                className={cn('so-range w-full cursor-pointer', trackClassName)}
                style={{ background: fill }}
            />
        </div>
    );
});

export default RangeSlider;
