import cn from '@/Components/ui/utils/cn';

/**
 * Preset gradients, all built from the Solaris CSS tokens so they stay
 * theme-aware (they shift with light/dark like the rest of the system).
 * 'text'/'deco' carry a readable foreground + decorative-ring color for each.
 */
const GRADIENTS = {
    sunset: { bg: 'linear-gradient(135deg, var(--accent-soft), var(--accent))', text: 'var(--accent-ink)', deco: 'var(--accent-ink)' },
    ember: { bg: 'linear-gradient(135deg, var(--accent), var(--danger))', text: '#fff', deco: '#fff' },
    sand: { bg: 'linear-gradient(135deg, var(--sand), var(--accent-soft))', text: 'var(--accent-ink)', deco: 'var(--accent-ink)' },
    ocean: { bg: 'linear-gradient(135deg, var(--info), var(--accent))', text: '#fff', deco: '#fff' },
    grove: { bg: 'linear-gradient(135deg, var(--success), var(--info))', text: '#fff', deco: '#fff' },
    dusk: { bg: 'radial-gradient(circle at 30% 25%, var(--accent-soft), var(--accent) 70%)', text: 'var(--accent-ink)', deco: 'var(--accent-ink)' },
};

/**
 * Gradient-filled container in the Solaris style (a sibling of 'AccentCard'
 * with a moving color wash). 'gradient' is a preset key (sunset, ember, sand,
 * ocean, grove, dusk) or any custom CSS gradient string. 'deco' toggles the
 * decorative dashed ring in the corner.
 */
export default function GradientCard({ as: Tag = 'div', gradient = 'sunset', deco = true, className, style, children, ...rest }) {
    const preset = GRADIENTS[gradient];
    const background = preset ? preset.bg : gradient;
    const color = preset ? preset.text : undefined;
    const decoColor = preset ? preset.deco : 'rgba(255,255,255,.5)';

    return (
        <Tag className={cn('relative overflow-hidden rounded-[16px] p-6', className)} style={{ background, color, ...style }} {...rest}>
            {deco && (
                <div
                    className="absolute -right-6 -top-6 w-[90px] h-[90px] rounded-full border-2 border-dashed"
                    style={{ borderColor: `color-mix(in srgb, ${decoColor} 45%, transparent)` }}
                />
            )}
            <div className="relative">{children}</div>
        </Tag>
    );
}

export { GRADIENTS };
