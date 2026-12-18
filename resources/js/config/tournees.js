import { todayISO } from '@/utils/format';

/**
 * Champs numériques du formulaire de saisie d'une tournée.
 * Ajouter/retirer/renommer un champ ici suffit à mettre le formulaire à jour.
 */
export const TOURNEE_NUMERIC_FIELDS = [
    { name: 'colis_prevus', label: 'Colis prévus', min: 1 },
    { name: 'colis_livres', label: 'Colis livrés', min: 0 },
    { name: 'dnr', label: 'DNR', min: 0, help: 'Colis déclarés livrés mais signalés non reçus par le client.' },
    { name: 'photos_conformes', label: 'Photos conformes', min: 0, help: 'Colis livrés avec une photo de livraison conforme.' },
];

/** Valeurs initiales du formulaire. */
export const TOURNEE_DEFAULTS = {
    livreur_id: '',
    date_tournee: todayISO(),
    colis_prevus: '',
    colis_livres: '',
    dnr: '0',
    photos_conformes: '',
};

/** Colonnes de la liste des tournées. */
export const TOURNEE_COLUMNS = [
    { key: 'date_tournee', header: 'Date', width: '1fr', type: 'date' },
    { key: 'livreur', header: 'Livreur', width: '1.6fr' },
    { key: 'colis_prevus', header: 'Colis prévus', width: '1fr', align: 'right', type: 'number' },
    { key: 'colis_livres', header: 'Colis livrés', width: '1fr', align: 'right', type: 'number' },
    { key: 'dnr', header: 'DNR', width: '0.7fr', align: 'right', type: 'number' },
    { key: 'photos_conformes', header: 'Photos conformes', width: '1.2fr', align: 'right', type: 'number' },
];
