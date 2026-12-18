import Radio from '@/Components/ui/inputs/Radio';

/**
 * A set of mutually-exclusive radio options. 'options': [{ label, value }],
 * 'value' is the currently selected value, 'onChange(value)' fires on pick.
 */
export default function RadioGroup({ name, options = [], value, onChange, className }) {
    return (
        <div className={className ?? 'flex flex-col gap-[13px]'} role="radiogroup">
            {options.map((option) => (
                <Radio
                    key={option.value}
                    name={name}
                    label={option.label}
                    checked={value === option.value}
                    onChange={() => onChange?.(option.value)}
                />
            ))}
        </div>
    );
}
