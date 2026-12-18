import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@/Components/ui/theme/ThemeProvider';
import { MotionConfig } from 'motion/react';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <ThemeProvider>
                {/* reducedMotion="user": respecte le réglage 'réduire les animations' du système */}
                <MotionConfig reducedMotion="user">
                    <App {...props} />
                </MotionConfig>
            </ThemeProvider>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});
