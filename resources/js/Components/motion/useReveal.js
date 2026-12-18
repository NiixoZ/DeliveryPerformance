import { useInView } from 'motion/react';
import { createContext, useContext } from 'react';

/**
 * Vaut 'true' quand le 'StaggerItem' le plus proche a fini d'arriver.
 * Par défaut 'true': hors cascade, un composant s'anime dès qu'il est visible.
 */
export const RevealContext = createContext(true);

/**
 * Indique si un élément peut lancer son animation d'arrivée: sa carte est arrivée
 * ET il est visible à l'écran (un graphe en bas de page s'anime quand on y descend).
 * 'ref': référence vers l'élément observé. 'amount': part visible requise (0 à 1, ou 'some').
 */
export default function useReveal(ref, amount = 0.3) {
    const arrived = useContext(RevealContext);
    const inView = useInView(ref, { once: true, amount });

    return arrived && inView;
}
