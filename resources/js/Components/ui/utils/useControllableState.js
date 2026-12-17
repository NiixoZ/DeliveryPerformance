import { useCallback, useState } from 'react';

/**
 * Lets a component work both controlled (`value`/`onChange` passed) and
 * uncontrolled (only `defaultValue` passed).
 * @param {{ value?: any, defaultValue?: any, onChange?: (value: any) => void }} options
 * @returns {[any, (value: any) => void]}
 */
export default function useControllableState({ value, defaultValue, onChange }) {
    const [uncontrolled, setUncontrolled] = useState(defaultValue);
    const isControlled = value !== undefined;
    const current = isControlled ? value : uncontrolled;

    const setValue = useCallback(
        (next) => {
            if (!isControlled) setUncontrolled(next);
            onChange?.(next);
        },
        [isControlled, onChange],
    );

    return [current, setValue];
}
