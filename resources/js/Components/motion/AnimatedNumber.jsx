import { DURATION, EASE } from '@/config/motion';
import { animate, useReducedMotion } from 'motion/react';
import useReveal from '@/Components/motion/useReveal';
import { useEffect, useRef, useState } from 'react';

/**
 * Nombre qui défile de sa valeur précédente vers la nouvelle (au montage: depuis 0,
 * une fois sa carte arrivée et visible).
 * 'format' transforme la valeur intermédiaire en texte (pourcentage, entier...).
 * Une valeur nulle est affichée directement, sans animation.
 */
export default function AnimatedNumber({ value, format = String, duration = DURATION.number }) {
    const reduce = useReducedMotion();
    const ref = useRef(null);
    const show = useReveal(ref);
    // Dernière valeur réellement affichée: une animation interrompue repart de là, sans saut.
    const shown = useRef(0);
    const [display, setDisplay] = useState(reduce || value === null || value === undefined ? value : 0);

    useEffect(() => {
        if (reduce || value === null || value === undefined) {
            setDisplay(value);
            shown.current = value ?? 0;
            return undefined;
        }
        if (!show) return undefined;
        const controls = animate(shown.current, value, {
            duration,
            ease: EASE,
            onUpdate: (v) => {
                shown.current = v;
                setDisplay(v);
            },
        });
        return () => controls.stop();
    }, [value, reduce, duration, show]);

    return <span ref={ref}>{format(display)}</span>;
}
