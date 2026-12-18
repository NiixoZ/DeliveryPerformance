import { useCallback, useRef, useState } from 'react';
import useOutsideClick from '@/Components/ui/utils/useOutsideClick';

/**
 * Shared open/close + flip-direction logic for every dropdown-like
 * component (Select, Combobox, DropdownMenu, ...). Works controlled
 * (pass 'open'/'onOpenChange') or uncontrolled (pass neither).
 */
export default function usePopover({ open: openProp, defaultOpen = false, onOpenChange } = {}) {
    const [openState, setOpenState] = useState(defaultOpen);
    const isControlled = openProp !== undefined;
    const open = isControlled ? openProp : openState;

    const triggerRef = useRef(null);
    const contentRef = useRef(null);
    const [placement, setPlacement] = useState('bottom');

    const setOpen = useCallback(
        (next) => {
            if (!isControlled) setOpenState(next);
            onOpenChange?.(next);
        },
        [isControlled, onOpenChange],
    );

    const open_ = useCallback(() => {
        const el = triggerRef.current;
        if (el) {
            const rect = el.getBoundingClientRect();
            const spaceBelow = (window.innerHeight || document.documentElement.clientHeight) - rect.bottom;
            setPlacement(spaceBelow < 240 ? 'top' : 'bottom');
        }
        setOpen(true);
    }, [setOpen]);

    const close = useCallback(() => setOpen(false), [setOpen]);
    const toggle = useCallback(() => (open ? close() : open_()), [open, open_, close]);

    useOutsideClick(open, [triggerRef, contentRef], close);

    return { open, openMenu: open_, close, toggle, triggerRef, contentRef, placement };
}
