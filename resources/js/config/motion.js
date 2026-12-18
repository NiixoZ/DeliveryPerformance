/**
 * Réglages des animations (bibliothèque Motion).
 * Modifier ces valeurs suffit à changer le rythme de toute l'application.
 */

// Courbe de décélération douce, utilisée par défaut.
export const EASE = [0.22, 1, 0.36, 1];

// Durées en secondes.
export const DURATION = {
    fast: 0.2, // retours d'interaction (infobulle, bascule graphique/tableau)
    base: 0.4, // messages, petits éléments
    enter: 0.7, // arrivée d'un bloc de la page
    slow: 1, // barres horizontales
    chart: 1.4, // tracé d'une courbe
    column: 0.6, // pousse d'une colonne
    number: 1.4, // défilement d'un chiffre clé
};

// Décalage entre deux éléments d'une cascade (secondes).
export const STAGGER = {
    page: 0.14, // blocs de la page
    items: 0.1, // cartes d'une grille (chiffres clés, graphiques)
    rows: 0.05, // lignes d'un tableau
    bars: 0.04, // colonnes et barres d'un graphique
};

// Au-delà de ce nombre d'éléments, la cascade n'ajoute plus de délai (longues listes).
export const STAGGER_MAX = 12;

// Délai d'un élément dans une cascade, plafonné.
export const staggerDelay = (index, step) => Math.min(index, STAGGER_MAX) * step;

// Décalage vertical des éléments qui apparaissent (pixels).
export const OFFSET_Y = 24;

// Pas de 'delay' quand il vaut 0: un délai explicite écraserait celui calculé par une cascade parente.
export const transition = (duration = DURATION.base, delay = 0) => ({ duration, ease: EASE, ...(delay ? { delay } : {}) });

/** Variantes: apparition en fondu avec léger glissement vers le haut. */
export const fadeUp = {
    hidden: { opacity: 0, y: OFFSET_Y },
    visible: { opacity: 1, y: 0, transition: transition(DURATION.enter) },
};

/** Variantes d'un conteneur qui fait apparaître ses enfants en cascade. */
export const staggerContainer = (stagger = STAGGER.page, delayChildren = 0) => ({
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren } },
});
