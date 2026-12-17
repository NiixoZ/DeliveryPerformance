import Checkbox from '@/Components/ui/inputs/Checkbox';

/**
 * A vertical list of checkboxes sharing on/off state, e.g. a set of
 * multi-select preferences. `items`: [{ label, checked }], `onToggle(index)`.
 */
export default function CheckboxGroup({ items = [], onToggle, className }) {
    return (
        <div className={className ?? 'flex flex-col gap-[13px]'}>
            {items.map((item, i) => (
                <Checkbox key={item.key ?? i} label={item.label} checked={item.checked} onChange={() => onToggle?.(i)} />
            ))}
        </div>
    );
}
