/**
 * Indicateurs du tableau de bord. 'alerte' correspond à la clé d'alerte
 * renvoyée par le backend (App\Services\PerformanceService).
 * 'objectif(objectifs)' renvoie le libellé de l'objectif affiché en légende.
 */
export const PERFORMANCE_METRICS = [
    { key: 'jours_travailles', header: 'Jours travaillés', format: 'number' },
    {
        key: 'taux_livraison',
        header: 'Taux de livraison',
        format: 'percent',
        alerte: 'taux_livraison',
        objectif: (o) => `≥ ${o.taux_livraison_min} %`,
        description: 'Colis livrés / colis prévus',
    },
    {
        key: 'dnr',
        header: 'DNR',
        format: 'number',
        alerte: 'dnr',
        objectif: (o) => `< ${o.dnr_seuil}`,
        description: 'Colis déclarés livrés mais signalés non reçus',
    },
    {
        key: 'taux_photos',
        header: 'Photos conformes',
        format: 'percent',
        alerte: 'taux_photos',
        objectif: (o) => `≥ ${o.taux_photos_min} %`,
        description: 'Photos conformes / colis livrés',
    },
];

/** Libellés courts des alertes (badges). */
export const ALERTE_LABELS = {
    taux_livraison: 'Taux de livraison',
    taux_photos: 'Photos',
    dnr: 'DNR',
};

/**
 * Courbes journalières de l'équipe. 'taux': clé du taux dans les séries par jour,
 * 'objectif': clé du seuil dans les objectifs, 'numerateur' / 'denominateur':
 * colonnes affichées dans l'infobulle et le tableau.
 */
export const DAILY_RATE_CHARTS = [
    {
        taux: 'taux_livraison',
        objectif: 'taux_livraison_min',
        title: 'Taux de livraison par jour',
        subtitle: "Colis livrés / colis prévus, toute l'équipe",
        numerateur: { key: 'colis_livres', label: 'Colis livrés' },
        denominateur: { key: 'colis_prevus', label: 'Colis prévus' },
    },
    {
        taux: 'taux_photos',
        objectif: 'taux_photos_min',
        title: 'Taux de photos conformes par jour',
        subtitle: "Photos conformes / colis livrés, toute l'équipe",
        numerateur: { key: 'photos_conformes', label: 'Photos conformes' },
        denominateur: { key: 'colis_livres', label: 'Colis livrés' },
    },
];

/** Couleurs des graphiques (tokens CSS validés pour les thèmes clair et sombre). */
export const CHART_COLORS = {
    serie: 'var(--chart-1)',
    alerte: 'var(--chart-alert)',
};
