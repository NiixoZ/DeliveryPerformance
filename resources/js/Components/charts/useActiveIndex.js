import { useState } from 'react';

/**
 * Index de la donnée survolée / focalisée. Le clavier (flèches) donne
 * accès aux mêmes infobulles que la souris.
 */
export default function useActiveIndex(length) {
    const [active, setActive] = useState(null);

    const keyboard = {
        tabIndex: 0,
        onFocus: () => setActive((i) => i ?? length - 1),
        onBlur: () => setActive(null),
        onKeyDown: (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') setActive((i) => Math.max(0, (i ?? length) - 1));
            else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') setActive((i) => Math.min(length - 1, (i ?? -1) + 1));
            else if (e.key === 'Escape') setActive(null);
            else return;
            e.preventDefault();
        },
    };

    return [active, setActive, keyboard];
}
