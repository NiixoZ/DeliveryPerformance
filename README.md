# Base Laravel Project — Starter Solaris

Un point de départ Laravel prêt à l'emploi, livré avec **Solaris** : un design system React complet, chaleureux et *theme-aware* (clair/sombre). Authentification, layouts et une bibliothèque de ~55 composants UI réutilisables sont déjà en place — il ne reste plus qu'à construire vos écrans.

## Stack

- **Laravel 13** (PHP 8.3) — routing, ORM Eloquent, migrations
- **Inertia 2** + **React 18** — SPA sans API à maintenir, routing côté serveur
- **Tailwind CSS 3** + tokens CSS — thèmes clair/sombre pilotés par des variables `--*`
- **Ziggy** — les routes nommées Laravel disponibles côté JS (`route('login')`)
- **Vite** — build et HMR
- **MySQL** par défaut (configurable via `.env`)

## Démarrage rapide

```bash
# 1. Dépendances
composer install
npm install

# 2. Environnement
cp .env.example .env
php artisan key:generate

# 3. Base de données (configurez d'abord DB_* dans .env)
php artisan migrate

# 4. Lancer en développement
npm run dev          # Vite + HMR
php artisan serve    # ou utilisez Laravel Herd
```

L'application est alors accessible et la page d'accueil (`/`) affiche directement le **design system Solaris**.

## Le design system Solaris

Tout le catalogue de composants est visible et documenté sur la page d'accueil (`resources/js/Pages/DesignSystem.jsx`). Chaque composant est paramétrable et vit dans son propre fichier sous `resources/js/Components/ui/`, regroupé par catégorie :

| Catégorie | Exemples |
|-----------|----------|
| `text/` | `Title`, `Paragraph`, `Text`, `Eyebrow`, `MonoText` |
| `buttons/` | `Button`, `IconButton` |
| `inputs/` | `InputText`, `Select`, `Combobox`, `Checkbox`, `Radio`, `Switch`, `RangeSlider` |
| `cards/` | `Card`, `AccentCard` |
| `navigation/` | `NavBar`, `Tabs`, `Breadcrumb`, `Pagination`, `DropdownMenu`, `ListRow` |
| `feedback/` | `Alert`, `Toast` + `ToastProvider` |
| `overlay/` | `Modal`, `ConfirmModal`, `Tooltip`, `PopoverPanel` |
| `data/` | `Table` (tri, pagination client) |
| `disclosure/` | `Accordion` |
| `carousel/` | `Carousel`, `Gallery` |
| `layout/` | `Footer`, `Marquee` |
| `effects/` | `CustomCursor` |
| `theme/` | `ThemeProvider`, `ThemeToggle` |

### Principes

- **Tokens de couleur** — définis dans `resources/css/app.css` (`--bg`, `--ink`, `--accent`, `--success`…) et exposés à Tailwind (`bg-bg`, `text-ink`, `border-accent`…). Ne codez pas de couleurs en dur : utilisez les tokens pour rester compatible clair/sombre.
- **Rayons** — l'échelle est `8 · 16 · 999px`, appliquée en valeurs explicites (`rounded-[8px]`, `rounded-[16px]`, `rounded-full`) pour ne pas dépendre de l'échelle par défaut de Tailwind.
- **Typographie** — `font-display` (Unbounded) pour les titres, `font-sans` (Hanken Grotesk) pour le corps, `font-mono` (Spline Sans Mono) pour les libellés techniques.
- **Thème** — `ThemeProvider` gère le mode clair/sombre ; `prefers-color-scheme` s'applique tant que l'utilisateur n'a pas choisi explicitement.

### Curseur personnalisé

`<CustomCursor>` est monté globalement (`resources/js/app.jsx`) : une bille accent + un anneau qui suit le pointeur, qui change de forme au survol des éléments cliquables et des champs de saisie, et passe en blanc au-dessus des zones de couleur proche de l'accent. Une page peut le désactiver avec un statique :

```jsx
function MaPage() { /* ... */ }
MaPage.customCursor = false;
```

## Structure

```
resources/
  css/app.css                 Tokens de couleur + thèmes clair/sombre
  js/
    app.jsx                   Bootstrap Inertia + montage global (thème, curseur)
    Layouts/                  GuestLayout, AuthenticatedLayout
    Pages/                    Écrans Inertia (DesignSystem, Auth/*, Profile/*)
    Components/ui/            Le design system Solaris
routes/web.php                Routes (/ → design system, auth, dashboard, profil)
tailwind.config.js            Tokens exposés à Tailwind, polices, animations
```

## Authentification

L'authentification (Laravel Breeze, stack React) est incluse et restylée aux couleurs Solaris : connexion, inscription, mot de passe oublié, réinitialisation, vérification d'email et confirmation de mot de passe (`resources/js/Pages/Auth/`).

## Scripts utiles

```bash
npm run dev            # Vite en mode développement (HMR)
npm run build          # Build de production
php artisan migrate    # Migrations
php artisan test       # Tests (Pest/PHPUnit)
```

## Licence

Publié sous licence [MIT](https://opensource.org/licenses/MIT). Construit sur le framework [Laravel](https://laravel.com), également sous licence MIT.
