# Suivi de la performance des livreurs

Petite application de suivi de la performance des livreurs en livraison de colis (dernier kilomètre): saisie des résultats des tournées, liste filtrable et tableau de bord par livreur, qui met en évidence les livreurs sous les objectifs.

**Stack:** Laravel 13 (PHP 8.3), Inertia 2, React 18, Tailwind CSS 3, Motion, MySQL. Détail dans "Technologies utilisées".

## Fonctionnalités

| # | Fonctionnalité | URL |
|---|----------------|-----|
| 1 | Saisir les résultats d'une tournée: livreur, date, colis prévus, colis livrés, DNR, photos conformes | '/tournees/saisie' |
| 2 | Liste des tournées, filtrée par livreur et par période | '/tournees' |
| 3 | Tableau de bord par livreur sur une période: jours travaillés, taux de livraison, DNR, taux de photos conformes | '/dashboard' |
| 4 | Mise en évidence des livreurs sous les objectifs (ligne surlignée, valeur en rouge, badge, encadré récapitulatif, filtre "uniquement sous objectifs") | '/dashboard' |
| + | Modification et suppression d'une tournée (icônes sur chaque ligne de la liste, ou depuis la page de modification), avec confirmation avant suppression | '/tournees/{id}/modifier' |
| + | Gestion des livreurs: liste, ajout, modification (nom, date d'entrée, actif / inactif), suppression | '/livreurs' |
| + | Statistiques en graphes sur la même période: indicateurs clés de l'équipe, taux de livraison et taux de photos par jour (avec la ligne d'objectif), DNR par jour, DNR par livreur (avec le seuil). Chaque graphe a une infobulle (souris ou flèches du clavier) et une vue "Tableau" | '/dashboard' |

### Règles de calcul (sur la période choisie, bornes incluses)

- **Jours travaillés** = nombre de dates de tournée distinctes.
- **Taux de livraison** = Σ colis livrés / Σ colis prévus.
- **Taux de photos conformes** = Σ photos conformes / Σ colis livrés.
- **DNR** = Σ DNR.
- **Sous les objectifs** si taux de livraison < 98 %, **ou** taux de photos < 95 %, **ou** DNR ≥ 2.

Les taux sont calculés sur les totaux de la période (taux pondéré), et non comme une moyenne des taux journaliers. Par défaut, la période va du 1er du mois en cours à aujourd'hui.

### Contrôles à la saisie et à la modification

- Livreur existant et actif. La tournée existante d'un livreur devenu inactif reste modifiable tant qu'on ne change pas de livreur.
- Date au format valide, ni dans le futur, ni antérieure à la date d'entrée du livreur.
- Une seule tournée par livreur et par jour: une ligne de 'tournees' correspond à une journée de travail (contrainte 'UNIQUE' en base).
- Colis prévus ≥ 1 ; colis livrés ≤ colis prévus ; DNR ≤ colis livrés ; photos conformes ≤ colis livrés.

### Livreurs

- La date d'entrée ne peut pas être dans le futur, ni postérieure à la première tournée du livreur.
- Un livreur qui a des tournées **ne peut pas être supprimé**, car son historique serait perdu: il faut le **désactiver**. Il disparaît alors de la saisie, mais reste visible dans la liste des tournées et dans le tableau de bord. Seul un livreur sans tournée peut être supprimé.

## Technologies utilisées

Versions installées au moment de l'écriture (voir 'composer.lock' et 'package-lock.json').

### Backend

| Outil | Version | Rôle dans le projet |
|-------|---------|---------------------|
| PHP | 8.3+ | Langage serveur |
| Laravel | 13.18 | Framework: routes, contrôleurs, validation (Form Requests), Eloquent, migrations, seeders |
| Inertia.js (adaptateur Laravel) | 2.0 | Envoie les pages React depuis les contrôleurs, sans API à écrire |
| Ziggy | 2.6 | Rend les routes nommées de Laravel utilisables en JavaScript ('route('tournees.index')') |
| MySQL / MariaDB | 8 / 10.6+ | Base de données (SQLite fonctionne aussi, utilisé par les tests) |

### Frontend

