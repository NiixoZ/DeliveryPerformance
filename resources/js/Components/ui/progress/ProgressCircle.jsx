/** Ring progress indicator built from a conic-gradient, with the percentage centered inside. */
export default function ProgressCircle({ value = 0, max = 100, size = 120, label = 'complété', className }) {
    const pct = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div
            className={className}
            style={{
                width: size,
                height: size,
                borderRadius: '999px',
                background: `conic-gradient(var(--accent) ${pct}%, var(--surface2) 0)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <div
                className="rounded-full bg-card flex flex-col items-center justify-center"
                style={{ width: size * 0.73, height: size * 0.73 }}
            >
                <span className="font-display font-bold text-2xl text-ink">{Math.round(pct)}%</span>
                {label && <span className="font-mono text-[10px] text-muted">{label}</span>}
            </div>
        </div>
    );
}
