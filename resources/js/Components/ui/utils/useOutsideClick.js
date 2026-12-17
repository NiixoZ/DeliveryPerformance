import { useEffect } from 'react';

/**
 * Calls `onOutside` when a click happens outside of any of the given refs.
 * @param {boolean} active - only listens while true.
 * @param {Array<import('react').RefObject>} refs
 * @param {() => void} onOutside
 */
export default function useOutsideClick(active, refs, onOutside) {
    useEffect(() => {
        if (!active) return;

        const handle = (event) => {
            const inside = refs.some((ref) => ref.current && ref.current.contains(event.target));
            if (!inside) onOutside();
        };

        document.addEventListener('mousedown', handle, true);
        return () => document.removeEventListener('mousedown', handle, true);
    }, [active, onOutside, refs]);
}
