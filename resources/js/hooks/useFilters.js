import { router } from '@inertiajs/react';
import { useState } from 'react';

/**
 * État local de filtres, appliqué via une visite Inertia (query string).
 * 'initial': filtres actuellement appliqués, renvoyés par le serveur.
 */
export default function useFilters(routeName, initial) {
    const [values, setValues] = useState(initial);

    const set = (key, value) => setValues((current) => ({ ...current, [key]: value }));

    return {
        values,
        set,
        apply: () => router.get(route(routeName), clean(values), { preserveState: true, preserveScroll: true }),
        // Sans paramètre, le serveur réapplique la période par défaut ; l'état local est réinitialisé.
        reset: () => router.get(route(routeName), {}, { preserveScroll: true }),
    };
}

/** Retire les filtres vides pour garder une URL propre. */
export function clean(params) {
    return Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v !== null && v !== undefined));
}
