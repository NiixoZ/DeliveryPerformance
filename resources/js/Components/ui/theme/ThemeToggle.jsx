import Button from '@/Components/ui/buttons/Button';
import { useTheme } from '@/Components/ui/theme/ThemeProvider';

/** Pill button that flips the light/dark theme, styled like the Solaris DS header toggle. */
export default function ThemeToggle({ className }) {
    const { isDark, toggleTheme } = useTheme();

    return (
        <Button
            variant="outline"
            size="sm"
            textWeight="semibold"
            onClick={toggleTheme}
            className={className}
        >
            <span aria-hidden="true">{isDark ? '☾' : '☀'}</span>
            <span className="font-mono">{isDark ? 'Sombre' : 'Clair'}</span>
        </Button>
    );
}
