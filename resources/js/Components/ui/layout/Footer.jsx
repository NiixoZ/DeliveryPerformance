import Logo from '@/Components/ui/branding/Logo';

/**
 * Dark site footer: logo + description + socials, link columns, and a
 * bottom bar with copyright + legal links. `columns`: [{ title, links }].
 */
export default function Footer({ label = 'App', description, socials = [], columns = [], copyright, legalLinks = [] }) {
    return (
        <footer className="relative overflow-hidden rounded-[24px] bg-ink text-bg px-[34px] pt-10 pb-[26px]">
            <div className="absolute -right-[50px] -bottom-[50px] w-[220px] h-[220px] rounded-full bg-[radial-gradient(circle_at_35%_35%,var(--accent-soft),var(--accent)_70%)] opacity-85" />

            <div className="relative grid gap-[30px]" style={{ gridTemplateColumns: `1.6fr repeat(${columns.length}, 1fr)` }}>
                <div>
                    <Logo label={label} />
                    {description && <p className="mt-3.5 mb-4.5 text-[13.5px] leading-relaxed opacity-75 max-w-[230px]">{description}</p>}
                    <div className="flex gap-2.5">
                        {socials.map((s) => (
                            <span
                                key={s.label}
                                data-cursor
                                className="w-9 h-9 rounded-[12px] bg-[color-mix(in_srgb,var(--bg)_14%,transparent)] flex items-center justify-center cursor-pointer font-mono text-[13px] transition-colors duration-200 hover:bg-accent hover:text-accent-ink"
                            >
                                {s.label}
                            </span>
                        ))}
                    </div>
                </div>

                {columns.map((col) => (
                    <div key={col.title}>
                        <div className="font-mono text-[10.5px] tracking-wide uppercase opacity-60 mb-3.5">{col.title}</div>
                        <div className="flex flex-col gap-2.5">
                            {col.links.map((link) => (
                                <span key={link} data-cursor className="text-[13.5px] opacity-80 cursor-pointer transition-opacity duration-200 hover:opacity-100 hover:text-accent-soft">
                                    {link}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="relative flex flex-wrap justify-between items-center gap-3 mt-8 pt-5 border-t border-[color-mix(in_srgb,var(--bg)_20%,transparent)] text-xs opacity-70">
                <span className="font-mono">{copyright}</span>
                <div className="flex gap-4.5">
                    {legalLinks.map((link) => (
                        <span key={link} data-cursor className="cursor-pointer hover:opacity-100">
                            {link}
                        </span>
                    ))}
                </div>
            </div>
        </footer>
    );
}
