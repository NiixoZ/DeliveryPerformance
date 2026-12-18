import { fadeUp, staggerContainer, STAGGER } from '@/config/motion';
import { motion } from 'motion/react';
import { useState } from 'react';
import { RevealContext } from '@/Components/motion/useReveal';

/**
 * Conteneur qui fait apparaître ses enfants 'StaggerItem' l'un après l'autre.
 * 'inherit': démarre avec la cascade parente au lieu de démarrer seul au montage
 * (pour imbriquer une cascade dans un 'StaggerItem').
 */
export function Stagger({ stagger = STAGGER.page, delay = 0, inherit = false, className, children }) {
    const start = inherit ? {} : { initial: 'hidden', animate: 'visible' };

    return (
        <motion.div {...start} variants={staggerContainer(stagger, delay)} className={className}>
            {children}
        </motion.div>
    );
}

/**
 * Elément d'une cascade: fondu + glissement vers le haut.
 * Une fois arrivé, il autorise ses animations internes (graphes, chiffres, lignes)
 * à démarrer: voir 'useReveal'.
 */
export function StaggerItem({ className, children }) {
    const [arrived, setArrived] = useState(false);

    return (
        <motion.div variants={fadeUp} className={className} onAnimationComplete={() => setArrived(true)}>
            <RevealContext.Provider value={arrived}>{children}</RevealContext.Provider>
        </motion.div>
    );
}
