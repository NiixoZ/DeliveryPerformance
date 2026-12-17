import useControllableState from '@/Components/ui/utils/useControllableState';
import cn from '@/Components/ui/utils/cn';

/**
 * Pill tab list + fading panel. `tabs`: [{ label, title, body }] (or pass
 * `render(activeTab)` to render custom panel content). Works controlled
 * (`value`/`onChange`, 0-based index) or uncontrolled (`defaultValue`).
 */
export default function Tabs({ tabs = [], value, defaultValue = 0, onChange, render, className }) {
    const [active, setActive] = useControllableState({ value, defaultValue, onChange });
    const activeTab = tabs[active] ?? tabs[0];

    return (
        <div className={cn('bg-card border border-line rounded-[16px] p-2', className)}>
            <div className="flex gap-1 bg-bg rounded-[12px] p-1.5">
                {tabs.map((tab, i) => (
                    <button
                        key={tab.label}
                        type="button"
                        onClick={() => setActive(i)}
                        data-cursor
                        className={cn(
                            'flex-1 text-[13.5px] font-semibold px-3.5 py-2.5 rounded-[8px] border-none cursor-pointer transition-colors duration-200',
                            i === active ? 'bg-accent text-accent-ink shadow-[0_6px_16px_-6px_var(--accent)]' : 'bg-transparent text-muted',
                        )}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div key={active} className="px-4 pt-[22px] pb-4 animate-so-fade">
                {render ? (
                    render(activeTab, active)
                ) : (
                    <>
                        <h3 className="font-display font-semibold text-[17px] text-ink mb-2">{activeTab.title}</h3>
                        <p className="text-sm leading-relaxed text-ink-soft max-w-xl">{activeTab.body}</p>
                    </>
                )}
            </div>
        </div>
    );
}
