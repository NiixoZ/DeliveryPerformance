import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['selector', '[data-theme="dark"]'],

    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Hanken Grotesk', 'system-ui', 'sans-serif'],
                display: ['Unbounded', 'system-ui', 'sans-serif'],
                mono: ['Spline Sans Mono', 'ui-monospace', 'monospace'],
            },
            colors: {
                bg: 'var(--bg)',
                ink: 'var(--ink)',
                'ink-soft': 'var(--ink-soft)',
                muted: 'var(--muted)',
                surface: 'var(--surface)',
                surface2: 'var(--surface2)',
                card: 'var(--card)',
                accent: {
                    DEFAULT: 'var(--accent)',
                    soft: 'var(--accent-soft)',
                    ink: 'var(--accent-ink)',
                },
                sand: 'var(--sand)',
                line: 'var(--line)',
                'line-soft': 'var(--line-soft)',
                success: 'var(--success)',
                warning: 'var(--warning)',
                info: 'var(--info)',
                danger: 'var(--danger)',
            },
            boxShadow: {
                warm: 'var(--shadow)',
            },
            keyframes: {
                'so-fade': { from: { opacity: 0 }, to: { opacity: 1 } },
                'so-pop': {
                    from: { opacity: 0, transform: 'translateY(12px) scale(.97)' },
                    to: { opacity: 1, transform: 'none' },
                },
                'so-spin': { to: { transform: 'rotate(360deg)' } },
                'so-marquee': { to: { transform: 'translateX(-50%)' } },
            },
            animation: {
                'so-fade': 'so-fade .2s ease',
                'so-pop': 'so-pop .25s ease',
                'so-spin': 'so-spin 30s linear infinite',
                'so-marquee': 'so-marquee 22s linear infinite',
            },
        },
    },

    plugins: [forms({ strategy: 'class' })],
};
