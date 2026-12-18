/**
 * Légende d'un graphique. 'items': [{ type: 'line' | 'dot' | 'bar' | 'reference', color, label }].
 * La clé reprend la forme de la marque ; le texte reste dans les couleurs de texte.
 */
export default function ChartLegend({ items }) {
    return (
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
            {items.map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-xs text-ink-soft">
                    <LegendKey {...item} />
                    {item.label}
                </li>
            ))}
        </ul>
    );
}

function LegendKey({ type, color }) {
    if (type === 'dot') return <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />;
    if (type === 'bar') return <span className="h-2.5 w-2.5 rounded-[2px]" style={{ background: color }} />;
    if (type === 'reference') return <span className="w-4 border-t-[1.5px] border-dashed border-muted" />;
    return <span className="h-[2px] w-4 rounded-full" style={{ background: color }} />;
}