| Outil | Version | Rôle dans le projet |
|-------|---------|---------------------|
| React | 18.3 | Interface (pages et composants) |
| Inertia.js (adaptateur React) | 2.3 | Navigation entre pages, formulaires ('useForm'), filtres dans l'URL |
| Tailwind CSS | 3.4 | Styles, avec les couleurs des thèmes clair et sombre en variables CSS ('resources/css/app.css') |
| @tailwindcss/forms | 0.5 | Remise à zéro du style des champs de formulaire |
| Motion | 15.0 | Animations: arrivée des pages en cascade, chiffres, tracé des graphes, lignes des tableaux |
| React Icons (Heroicons 2) | 5.7 | Icônes ('react-icons/hi2') |
| Headless UI | 2.2 | Fenêtre modale accessible du design system (confirmation de suppression) |

Les graphes sont dessinés à la main en SVG avec React: aucune bibliothèque de graphiques n'est utilisée.

Polices chargées depuis Google Fonts: Unbounded (titres), Hanken Grotesk (texte), Spline Sans Mono (chiffres et libellés techniques).

### Outillage et tests

| Outil | Version | Rôle dans le projet |
|-------|---------|---------------------|
| Vite | 8.1 | Serveur de développement et compilation des assets ('npm run dev', 'npm run build') |
| laravel-vite-plugin / @vitejs/plugin-react | 3.1 / 4.7 | Intégration de Vite avec Laravel et React |
| PHPUnit | 12.5 | Tests de fonctionnalités ('php artisan test') |
| Faker | 1.24 | Noms de livreurs et tournées aléatoires pour les données de démonstration (locale 'fr_FR') |
| Laravel Pint | 1.29 | Mise en forme du code PHP |

### Repris du projet de base

Le projet part de BaseLaravelProject, qui apporte Laravel Breeze (pages de connexion et de profil), Laravel Sanctum et le design system "Solaris" ('resources/js/Components/ui/'). L'outil de suivi n'utilise pas l'authentification: ses pages sont accessibles sans connexion.

## Installation

Prérequis: PHP 8.3+, Composer, Node 20+, MySQL 8 (ou MariaDB).

    composer install
    npm install

    cp .env.example .env
    php artisan key:generate

Créez une base 'delivery_performance' (ou un autre nom), puis renseignez les variables 'DB_*' dans '.env'. Ensuite:

    php artisan migrate --seed   # crée les tables et des données de démonstration aléatoires
    npm run build                # ou 'npm run dev' pour le HMR
    php artisan serve            # http://127.0.0.1:8000 (ou Laravel Herd)

'/' redirige vers le tableau de bord.

### Données de démonstration

'php artisan migrate:fresh --seed' régénère un jeu de données aléatoire (noms Faker 'fr_FR'):

- 'LivreurSeeder' crée 10 livreurs actifs, 2 nouvelles recrues et 2 livreurs inactifs. Les nombres sont réglables par des constantes en tête du fichier.
- 'TourneeSeeder' génère environ 60 jours de tournées (du lundi au samedi, avec des jours de repos aléatoires) et tire pour chaque livreur un profil de performance: standard, taux de livraison faible, photos non conformes ou DNR fréquents. Certains livreurs passent donc sous les objectifs.
- Les profils et la génération d'une tournée sont définis dans 'database/factories/TourneeFactory.php', et les livreurs dans 'LivreurFactory.php'.

### Script SQL

Le script de création des tables est fourni dans ['database/sql/schema.sql'](database/sql/schema.sql), écrit pour MySQL. Il est équivalent aux migrations Laravel de 'database/migrations/*_create_livreurs_table.php' et '*_create_tournees_table.php'.

### Tests

    php artisan test

Les tests utilisent SQLite en mémoire et couvrent la saisie (validations), les filtres de la liste, ainsi que le calcul des indicateurs et des alertes (y compris les cas pile au seuil).

## Configuration

Les objectifs se règlent dans le '.env', sans toucher au code ('config/performance.php'):

    OBJECTIF_TAUX_LIVRAISON_MIN=98   # en %
    OBJECTIF_TAUX_PHOTOS_MIN=95      # en %
    OBJECTIF_DNR_SEUIL=2             # alerte si DNR >= seuil
    TOURNEES_PAR_PAGE=15

