import { useLayoutEffect, useRef, useState } from 'react';

/** Largeur courante d'un élément (ResizeObserver): les graphiques SVG s'y adaptent. */
export default function useElementWidth() {
    const ref = useRef(null);
    const [width, setWidth] = useState(0);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        setWidth(el.clientWidth);
        const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return [ref, width];
}
