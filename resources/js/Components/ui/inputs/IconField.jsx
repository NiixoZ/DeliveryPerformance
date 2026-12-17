import { useState } from 'react';
import cn from '@/Components/ui/utils/cn';
import { fieldGroupClasses } from '@/Components/ui/inputs/fieldStyles';

/** Bordered group that hosts a leading icon + a bare input, focusing together (used by InputEmail, InputSearch). */
export default function IconField({ icon, trailing, error = false, inputProps = {}, className }) {
    const [focused, setFocused] = useState(false);

    return (
        <div className={cn(fieldGroupClasses({ error, focused }), className)}>
            {icon && <span className="text-muted text-sm flex-none">{icon}</span>}
            <input
                {...inputProps}
                onFocus={(e) => {
                    setFocused(true);
                    inputProps.onFocus?.(e);
                }}
                onBlur={(e) => {
                    setFocused(false);
                    inputProps.onBlur?.(e);
                }}
                className={cn('flex-1 min-w-0 bg-transparent border-none py-3 text-sm text-ink outline-none placeholder:text-muted', inputProps.className)}
            />
            {trailing}
        </div>
    );
}
