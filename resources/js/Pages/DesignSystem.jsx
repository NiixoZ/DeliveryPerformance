import { useState } from 'react';
import { Head } from '@inertiajs/react';

import { useTheme } from '@/Components/ui/theme/ThemeProvider';
import ThemeToggle from '@/Components/ui/theme/ThemeToggle';
import { ToastProvider, useToast } from '@/Components/ui/feedback/ToastProvider';
import Logo from '@/Components/ui/branding/Logo';

import Text from '@/Components/ui/text/Text';
import Title from '@/Components/ui/text/Title';
import Paragraph from '@/Components/ui/text/Paragraph';
import Eyebrow from '@/Components/ui/text/Eyebrow';
import MonoText from '@/Components/ui/text/MonoText';

import Button from '@/Components/ui/buttons/Button';
import IconButton from '@/Components/ui/buttons/IconButton';

import Badge from '@/Components/ui/badges/Badge';
import Tag from '@/Components/ui/badges/Tag';
import CountBadge from '@/Components/ui/badges/CountBadge';

import Avatar from '@/Components/ui/avatar/Avatar';
import AvatarGroup from '@/Components/ui/avatar/AvatarGroup';

import Card from '@/Components/ui/cards/Card';
import AccentCard from '@/Components/ui/cards/AccentCard';
import GradientCard from '@/Components/ui/cards/GradientCard';

import InputLabel from '@/Components/ui/inputs/InputLabel';
import InputError from '@/Components/ui/inputs/InputError';
import InputText from '@/Components/ui/inputs/InputText';
import InputEmail from '@/Components/ui/inputs/InputEmail';
import InputNumber from '@/Components/ui/inputs/InputNumber';
import InputSearch from '@/Components/ui/inputs/InputSearch';
import Textarea from '@/Components/ui/inputs/Textarea';
import Select from '@/Components/ui/inputs/Select';
import Combobox from '@/Components/ui/inputs/Combobox';
import Switch from '@/Components/ui/inputs/Switch';
import CheckboxGroup from '@/Components/ui/inputs/CheckboxGroup';
import RadioGroup from '@/Components/ui/inputs/RadioGroup';
import RangeSlider from '@/Components/ui/inputs/RangeSlider';
import DualRangeSlider from '@/Components/ui/inputs/DualRangeSlider';

import Breadcrumb from '@/Components/ui/navigation/Breadcrumb';
import DropdownMenu from '@/Components/ui/navigation/DropdownMenu';
import ListRow from '@/Components/ui/navigation/ListRow';
import NavBar from '@/Components/ui/navigation/NavBar';
import Tabs from '@/Components/ui/navigation/Tabs';
import Pagination from '@/Components/ui/navigation/Pagination';

import Alert from '@/Components/ui/feedback/Alert';
import Toast from '@/Components/ui/feedback/Toast';

import Modal from '@/Components/ui/overlay/Modal';
import ConfirmModal from '@/Components/ui/overlay/ConfirmModal';
import Tooltip from '@/Components/ui/overlay/Tooltip';

import Table from '@/Components/ui/data/Table';
import Accordion from '@/Components/ui/disclosure/Accordion';
import ProgressBar from '@/Components/ui/progress/ProgressBar';
import ProgressCircle from '@/Components/ui/progress/ProgressCircle';
import Carousel from '@/Components/ui/carousel/Carousel';
import Gallery from '@/Components/ui/carousel/Gallery';
import Footer from '@/Components/ui/layout/Footer';
import Marquee from '@/Components/ui/layout/Marquee';

const COLOR_TOKENS = [
    { name: 'Background', token: '--bg' },
    { name: 'Ink', token: '--ink' },
    { name: 'Ink soft', token: '--ink-soft' },
    { name: 'Muted', token: '--muted' },
    { name: 'Surface', token: '--surface' },
    { name: 'Card', token: '--card' },
    { name: 'Accent', token: '--accent' },
    { name: 'Accent soft', token: '--accent-soft' },
];

