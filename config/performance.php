<?php

/*
|--------------------------------------------------------------------------
| Suivi de la performance des livreurs
|--------------------------------------------------------------------------
|
| Objectifs utilisés pour mettre en évidence les livreurs sous les objectifs
| sur une période. Modifiables sans toucher au code via le fichier .env.
|
*/

return [

    'objectifs' => [
        // Taux de livraison minimal attendu (en %): colis livrés / colis prévus.
        'taux_livraison_min' => (float) env('OBJECTIF_TAUX_LIVRAISON_MIN', 98),

        // Taux de photos conformes minimal attendu (en %): photos conformes / colis livrés.
        'taux_photos_min' => (float) env('OBJECTIF_TAUX_PHOTOS_MIN', 95),

        // Nombre de DNR à partir duquel le livreur est signalé ("au moins N DNR").
        'dnr_seuil' => (int) env('OBJECTIF_DNR_SEUIL', 2),
    ],

    // Nombre de tournées affichées par page dans la liste.
    'tournees_par_page' => (int) env('TOURNEES_PAR_PAGE', 15),

];
