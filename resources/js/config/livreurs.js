import { todayISO } from '@/utils/format';

/** Valeurs initiales du formulaire d'ajout d'un livreur. */
export const LIVREUR_DEFAULTS = {
    nom: '',
    date_entree: todayISO(),
    actif: true,
};