Côté frontend, les libellés, les colonnes et les champs du formulaire sont décrits dans 'resources/js/config/'.

## Organisation du code

    app/
    ├── Http/Controllers/
    │   ├── TourneeController.php       # liste filtrée, saisie, modification, suppression
    │   ├── LivreurController.php       # liste, ajout, modification, suppression
    │   └── PerformanceController.php   # tableau de bord
    ├── Http/Requests/TourneeRequest.php, LivreurRequest.php   # règles de validation (création et modification)
    ├── Models/Livreur.php, Tournee.php         # tables 'livreurs' et 'tournees' (sans timestamps)
    ├── Services/PerformanceService.php         # agrégats SQL par livreur + comparaison aux objectifs
    └── Support/Period.php                      # période (date_debut / date_fin) depuis la query string

    config/performance.php                      # objectifs et pagination
    database/
    ├── migrations/                             # création des deux tables
    ├── factories/LivreurFactory.php, TourneeFactory.php   # génération aléatoire (Faker)
    ├── seeders/LivreurSeeder.php, TourneeSeeder.php       # données de démonstration
    └── sql/schema.sql                          # script SQL de création

    resources/js/
    ├── config/          # navigation, champs/colonnes des tournées, indicateurs du tableau de bord, animations (motion.js)
    ├── utils/format.js  # formatage fr-FR (nombres, %, dates)
    ├── hooks/useFilters.js   # état des filtres ↔ query string (visites Inertia)
    ├── Layouts/AppLayout.jsx
    ├── Components/
    │   ├── app/          # PageHeader, FormField, FlashMessage, DeleteButton (confirmation), RowActions
    │   ├── filters/      # FilterBar, PeriodFilter, LivreurSelect
    │   ├── tournees/     # TourneeForm (création + modification), TourneesTable
    │   ├── livreurs/     # LivreurForm, LivreursTable
    │   ├── charts/       # graphes SVG génériques: LineChart, ColumnChart, BarList, StatTile, ChartCard (graphe ↔ tableau)
    │   ├── motion/       # Stagger (apparition en cascade), AnimatedNumber (chiffres qui défilent)
    │   ├── performance/  # PerformanceKpis, PerformanceCharts, PerformanceTable, MetricValue, UnderperformersAlert
    │   └── ui/           # design system "Solaris" du projet de base (Table, Select, Card, Badge...)
    └── Pages/
        ├── Tournees/Index.jsx, Create.jsx, Edit.jsx
        ├── Livreurs/Index.jsx, Create.jsx, Edit.jsx
        └── Performance/Index.jsx

### Choix techniques

- **Graphes en SVG**: les graphes sont dessinés en SVG avec React, sans bibliothèque de graphiques. Les couleurs ('--chart-1', '--chart-alert' dans 'app.css') sont vérifiées pour le contraste et le daltonisme en thème clair comme sombre.
- **Animations Motion**: la bibliothèque 'motion' anime l'apparition des pages en cascade, les chiffres clés, le tracé des courbes, la pousse des colonnes et des barres, les lignes des tableaux et les messages. Durées, courbe et décalages se règlent dans 'resources/js/config/motion.js'. Les animations sont coupées si le système demande de réduire les animations.
- **Calculs côté serveur**: une seule requête SQL agrégée ('GROUP BY livreur') par affichage du tableau de bord. Les taux et les alertes sont calculés dans 'PerformanceService', qui reste la seule source de vérité. Le frontend ne fait qu'afficher les clés d'alerte reçues ('taux_livraison', 'taux_photos', 'dnr').
- **Filtres dans l'URL**: les filtres passent par la query string ('?livreur_id=...&date_debut=...&date_fin=...'), ce qui rend les vues partageables et compatibles avec la pagination serveur.
- **Saisie limitée aux livreurs actifs**: seuls eux apparaissent dans le formulaire. La liste et le tableau de bord affichent aussi l'historique des livreurs inactifs.
- **Schéma conforme à l'énoncé**: seules les colonnes demandées sont créées, sans ajout de 'created_at' ni 'updated_at'.
