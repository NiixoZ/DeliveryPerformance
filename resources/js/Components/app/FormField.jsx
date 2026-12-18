import InputError from '@/Components/ui/inputs/InputError';
import InputLabel from '@/Components/ui/inputs/InputLabel';
import Text from '@/Components/ui/text/Text';
import cn from '@/Components/ui/utils/cn';
import { DURATION, transition } from '@/config/motion';
import { AnimatePresence, motion } from 'motion/react';

/** Champ de formulaire: libellé + contrôle + aide + message d'erreur (qui apparaît en douceur). */
export default function FormField({ id, label, help, error, className, children }) {
    return (
        <div className={cn('flex flex-col gap-2', className)}>
            {label && <InputLabel htmlFor={id} value={label} />}
            {children}
            {help && !error && (
                <Text as="p" size="xs" color="muted">
                    {help}
                </Text>
            )}
            <AnimatePresence initial={false}>
                {error && (
                    <motion.div
                        key={error}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={transition(DURATION.fast)}
                    >
                        <InputError message={error} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
