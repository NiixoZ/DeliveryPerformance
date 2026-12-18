import Alert from '@/Components/ui/feedback/Alert';
import { DURATION, transition } from '@/config/motion';
import { usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'motion/react';

const MESSAGES = [
    { key: 'error', variant: 'danger' },
    { key: 'success', variant: 'success' },
];

/** Affiche les messages flash (succès / erreur) envoyés par le serveur, avec une entrée animée. */
export default function FlashMessage() {
    const { flash } = usePage().props;

    return (
        <AnimatePresence>
            {MESSAGES.filter((m) => flash?.[m.key]).map((m) => (
                <motion.div
                    key={`${m.key}-${flash[m.key]}`}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={transition(DURATION.base)}
                >
                    <Alert variant={m.variant} dismissible>
                        {flash[m.key]}
                    </Alert>
                </motion.div>
            ))}
        </AnimatePresence>
    );
}
