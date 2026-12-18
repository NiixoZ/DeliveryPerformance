-- ---------------------------------------------------------------------------
-- Suivi de la performance des livreurs — script de création des tables
-- SGBD: MySQL 8 / MariaDB 10.5+
-- (Équivalent aux migrations Laravel de database/migrations.)
-- ---------------------------------------------------------------------------

CREATE TABLE livreurs (
    id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom          VARCHAR(255)    NOT NULL,
    date_entree  DATE            NOT NULL,
    actif        TINYINT(1)      NOT NULL DEFAULT 1,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE tournees (
    id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    livreur_id        BIGINT UNSIGNED NOT NULL,
    date_tournee      DATE            NOT NULL,
    colis_prevus      INT UNSIGNED    NOT NULL,
    colis_livres      INT UNSIGNED    NOT NULL,
    dnr               INT UNSIGNED    NOT NULL DEFAULT 0,
    photos_conformes  INT UNSIGNED    NOT NULL,
    PRIMARY KEY (id),
    -- Une ligne = une journée de travail d'un livreur
    UNIQUE KEY tournees_livreur_id_date_tournee_unique (livreur_id, date_tournee),
    KEY tournees_date_tournee_index (date_tournee),
    CONSTRAINT tournees_livreur_id_foreign
        FOREIGN KEY (livreur_id) REFERENCES livreurs (id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
