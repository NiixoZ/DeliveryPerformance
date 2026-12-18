/** Entrées du menu principal (nom de route Ziggy + libellé). 'match': motif des routes actives. */
export const NAVIGATION = [
    { route: 'dashboard', label: 'Tableau de bord', match: 'dashboard' },
    { route: 'tournees.index', label: 'Tournées', match: 'tournees.*', exclude: 'tournees.create' },
    { route: 'tournees.create', label: 'Saisir une tournée', match: 'tournees.create' },
    { route: 'livreurs.index', label: 'Livreurs', match: 'livreurs.*' },
];

export const APP_NAME = 'Performance Livreurs';