const CATALOG = [
    { cat: 'Texte', items: [
        ['Text', 'ui/text/Text.jsx', 'Primitive de base : taille, couleur, poids, famille, balise (as).'],
        ['Title', 'ui/text/Title.jsx', 'Titre h1-h4 basé sur Text, échelle par niveau.'],
        ['Paragraph', 'ui/text/Paragraph.jsx', 'Paragraphe de corps de texte.'],
        ['Eyebrow', 'ui/text/Eyebrow.jsx', 'Label mono majuscule au-dessus des sections.'],
        ['MonoText', 'ui/text/MonoText.jsx', 'Texte mono inline (métadonnées, tokens).'],
    ]},
    { cat: 'Boutons', items: [
        ['Button', 'ui/buttons/Button.jsx', 'Bouton unique paramétrable (variant, taille, poids, as).'],
        ['IconButton', 'ui/buttons/IconButton.jsx', 'Bouton rond icône seule.'],
    ]},
    { cat: 'Badges', items: [
        ['Badge', 'ui/badges/Badge.jsx', 'Statut avec pastille (En ligne, En cours…).'],
        ['Tag', 'ui/badges/Tag.jsx', 'Pastille compétence/techno.'],
        ['CountBadge', 'ui/badges/CountBadge.jsx', 'Compteur rond (notifications).'],
    ]},
    { cat: 'Avatars', items: [
        ['Avatar', 'ui/avatar/Avatar.jsx', 'Initiales/image + statut.'],
        ['AvatarGroup', 'ui/avatar/AvatarGroup.jsx', 'Pile d’avatars avec +N.'],
    ]},
    { cat: 'Cartes', items: [
        ['Card', 'ui/cards/Card.jsx', 'Surface de base, hover soulevé optionnel.'],
        ['AccentCard', 'ui/cards/AccentCard.jsx', 'Carte pleine couleur accent.'],
        ['GradientCard', 'ui/cards/GradientCard.jsx', 'Conteneur à dégradé (presets theme-aware).'],
    ]},
    { cat: 'Champs de formulaire', items: [
        ['InputLabel', 'ui/inputs/InputLabel.jsx', 'Label de champ.'],
        ['InputError', 'ui/inputs/InputError.jsx', 'Message d’erreur.'],
        ['InputText', 'ui/inputs/InputText.jsx', 'Champ texte de base.'],
        ['InputEmail', 'ui/inputs/InputEmail.jsx', 'Champ e-mail avec icône.'],
        ['InputNumber', 'ui/inputs/InputNumber.jsx', 'Champ numérique (mono).'],
        ['InputSearch', 'ui/inputs/InputSearch.jsx', 'Champ recherche + bouton.'],
        ['Textarea', 'ui/inputs/Textarea.jsx', 'Zone de texte multi-lignes.'],
        ['Select', 'ui/inputs/Select.jsx', 'Menu déroulant personnalisé.'],
        ['Combobox', 'ui/inputs/Combobox.jsx', 'Sélecteur avec recherche/filtre.'],
        ['Switch', 'ui/inputs/Switch.jsx', 'Interrupteur on/off.'],
        ['Checkbox', 'ui/inputs/Checkbox.jsx', 'Case à cocher personnalisée.'],
        ['CheckboxGroup', 'ui/inputs/CheckboxGroup.jsx', 'Liste de cases à cocher.'],
        ['Radio / RadioGroup', 'ui/inputs/Radio.jsx', 'Boutons radio mutuellement exclusifs.'],
        ['RangeSlider', 'ui/inputs/RangeSlider.jsx', 'Curseur simple.'],
        ['DualRangeSlider', 'ui/inputs/DualRangeSlider.jsx', 'Curseur double (plage min/max).'],
    ]},
    { cat: 'Navigation', items: [
        ['NavLink / ResponsiveNavLink', 'ui/navigation/NavLink.jsx', 'Liens de nav desktop/mobile.'],
        ['Breadcrumb', 'ui/navigation/Breadcrumb.jsx', 'Fil d’ariane (simple ou chips).'],
        ['DropdownMenu', 'ui/navigation/DropdownMenu.jsx', 'Menu d’actions.'],
        ['ListRow', 'ui/navigation/ListRow.jsx', 'Ligne cliquable avec badge.'],
        ['NavBar', 'ui/navigation/NavBar.jsx', 'Barre de navigation claire/sombre.'],
        ['Tabs', 'ui/navigation/Tabs.jsx', 'Onglets avec panneau animé.'],
        ['Pagination', 'ui/navigation/Pagination.jsx', 'Navigation par pages, numérotée ou compacte.'],
    ]},
    { cat: 'Retours & overlays', items: [
        ['Alert', 'ui/feedback/Alert.jsx', 'Bannière success/info/warning/danger.'],
        ['Toast / ToastProvider', 'ui/feedback/Toast.jsx', 'Notification flottante + useToast().'],
        ['Modal', 'ui/overlay/Modal.jsx', 'Fenêtre modale de base (focus trap).'],
        ['ConfirmModal', 'ui/overlay/ConfirmModal.jsx', 'Dialogue de confirmation/danger.'],
        ['Tooltip', 'ui/overlay/Tooltip.jsx', 'Info-bulle CSS au survol.'],
        ['PopoverPanel / usePopover', 'ui/overlay/PopoverPanel.jsx', 'Primitive de menu flottant partagée.'],
    ]},
    { cat: 'Données & disclosure', items: [
        ['Table', 'ui/data/Table.jsx', 'Tableau de données + pagination intégrée.'],
        ['Accordion', 'ui/disclosure/Accordion.jsx', 'FAQ / sections dépliables.'],
    ]},
    { cat: 'Progression', items: [
        ['ProgressBar', 'ui/progress/ProgressBar.jsx', 'Barre de compétence/complétion.'],
        ['ProgressCircle', 'ui/progress/ProgressCircle.jsx', 'Cercle de progression conique.'],
    ]},
    { cat: 'Carrousel & mise en page', items: [
        ['Carousel', 'ui/carousel/Carousel.jsx', 'Slider plein écran avec dots.'],
        ['Gallery', 'ui/carousel/Gallery.jsx', 'Galerie multi-cartes défilante.'],
        ['Footer', 'ui/layout/Footer.jsx', 'Pied de page complet.'],
        ['Marquee', 'ui/layout/Marquee.jsx', 'Bandeau défilant infini.'],
        ['Logo', 'ui/branding/Logo.jsx', 'Marque + wordmark.'],
        ['CustomCursor', 'ui/effects/CustomCursor.jsx', 'Curseur personnalisé (desktop uniquement).'],
    ]},
];

