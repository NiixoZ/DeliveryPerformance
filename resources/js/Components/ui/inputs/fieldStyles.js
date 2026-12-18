import cn from '@/Components/ui/utils/cn';

/** Shared classes for every text-like field (input, textarea, select trigger, ...). */
export function fieldClasses({ error = false, className = '' } = {}) {
    return cn(
        'w-full font-sans text-sm text-ink bg-bg border rounded-[12px] px-3.5 py-3 outline-none ring-0 focus:ring-0 transition-colors duration-200',
        'placeholder:text-muted',
        error ? 'border-danger' : 'border-line focus:border-accent',
        className,
    );
}

/** Classes for a wrapper 'div' that should look focused when its inner input is focused (icon + input combos). */
export function fieldGroupClasses({ error = false, focused = false, className = '' } = {}) {
    return cn(
        'flex items-center gap-2.5 bg-bg border rounded-[12px] px-3.5 transition-colors duration-200',
        error ? 'border-danger' : focused ? 'border-accent' : 'border-line',
        className,
    );
}
