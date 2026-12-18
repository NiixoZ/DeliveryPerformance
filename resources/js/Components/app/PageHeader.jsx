import Title from '@/Components/ui/text/Title';
import Paragraph from '@/Components/ui/text/Paragraph';

/** En-tête de page: titre, description optionnelle et actions à droite. */
export default function PageHeader({ title, description, actions }) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
                <Title level={2}>{title}</Title>
                {description && <Paragraph className="mt-1 text-ink-soft">{description}</Paragraph>}
            </div>
            {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>
    );
}
