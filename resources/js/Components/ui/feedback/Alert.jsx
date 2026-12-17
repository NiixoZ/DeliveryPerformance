import { useState } from 'react';
import { HiCheck, HiExclamationTriangle, HiInformationCircle, HiXMark } from 'react-icons/hi2';
import cn from '@/Components/ui/utils/cn';

const HUES = {
    success: { var: 'var(--success)', Icon: HiCheck },
    info: { var: 'var(--info)', Icon: HiInformationCircle },
    warning: { var: 'var(--warning)', Icon: HiExclamationTriangle },
    danger: { var: 'var(--danger)', Icon: HiXMark },
};

/**
 * Inline message banner. `variant`: success | info | warning | danger.
 * `dismissible` shows a close button and hides the alert once clicked
 * (uncontrolled — pass `onDismiss` to also react to it from the parent).
 */
export default function Alert({ variant = 'info', title, tag, onDismiss, dismissible = false, children, className }) {
    const [dismissed, setDismissed] = useState(false);
    const hue = HUES[variant] ?? HUES.info;

    if (dismissed) return null;

    return (
        <div
            className={cn('flex items-start gap-3.5 rounded-[16px] border-l-4 px-[18px] py-4', className)}
            style={{
                background: `color-mix(in srgb, ${hue.var} 12%, var(--bg))`,
                borderColor: `color-mix(in srgb, ${hue.var} 34%, transparent)`,
                borderLeftColor: hue.var,
            }}
        >
            <span
                className="w-[30px] h-[30px] flex-none rounded-full text-white flex items-center justify-center text-[16px]"
                style={{ background: hue.var }}
            >
                <hue.Icon />
            </span>
            <div className="flex-1 min-w-0">
                {title && (
                    <div className="font-display font-semibold text-sm mb-0.5" style={{ color: hue.var }}>
                        {title}
                    </div>
                )}
                <div className="text-[13.5px] leading-relaxed text-ink-soft">{children}</div>
            </div>
            {tag && (
                <span
                    className="font-mono text-[10px] uppercase tracking-wide border px-2.5 py-1 rounded-full flex-none"
                    style={{ color: hue.var, background: `color-mix(in srgb, ${hue.var} 12%, var(--bg))`, borderColor: `color-mix(in srgb, ${hue.var} 34%, transparent)` }}
                >
                    {tag}
                </span>
            )}
            {dismissible && (
                <button
                    type="button"
                    onClick={() => {
                        setDismissed(true);
                        onDismiss?.();
                    }}
                    data-cursor
                    style={{ color: hue.var }}
                    className="text-[17px] px-1 flex-none opacity-70 hover:opacity-100 transition-opacity duration-150"
                >
                    <HiXMark />
                </button>
            )}
        </div>
    );
}