function Section({ index, title, children }) {
    return (
        <section className="mb-16">
            <Eyebrow className="mb-1.5">{index}</Eyebrow>
            <Title level={2} className="mb-6">
                {title}
            </Title>
            {children}
        </section>
    );
}

function DesignSystemContent() {
    const { isDark } = useTheme();
    const { show } = useToast();

    const [sw1, setSw1] = useState(true);
    const [sw2, setSw2] = useState(false);
    const [checks, setChecks] = useState([
        { label: 'DevOps & Infra', checked: true },
        { label: 'Cybersécurité', checked: false },
        { label: 'Développement fullstack', checked: true },
    ]);
    const [radio, setRadio] = useState('cdi');
    const [selectValue, setSelectValue] = useState('immediate');
    const [comboValue, setComboValue] = useState('');
    const [search, setSearch] = useState('');
    const [searchMsg, setSearchMsg] = useState('');
    const [fieldRange, setFieldRange] = useState(60);
    const [volume, setVolume] = useState(40);
    const [priceRange, setPriceRange] = useState([25, 75]);

    const [menuFlash, setMenuFlash] = useState('');
    const [selectedRow, setSelectedRow] = useState(0);

    const [alertOpen, setAlertOpen] = useState(true);

    const [page, setPage] = useState(2);
    const [compactPage, setCompactPage] = useState(3);

    const [modalOpen, setModalOpen] = useState(false);
    const [dangerOpen, setDangerOpen] = useState(false);

    const [sliderVal, setSliderVal] = useState(65);

    return (
        <div className="max-w-[1080px] mx-auto px-[6vw] py-16 pb-[100px]">
            <Head title="Design System" />

            {/* Header */}
            <header className="flex flex-wrap justify-between items-start gap-6 mb-14">
                <div>
                    <Logo className="mb-[22px]" />
                    <Paragraph className="max-w-xl">
                        Le système complet de composants réutilisables du projet — extrait du design Solaris et implémenté en React
                        (Tailwind + tokens CSS). Chaque bloc ci-dessous est paramétrable et vit dans son propre fichier sous{' '}
                        <MonoText color="accent">resources/js/Components/ui/</MonoText>.
                    </Paragraph>
                </div>
                <ThemeToggle />
            </header>

            {/* Catalog / component index */}
            <Section index="00 — Sommaire" title="Catalogue des composants">
                <div className="grid gap-4 sm:grid-cols-2">
                    {CATALOG.map((group) => (
                        <Card key={group.cat}>
                            <Text as="div" size="xs" family="mono" color="muted" uppercase tracking="wide" className="mb-3">
                                {group.cat}
                            </Text>
                            <div className="flex flex-col gap-2.5">
                                {group.items.map(([name, path, desc]) => (
                                    <div key={name}>
                                        <div className="flex items-baseline gap-2 flex-wrap">
                                            <Text as="span" size="sm" weight="bold">
                                                {name}
                                            </Text>
                                            <MonoText size="xs">{path}</MonoText>
                                        </div>
                                        <Text as="p" size="xs" color="ink-soft">
                                            {desc}
                                        </Text>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* 01 Colors */}
            <Section index="01 — Fondations" title="Couleurs">
                <div className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(150px,1fr))]">
                    {COLOR_TOKENS.map((c) => (
                        <div key={c.token} className="border border-line rounded-[18px] overflow-hidden bg-card">
                            <div className="h-[78px] border-b border-line-soft" style={{ background: `var(${c.token})` }} />
                            <div className="px-3.5 py-3">
                                <Text as="div" size="sm" family="display" weight="semibold">
                                    {c.name}
                                </Text>
                                <MonoText size="xs" className="mt-1">
                                    {c.token}
                                </MonoText>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            {/* 02 Typography */}
            <Section index="02 — Typographie" title="Échelle & familles">
                <div className="grid gap-3.5 sm:grid-cols-3 mb-6">
                    <Card>
                        <Text as="div" family="display" weight="extrabold" size="5xl" className="leading-none">
                            Aa
                        </Text>
                        <Text as="div" family="display" weight="semibold" size="sm" className="mt-3.5">
                            Unbounded
                        </Text>
                        <Text as="p" size="sm" color="ink-soft" className="mt-1">
                            Titres & affichage.
                        </Text>
                    </Card>
                    <Card>
                        <Text as="div" family="sans" weight="bold" size="5xl" className="leading-none">
                            Aa
                        </Text>
                        <Text as="div" family="display" weight="semibold" size="sm" className="mt-3.5">
                            Hanken Grotesk
                        </Text>
                        <Text as="p" size="sm" color="ink-soft" className="mt-1">
                            Corps de texte.
                        </Text>
                    </Card>
                    <Card>
                        <Text as="div" family="mono" weight="medium" size="5xl" className="leading-none">
                            Aa
                        </Text>
                        <Text as="div" family="display" weight="semibold" size="sm" className="mt-3.5">
                            Spline Sans Mono
                        </Text>
                        <Text as="p" size="sm" color="ink-soft" className="mt-1">
                            Labels & métadonnées.
                        </Text>
                    </Card>
                </div>
                <Card className="flex flex-col gap-3">
                    <div className="flex items-baseline gap-4">
                        <MonoText size="xs" className="w-[70px] flex-none">
                            Display
                        </MonoText>
                        <Title level="display">Nicolas Gay.</Title>
                    </div>
                    <div className="flex items-baseline gap-4 border-t border-line-soft pt-3">
                        <MonoText size="xs" className="w-[70px] flex-none">
                            H2
                        </MonoText>
                        <Title level={2}>Titre de section</Title>
                    </div>
                    <div className="flex items-baseline gap-4 border-t border-line-soft pt-3">
                        <MonoText size="xs" className="w-[70px] flex-none">
                            Body
                        </MonoText>
                        <Paragraph className="max-w-lg">Un paragraphe de texte courant, pensé pour la lecture confortable.</Paragraph>
                    </div>
                </Card>
            </Section>

            {/* 03 Buttons / tags / cards */}
            <Section index="03 — Composants" title="Boutons, tags & cartes">
                <div className="grid gap-4 sm:grid-cols-2">
                    <Card>
                        <MonoText size="xs" className="mb-4 block">
                            Boutons
                        </MonoText>
                        <div className="flex flex-wrap gap-2.5 items-center">
                            <Button variant="primary">Primaire →</Button>
                            <Button variant="secondary">Secondaire</Button>
                            <Button variant="danger">Danger</Button>
                            <IconButton label="Ajouter">＋</IconButton>
                        </div>
                    </Card>
                    <Card>
                        <MonoText size="xs" className="mb-4 block">
                            Tags
                        </MonoText>
                        <div className="flex flex-wrap gap-2">
                            <Tag>React</Tag>
                            <Tag variant="solid">Docker</Tag>
                            <Tag variant="mono" size="sm">
                                Terraform
                            </Tag>
                            <Tag variant="outline">Python</Tag>
                        </div>
                    </Card>
                    <Card hoverLift>
                        <div className="flex items-center justify-between mb-4">
                            <Text as="span" family="display" weight="bold" size="3xl" color="accent">
                                01
                            </Text>
                            <Tag variant="outline" size="sm">
                                Carte projet
                            </Tag>
                        </div>
                        <Title level={3} className="mb-1.5">
                            Titre du projet
                        </Title>
                        <Paragraph size="sm">Carte avec hover soulevé + ombre chaude.</Paragraph>
                    </Card>
                    <AccentCard>
                        <MonoText size="xs" color="accent-ink" className="opacity-85 mb-3.5 block">
                            Carte accent
                        </MonoText>
                        <Title level={3} color="accent-ink" className="mb-1.5">
                            Point fort mis en avant
                        </Title>
                        <Text as="p" size="sm" color="accent-ink" className="opacity-90">
                            Pour souligner un diplôme, une compétence ou un CTA.
                        </Text>
                    </AccentCard>
                </div>

                <div className="mt-8">
                    <Text as="div" size="xs" family="mono" color="muted" uppercase tracking="wide" className="mb-3">
                        Conteneurs dégradés — GradientCard
                    </Text>
                    <div className="grid gap-3.5 grid-cols-[repeat(auto-fit,minmax(210px,1fr))]">
                        {['sunset', 'ember', 'sand', 'ocean', 'grove', 'dusk'].map((g) => (
                            <GradientCard key={g} gradient={g}>
                                <MonoText size="xs" color="current" className="opacity-80 mb-2 block">
                                    {g}
                                </MonoText>
                                <Title level={4} color="current" className="mb-1">
                                    Dégradé {g}
                                </Title>
                                <Text as="p" size="sm" color="current" className="opacity-90">
                                    Pleine surface, tokens theme-aware.
                                </Text>
                            </GradientCard>
                        ))}
                    </div>

                    <Text as="div" size="xs" family="mono" color="muted" uppercase tracking="wide" className="mt-6 mb-3">
                        Carte de base — dégradé léger (Card gradient)
                    </Text>
                    <div className="grid gap-3.5 grid-cols-[repeat(auto-fit,minmax(210px,1fr))]">
                        {['warm', 'accent', 'cool', 'sand'].map((g) => (
                            <Card key={g} gradient={g}>
                                <MonoText size="xs" className="mb-2 block">
                                    gradient="{g}"
                                </MonoText>
                                <Title level={4} className="mb-1">
                                    Fond subtil
                                </Title>
                                <Paragraph size="sm">Même carte, wash discret sur la surface.</Paragraph>
                            </Card>
                        ))}
                    </div>
                </div>
            </Section>

            {/* 04 Forms */}
            <Section index="04 — Formulaires" title="Saisie & interactions">
                <div className="grid gap-4 lg:grid-cols-2">
                    <Card padding="lg" className="flex flex-col gap-4">
                        <MonoText size="xs">Champs de texte</MonoText>
                        <label className="flex flex-col gap-1.5">
                            <InputLabel value="Nom complet" />
                            <InputText placeholder="Nicolas Gay" />
                        </label>
                        <label className="flex flex-col gap-1.5">
                            <InputLabel value="Adresse e-mail" />
                            <InputEmail placeholder="contact@nicolasgay.dev" />
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            <label className="flex flex-col gap-1.5">
                                <InputLabel value="Années d'xp" />
                                <InputNumber defaultValue={3} min={0} />
                            </label>
                            <label className="flex flex-col gap-1.5">
                                <InputLabel value="Erreur" />
                                <InputText defaultValue="valeur invalide" error />
                                <InputError message="Ce champ est invalide." />
                            </label>
                        </div>
                        <label className="flex flex-col gap-1.5">
                            <InputLabel value="Message" />
                            <Textarea placeholder="Parlez-moi de votre projet…" />
                        </label>
                        <label className="flex flex-col gap-1.5">
                            <InputLabel value="Disponibilité" />
                            <Select
                                value={selectValue}
                                onChange={setSelectValue}
                                options={[
                                    { label: 'Immédiate', value: 'immediate' },
                                    { label: 'Sous 1 mois', value: '1m' },
                                    { label: 'Sous 3 mois', value: '3m' },
                                    { label: 'À discuter', value: 'discuss' },
                                ]}
                            />
                        </label>
                        <label className="flex flex-col gap-1.5">
                            <InputLabel value="Technologie · recherche" />
                            <Combobox
                                value={comboValue}
                                onChange={setComboValue}
                                options={['React', 'Node.js', 'Docker', 'Terraform', 'Ansible', 'Python', 'Symfony', 'Laravel', 'MySQL']}
                            />
                        </label>
                        <label className="flex flex-col gap-1.5">
                            <InputLabel value="Recherche · champ + bouton" />
                            <InputSearch
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onSearch={() => setSearchMsg(search.trim() ? `Recherche : « ${search.trim()} »` : 'Saisissez un mot-clé')}
                            />
                            {searchMsg && <MonoText size="xs">{searchMsg}</MonoText>}
                        </label>
                        <RangeSlider label="Curseur" unit="" value={fieldRange} onChange={setFieldRange} />
                    </Card>

                    <div className="flex flex-col gap-4">
                        <Card padding="lg">
                            <MonoText size="xs" className="mb-4 block">
                                Switch
                            </MonoText>
                            <div className="flex flex-col gap-3.5">
                                <Switch label="Thème sombre auto" checked={sw1} onChange={setSw1} />
                                <div className="border-t border-line-soft pt-3.5">
                                    <Switch label="Recevoir les alertes" checked={sw2} onChange={setSw2} />
                                </div>
                            </div>
                        </Card>
                        <Card padding="lg">
                            <MonoText size="xs" className="mb-4 block">
                                Cases à cocher
                            </MonoText>
                            <CheckboxGroup
                                items={checks}
                                onToggle={(i) => setChecks((prev) => prev.map((c, idx) => (idx === i ? { ...c, checked: !c.checked } : c)))}
                            />
                        </Card>
                        <Card padding="lg">
                            <MonoText size="xs" className="mb-4 block">
                                Boutons radio
                            </MonoText>
                            <RadioGroup
                                name="contrat"
                                value={radio}
                                onChange={setRadio}
                                options={[
                                    { label: 'CDI', value: 'cdi' },
                                    { label: 'Freelance', value: 'freelance' },
                                    { label: 'Alternance', value: 'alternance' },
                                ]}
                            />
                        </Card>
                        <Card padding="lg">
                            <MonoText size="xs" className="mb-4 block">
                                Sliders
                            </MonoText>
                            <RangeSlider label="Volume" unit="%" value={volume} onChange={setVolume} />
                            <div className="h-px bg-line-soft my-5" />
                            <DualRangeSlider label="Plage (prix)" unit=" €" value={priceRange} onChange={setPriceRange} />
                        </Card>
                    </div>
                </div>
            </Section>

            {/* 05 Breadcrumb */}
            <Section index="05 — Navigation" title="Fil d'ariane">
                <div className="flex flex-col gap-3.5">
                    <Breadcrumb items={[{ label: 'Accueil' }, { label: 'Projets' }, { label: 'Audit Sécurité API' }]} />
                    <Breadcrumb
                        variant="chips"
                        items={[
                            { label: 'home', icon: '⌂' },
                            { label: 'devops' },
                            { label: 'deploiement-vps' },
                        ]}
                    />
                </div>
            </Section>

            {/* 06 Dropdown menu + list rows */}
            <Section index="06 — Menu déroulant" title="Menu d'actions">
                <div className="flex flex-wrap gap-4 items-start">
                    <DropdownMenu
                        trigger="Options"
                        items={[
                            { label: 'Modifier', icon: '✎', hint: '⌘E', onClick: () => setMenuFlash('Modifier') },
                            { label: 'Dupliquer', icon: '⧉', hint: '⌘D', onClick: () => setMenuFlash('Dupliquer') },
                            { label: 'Partager', icon: '↗', onClick: () => setMenuFlash('Partager') },
                            { divider: true },
                            { label: 'Supprimer', danger: true, onClick: () => setMenuFlash('Supprimer sélectionné') },
                        ]}
                    />
                    <div className="flex-1 min-w-[220px] bg-card border border-line rounded-[16px] p-2.5">
                        <MonoText size="xs" className="px-2.5 pb-2 block">
                            Lignes cliquables
                        </MonoText>
                        {[
                            { badge: 'DO', title: 'Déploiement VPS', subtitle: 'DevOps · 2025' },
                            { badge: 'SE', title: 'Audit Sécurité API', subtitle: 'Sécurité · 2025' },
                            { badge: 'FS', title: 'App Fullstack', subtitle: 'Dév · 2024' },
                        ].map((row, i) => (
                            <ListRow key={row.title} {...row} active={selectedRow === i} onClick={() => setSelectedRow(i)} />
                        ))}
                    </div>
                </div>
                {menuFlash && (
                    <MonoText size="xs" color="accent" className="mt-3 block">
                        ⏳ {menuFlash}
                    </MonoText>
                )}
            </Section>

            {/* 07 Alerts */}
            <Section index="07 — Alertes" title="Messages & retours">
                <div className="flex flex-col gap-3 mb-5">
                    <Alert variant="success" title="Succès" tag="success">
                        Le déploiement s'est terminé sans erreur.
                    </Alert>
                    <Alert variant="info" title="Information" tag="info">
                        Une nouvelle version du pipeline est disponible.
                    </Alert>
                    <Alert variant="warning" title="Avertissement" tag="warning">
                        Le certificat SSL expire dans 7 jours.
                    </Alert>
                    <Alert variant="danger" title="Erreur" tag="error">
                        Échec de la connexion à la base de données.
                    </Alert>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                    <Toast variant="success" title="Enregistré" message="Alerte pleine (toast)" />
                    {alertOpen ? (
                        <Alert variant="info" dismissible onDismiss={() => setAlertOpen(false)}>
                            Clique sur ✕ pour fermer.
                        </Alert>
                    ) : (
                        <button
                            type="button"
                            onClick={() => setAlertOpen(true)}
                            data-cursor
                            className="flex items-center justify-center gap-2 border border-dashed border-line rounded-[16px] px-4 py-4 font-mono text-xs text-muted hover:border-accent hover:text-accent"
                        >
                            ↺ Restaurer l'alerte
                        </button>
                    )}
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={() => show({ variant: 'success', icon: '✓', title: 'Toast envoyé', message: 'Déclenché via useToast()' })}
                >
                    Déclencher un toast
                </Button>
            </Section>

            {/* 08 Pagination */}
            <Section index="08 — Pagination" title="Navigation par pages">
                <div className="flex flex-col gap-4">
                    <Pagination page={page} totalPages={7} onChange={setPage} />
                    <Pagination variant="compact" page={compactPage} totalPages={7} onChange={setCompactPage} />
                </div>
            </Section>

            {/* 09 Tabs */}
            <Section index="09 — Onglets" title="Tabs">
                <Tabs
                    tabs={[
                        { label: 'Aperçu', title: 'Vue d’ensemble', body: 'Le composant Tabs organise le contenu en sections navigables.' },
                        { label: 'Détails', title: 'Détails techniques', body: 'Chaque panneau apparaît avec un fondu.' },
                        { label: 'Activité', title: 'Journal d’activité', body: 'Affiche l’historique récent : commits, déploiements…' },
                    ]}
                />
            </Section>

            {/* 10 Accordion */}
            <Section index="10 — Accordéon" title="FAQ / Accordéon">
                <Accordion
                    items={[
                        { title: 'Comment réutiliser ces composants ?', content: 'Importez-les depuis resources/js/Components/ui — chacun est autonome et paramétrable.' },
                        { title: 'Le système est-il responsive ?', content: 'Oui, tout est construit avec les utilitaires responsive de Tailwind.' },
                        { title: 'Puis-je changer la couleur d’accent ?', content: 'Modifiez --accent dans app.css : toute l’interface se met à jour.' },
                    ]}
                />
            </Section>

            {/* 11 Progress */}
            <Section index="11 — Progression" title="Barres, cercle & slider">
                <div className="grid gap-4 sm:grid-cols-3">
                    <Card className="flex flex-col gap-4">
                        <MonoText size="xs">Barres de compétence</MonoText>
                        <ProgressBar label="DevOps & Infra" value={90} />
                        <ProgressBar label="Backend" value={82} />
                        <ProgressBar label="Frontend" value={75} />
                    </Card>
                    <Card className="flex flex-col items-center justify-center gap-3.5">
                        <MonoText size="xs" className="self-start">
                            Cercle de progression
                        </MonoText>
                        <ProgressCircle value={78} />
                    </Card>
                    <Card>
                        <MonoText size="xs" className="mb-4 block">
                            Slider
                        </MonoText>
                        <RangeSlider label="Niveau d'expérience" value={sliderVal} onChange={setSliderVal} />
                    </Card>
                </div>
            </Section>

            {/* 12 Badges & avatars */}
            <Section index="12 — Badges & avatars" title="Identité & statuts">
                <div className="grid gap-4 sm:grid-cols-2">
                    <Card>
                        <MonoText size="xs" className="mb-4 block">
                            Avatars
                        </MonoText>
                        <div className="flex items-center gap-3.5">
                            <Avatar initials="NG" status="online" />
                            <Avatar initials="AB" color="neutral" />
                            <AvatarGroup
                                items={[
                                    { initials: 'C', color: 'accent-soft' },
                                    { initials: 'D', color: 'sand' },
                                    { initials: '+5', color: 'neutral' },
                                ]}
                            />
                        </div>
                    </Card>
                    <Card>
                        <MonoText size="xs" className="mb-4 block">
                            Badges de statut
                        </MonoText>
                        <div className="flex flex-wrap gap-2">
                            <Badge hue="success">En ligne</Badge>
                            <Badge hue="warning">En cours</Badge>
                            <Badge hue="neutral">Hors ligne</Badge>
                            <Badge solid dot={false}>
                                Nouveau
                            </Badge>
                            <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                                Notifications
                                <CountBadge count={3} />
                            </span>
                        </div>
                    </Card>
                </div>
            </Section>

            {/* 13 Table */}
            <Section index="13 — Tableau" title="Table de données">
                <Table
                    paginated
                    defaultRowsPerPage={4}
                    rowsPerPageOptions={[4, 8, 12]}
                    rowKey="name"
                    columns={[
                        { key: 'name', header: 'Projet' },
                        { key: 'cat', header: 'Catégorie' },
                        { key: 'year', header: 'Année' },
                        {
                            key: 'status',
                            header: 'Statut',
                            align: 'right',
                            render: (r) => <Badge hue={r.hue}>{r.status}</Badge>,
                        },
                    ]}
                    rows={[
                        { name: 'Déploiement VPS', cat: 'DevOps', year: '2025', status: 'En ligne', hue: 'success' },
                        { name: 'Audit Sécurité API', cat: 'Sécurité', year: '2025', status: 'Terminé', hue: 'info' },
                        { name: 'Plateforme C-ITS', cat: 'Systèmes', year: '2024', status: 'En cours', hue: 'warning' },
                        { name: 'App Fullstack', cat: 'Dév', year: '2024', status: 'Archivé', hue: 'neutral' },
                        { name: 'Media Server', cat: 'Perso', year: '2023', status: 'En ligne', hue: 'success' },
                        { name: 'Git Server', cat: 'Dév', year: '2023', status: 'En ligne', hue: 'success' },
                    ]}
                />
            </Section>

            {/* 14 Modal & tooltips */}
            <Section index="14 — Modale & info-bulles" title="Overlays">
                <div className="flex flex-wrap gap-3.5 items-center">
                    <Button onClick={() => setModalOpen(true)}>Ouvrir la modale</Button>
                    <Button variant="danger" onClick={() => setDangerOpen(true)}>
                        Modale danger
                    </Button>
                    <Tooltip content="Info-bulle Solaris…">
                        <Button variant="outline">Survole-moi</Button>
                    </Tooltip>
                    <Tooltip content="Besoin d'aide ?" variant="card">
                        <IconButton variant="ghost" label="Aide">
                            ?
                        </IconButton>
                    </Tooltip>
                </div>
                <ConfirmModal
                    show={modalOpen}
                    onClose={() => setModalOpen(false)}
                    onConfirm={() => setModalOpen(false)}
                    icon="⚙"
                    title="Confirmer l'action"
                    description="Cette modale utilise les tokens du design system : fond en carte, overlay flouté et animation d'apparition."
                />
                <ConfirmModal
                    show={dangerOpen}
                    onClose={() => setDangerOpen(false)}
                    onConfirm={() => setDangerOpen(false)}
                    variant="danger"
                    icon="⚠"
                    title="Supprimer le projet ?"
                    description="Cette action est irréversible. Toutes les données associées seront définitivement effacées."
                    confirmLabel="Supprimer"
                />
            </Section>

            {/* 15 NavBar */}
            <Section index="15 — NavBar" title="Barres de navigation">
                <div className="flex flex-col gap-4">
                    <NavBar
                        links={[{ label: 'Accueil' }, { label: 'Fonctions' }, { label: 'Tarifs' }, { label: 'Blog' }]}
                        activeIndex={0}
                        actions={
                            <>
                                <Text as="span" size="sm" weight="semibold" color="ink-soft" className="mr-3">
                                    Connexion
                                </Text>
                                <Button size="sm">S'inscrire</Button>
                            </>
                        }
                    />
                    <NavBar variant="dark" links={[{ label: 'Produit' }, { label: 'Tarifs' }, { label: 'Docs' }]} actions={<IconButton variant="ghost" label="Notifications">🔔</IconButton>} />
                </div>
            </Section>

            {/* 16 Carousel */}
            <Section index="16 — Carrousel" title="Slider & galerie">
                <MonoText size="xs" className="mb-3 block">
                    Version A · plein écran
                </MonoText>
                <Carousel
                    slides={[
                        { tag: 'Nouveau', title: 'Composants prêts à l’emploi', desc: 'Toute la bibliothèque en un seul import.', bg: 'var(--accent)', fg: 'var(--accent-ink)' },
                        { tag: 'Thème', title: 'Clair & sombre natifs', desc: 'Un seul jeu de tokens, deux ambiances.', bg: 'var(--ink)', fg: 'var(--bg)' },
                        { tag: 'Système', title: 'Cohérent & réutilisable', desc: 'Copiez les variables, tout hérite du style.', bg: 'var(--surface2)', fg: 'var(--ink)' },
                    ]}
                />
                <MonoText size="xs" className="my-3 block">
                    Version B · galerie multi-cartes
                </MonoText>
                <Gallery
                    title="Projets récents"
                    items={[
                        { title: 'Monitoring', cat: 'DevOps', glyph: '◤', bg: 'linear-gradient(135deg,#d9603b,#e8813f)', fg: '#fff' },
                        { title: 'Vault', cat: 'Sécurité', glyph: '⛨', bg: 'linear-gradient(135deg,#2f9e6b,#43b98a)', fg: '#fff' },
                        { title: 'API Playground', cat: 'Dév', glyph: '{ }', bg: 'linear-gradient(135deg,#3b7fd6,#5c8fd6)', fg: '#fff' },
                        { title: 'Media Server', cat: 'Perso', glyph: '▶', bg: 'linear-gradient(135deg,#a86fc9,#c99adf)', fg: '#fff' },
                        { title: 'Git Server', cat: 'Dév', glyph: '⎇', bg: 'linear-gradient(135deg,#dd9a2b,#f2b04a)', fg: '#fff' },
                    ]}
                />
            </Section>

            {/* 17 Footer */}
            <Section index="17 — Footer" title="Pied de page">
                <Footer
                    description="Système de design chaud & organique. Conçu pour le portfolio et les projets annexes."
                    socials={[{ label: 'gh' }, { label: 'in' }, { label: '✉' }]}
                    columns={[
                        { title: 'Produit', links: ['Composants', 'Tokens', 'Thèmes', 'Icônes'] },
                        { title: 'Ressources', links: ['Documentation', 'Guides', 'Changelog'] },
                        { title: 'Contact', links: ['GitHub', 'LinkedIn', 'E-mail'] },
                    ]}
                    copyright="© 2026 · Design System v1.0"
                    legalLinks={['Confidentialité', 'Conditions']}
                />
            </Section>

            {/* 18 Visual grammar */}
            <Section index="18 — Grammaire visuelle" title="Rayons, ombres & motifs">
                <div className="grid gap-3.5 grid-cols-[repeat(auto-fit,minmax(180px,1fr))] mb-4">
                    <Card className="bg-surface">
                        <div className="flex gap-2 items-end mb-3.5">
                            <div className="w-[34px] h-[34px] bg-sand rounded-[8px]" />
                            <div className="w-[34px] h-[34px] bg-sand rounded-[16px]" />
                            <div className="w-[34px] h-[34px] bg-sand rounded-full" />
                        </div>
                        <Text as="div" family="display" weight="semibold" size="sm">
                            Rayons
                        </Text>
                        <MonoText size="xs" className="mt-0.5">
                            8 · 16 · 999px
                        </MonoText>
                    </Card>
                    <Card className="bg-surface">
                        <div className="w-14 h-[38px] bg-card border border-line rounded-[12px] shadow-warm mb-3.5" />
                        <Text as="div" family="display" weight="semibold" size="sm">
                            Ombre chaude
                        </Text>
                        <MonoText size="xs" className="mt-0.5">
                            --shadow
                        </MonoText>
                    </Card>
                    <Card className="bg-surface">
                        <div className="w-11 h-11 rounded-full border-[1.5px] border-dashed border-accent mb-3.5" />
                        <Text as="div" family="display" weight="semibold" size="sm">
                            Cercle pointillé
                        </Text>
                        <MonoText size="xs" className="mt-0.5">
                            motif solaire
                        </MonoText>
                    </Card>
                </div>
                <Marquee items={['React', 'Laravel', 'Docker', 'Terraform', 'PostgreSQL', 'Inertia']} />
            </Section>

            <footer className="mt-[70px] border-t border-line pt-6 flex flex-wrap justify-between gap-3.5 items-center">
                <Logo withLabel={false} />
                <MonoText size="xs">Design system · {isDark ? 'thème sombre' : 'thème clair'}</MonoText>
            </footer>
        </div>
    );
}

export default function DesignSystemPage() {
    return (
        <ToastProvider>
            <DesignSystemContent />
        </ToastProvider>
    );
}
