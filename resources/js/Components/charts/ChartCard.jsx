import Card from '@/Components/ui/cards/Card';
import Table from '@/Components/ui/data/Table';
import Text from '@/Components/ui/text/Text';
import cn from '@/Components/ui/utils/cn';
import { DURATION, OFFSET_Y, transition } from '@/config/motion';
import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';

const VIEWS = [
    { value: 'chart', label: 'Graphique' },
    { value: 'table', label: 'Tableau' },
];

/**
 * Carte contenant un graphique et sa vue tableau équivalente (accessibilité:
 * aucune valeur n'est accessible uniquement par l'infobulle).
 * 'table': { columns, rows, rowKey } au format du composant Table.
 */
export default function ChartCard({ title, subtitle, legend, table, empty = false, emptyMessage = 'Aucune donnée sur cette période.', children }) {
    const [view, setView] = useState('chart');
    // Identifiant unique: la pastille du sélecteur glisse sans se mélanger aux autres cartes.
    const pillId = useId();

    return (
        <Card className="flex min-w-0 flex-1 flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <Text as="h3" weight="semibold">
                        {title}
                    </Text>
                    {subtitle && (
                        <Text as="p" size="xs" color="muted">
                            {subtitle}
                        </Text>
                    )}
                </div>
                {table && !empty && (
                    <div className="flex rounded-full border border-line p-0.5" role="group" aria-label="Affichage">
                        {VIEWS.map((v) => (
                            <button
                                key={v.value}
                                type="button"
                                aria-pressed={view === v.value}
                                onClick={() => setView(v.value)}
                                className={cn(
                                    'relative rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-150',
                                    view === v.value ? 'text-ink' : 'text-muted hover:text-ink',
                                )}
                            >
                                {view === v.value && (
                                    <motion.span layoutId={pillId} className="absolute inset-0 rounded-full bg-surface2" transition={transition(DURATION.fast)} />
                                )}
                                <span className="relative">{v.label}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {empty ? (
                <Text size="sm" color="muted" className="py-10 text-center">
                    {emptyMessage}
                </Text>
            ) : (
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={view}
                        className="flex min-w-0 flex-col gap-4"
                        initial={{ opacity: 0, y: OFFSET_Y / 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -OFFSET_Y / 2 }}
                        transition={transition(DURATION.fast)}
                    >
                        {view === 'table' ? (
                            <div className="max-h-[280px] overflow-auto">
                                <Table {...table} />
                            </div>
                        ) : (
                            <>
                                {legend}
                                {children}
                            </>
                        )}
                    </motion.div>
                </AnimatePresence>
            )}
        </Card>
    );
}
