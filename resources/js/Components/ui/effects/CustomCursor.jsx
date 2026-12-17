import { useEffect, useState } from 'react';

const CLOSE_DISTANCE = 90; // euclidean RGB distance below which the accent blends into the background
const CLICKABLE = 'a,button,[data-cursor]';
const TEXT_LIKE = 'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="submit"]):not([type="button"]),textarea,[contenteditable=""],[contenteditable="true"]';

function hexToRgb(hex) {
    const h = hex.trim().replace('#', '');
    const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function parseRgb(color) {
    const m = color.match(/[\d.]+/g);
    if (!m) return null;
    const [r, g, b, a = 1] = m.map(Number);
    return a > 0.05 ? [r, g, b] : null;
}

/** Walks up from `el` until it finds a non-transparent background color. */
function bgColorAt(el) {
    while (el && el !== document.documentElement) {
        const rgb = parseRgb(getComputedStyle(el).backgroundColor);
        if (rgb) return rgb;
        el = el.parentElement;
    }
    return parseRgb(getComputedStyle(document.body).backgroundColor) ?? [255, 255, 255];
}

function distance([r1, g1, b1], [r2, g2, b2]) {
    return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
}

/**
 * Replaces the OS cursor with a small dot + a trailing ring that eases
 * towards the pointer. The dot is accent-orange by default and turns white
 * whenever the color underneath it is too close to the accent to stay
 * visible. It also morphs shape to hint at interaction: an elongated pill
 * over clickable elements (`a`, `button`, `[data-cursor]`), a thin bar over
 * text fields. No-op on touch/coarse-pointer devices.
 *
 * Mounted once at the app root (see `app.jsx`) so it persists across page
 * navigations. A page can opt out entirely with a static
 * `Page.customCursor = false`, which restores every native cursor on it.
 */
export default function CustomCursor() {
    const [enabled, setEnabled] = useState(() => window.__customCursorEnabled !== false);

    useEffect(() => {
        const onUpdate = () => setEnabled(window.__customCursorEnabled !== false);
        window.addEventListener('customcursor:update', onUpdate);
        return () => window.removeEventListener('customcursor:update', onUpdate);
    }, []);

    useEffect(() => {
        if (!enabled || !window.matchMedia?.('(pointer:fine)').matches) return undefined;

        document.body.classList.add('cc-active');

        const dot = document.createElement('div');
        dot.style.cssText =
            'position:fixed;top:0;left:0;width:7px;height:7px;border-radius:999px;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:width .2s ease,height .2s ease,border-radius .2s ease,background .15s ease';
        const ring = document.createElement('div');
        ring.style.cssText =
            'position:fixed;top:0;left:0;width:32px;height:32px;border-radius:999px;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);transition:width .25s,height .25s,background .25s,opacity .25s,border-color .15s ease;opacity:.6';
        document.body.appendChild(ring);
        document.body.appendChild(dot);

        let mx = window.innerWidth / 2;
        let my = window.innerHeight / 2;
        let rx = mx;
        let ry = my;
        let hovering = false;
        let raf;

        const onMove = (e) => {
            mx = e.clientX;
            my = e.clientY;
            dot.style.left = `${mx}px`;
            dot.style.top = `${my}px`;
        };
        const loop = () => {
            rx += (mx - rx) * 0.18;
            ry += (my - ry) * 0.18;
            ring.style.left = `${rx}px`;
            ring.style.top = `${ry}px`;

            const accentHex = getComputedStyle(document.documentElement).getPropertyValue('--accent');
            const accentRgb = hexToRgb(accentHex);
            const under = bgColorAt(document.elementFromPoint(rx, ry));
            const color = distance(accentRgb, under) < CLOSE_DISTANCE ? '#fff' : accentHex.trim();

            dot.style.background = color;
            ring.style.borderColor = color;
            ring.style.borderStyle = 'solid';
            ring.style.borderWidth = '1.5px';
            if (hovering) ring.style.background = `color-mix(in srgb, ${color} 18%, transparent)`;

            raf = requestAnimationFrame(loop);
        };
        const onOver = (e) => {
            const clickable = e.target.closest?.(CLICKABLE);
            const textLike = !clickable && e.target.closest?.(TEXT_LIKE);
            hovering = Boolean(clickable);

            if (clickable) {
                ring.style.width = '50px';
                ring.style.height = '50px';
                ring.style.opacity = '1';
                dot.style.width = '26px';
                dot.style.height = '8px';
                dot.style.borderRadius = '999px';
            } else if (textLike) {
                ring.style.width = '32px';
                ring.style.height = '32px';
                ring.style.background = 'transparent';
                ring.style.opacity = '0';
                dot.style.width = '2px';
                dot.style.height = '20px';
                dot.style.borderRadius = '2px';
            } else {
                ring.style.width = '32px';
                ring.style.height = '32px';
                ring.style.background = 'transparent';
                ring.style.opacity = '.6';
                dot.style.width = '7px';
                dot.style.height = '7px';
                dot.style.borderRadius = '999px';
            }
        };

        window.addEventListener('mousemove', onMove, { passive: true });
        document.addEventListener('mouseover', onOver, { passive: true });
        loop();

        return () => {
            window.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseover', onOver);
            cancelAnimationFrame(raf);
            dot.remove();
            ring.remove();
            document.body.classList.remove('cc-active');
        };
    }, [enabled]);

    return null;
}
