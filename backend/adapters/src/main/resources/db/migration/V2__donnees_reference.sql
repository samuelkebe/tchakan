-- =============================================================================
-- TCHAKAN : données de référence (stratégies, fonctionnalités, profils, catégories)
-- Aucun utilisateur ici : le premier super-administrateur est créé au démarrage
-- à partir de ADMIN_INITIAL_LOGIN / ADMIN_INITIAL_EMAIL / ADMIN_INITIAL_PASSWORD.
-- =============================================================================

-- ----------------------------------------------------------------- stratégies de compte
-- DEFAUT    : appliquée quand le profil n'en définit pas (8 caractères, 1 majuscule, 1 chiffre).
-- RENFORCEE : super-administrateurs (12 caractères, 1 majuscule, 1 chiffre, 1 caractère spécial).
insert into strategies_compte (libelle, reference, longueur_minimale, nb_majuscules, nb_chiffres,
                               nb_caracteres_speciaux, nb_tentatives_max, duree_verrouillage_minutes,
                               duree_validite_jours, duree_alerte_jours, expression_reguliere,
                               date_creation, date_modification)
values ('DEFAUT', 'LM8-NM1-NS0-NC1-NT5-DV0-DA0', 8, 1, 1, 0, 5, 15, 0, 0,
        '^(?=(.*[A-Z]){1})(?=(.*[#\?!@\$%\^\&\*\-]){0})(?=(.*\d){1}).{8,}$', now(), now()),
       ('RENFORCEE', 'LM12-NM1-NS1-NC1-NT5-DV90-DA15', 12, 1, 1, 1, 5, 30, 90, 15,
        '^(?=(.*[A-Z]){1})(?=(.*[#\?!@\$%\^\&\*\-]){1})(?=(.*\d){1}).{12,}$', now(), now());

-- ----------------------------------------------------------------- fonctionnalités (droits)
-- Les codes sont ceux des @PreAuthorize des contrôleurs REST.
insert into fonctionnalites (code, libelle, description, page_url, actif, date_creation, date_modification)
values ('TABLEAU_DE_BORD',     'Tableau de bord',              'Accès à l''accueil du back-office',      '/admin',              true, now(), now()),
       ('CONSULTER_PRODUITS',  'Consulter les produits',       'Catalogue, catégories et photos',        '/admin/produits',     true, now(), now()),
       ('GERER_PRODUITS',      'Gérer les produits',           'Créer et modifier produits et photos',   '/admin/produits',     true, now(), now()),
       ('SUPPRIMER_PRODUITS',  'Supprimer les produits',       'Supprimer produits, catégories, photos', '/admin/produits',     true, now(), now()),
       ('CONSULTER_STOCK',     'Consulter le stock',           'Niveaux et mouvements de stock',         '/admin/stock',        true, now(), now()),
       ('GERER_STOCK',         'Gérer le stock',               'Entrées, sorties et réglages de stock',  '/admin/stock',        true, now(), now()),
       ('CONSULTER_CLIENTS',   'Consulter les clients',        'Fiches clients',                         '/admin/clients',      true, now(), now()),
       ('GERER_CLIENTS',       'Gérer les clients',            'Créer et modifier les clients',          '/admin/clients',      true, now(), now()),
       ('SUPPRIMER_CLIENTS',   'Supprimer les clients',        'Supprimer des clients',                  '/admin/clients',      true, now(), now()),
       ('CONSULTER_COMMANDES', 'Consulter les commandes',      'Liste et détail des commandes',          '/admin/commandes',    true, now(), now()),
       ('GERER_COMMANDES',     'Gérer les commandes',          'Créer, confirmer, faire avancer',        '/admin/commandes',    true, now(), now()),
       ('ANNULER_COMMANDES',   'Annuler les commandes',        'Annuler une commande',                   '/admin/commandes',    true, now(), now()),
       ('GERER_UTILISATEURS',  'Gérer les utilisateurs',       'Comptes du back-office',                 '/admin/utilisateurs', true, now(), now()),
       ('GERER_PROFILS',       'Gérer les profils d''accès',   'Profils et droits',                      '/admin/profils',      true, now(), now()),
       ('CONSULTER_JOURNAL',   'Consulter le journal d''accès','Connexions et actions sensibles',        '/admin/journal',      true, now(), now());

-- ----------------------------------------------------------------- profils d'accès
insert into profils_acces (code, libelle, description, actif, strategie_compte_id, fonctionnalite_accueil_id,
                           date_creation, date_modification)
values ('SUPER_ADMIN', 'Super-administrateur', 'Tous les droits ; maintenu par les migrations', true,
        (select id from strategies_compte where libelle = 'RENFORCEE'),
        (select id from fonctionnalites where code = 'TABLEAU_DE_BORD'), now(), now()),
       ('GESTIONNAIRE', 'Gestionnaire', 'Catalogue, stock, clients et commandes', true, null,
        (select id from fonctionnalites where code = 'TABLEAU_DE_BORD'), now(), now()),
       ('CONSULTATION', 'Consultation', 'Lecture seule', true, null,
        (select id from fonctionnalites where code = 'TABLEAU_DE_BORD'), now(), now());

-- SUPER_ADMIN : toutes les fonctionnalités
insert into profils_acces_fonctionnalites (profil_id, fonctionnalite_id)
select p.id, f.id from profils_acces p cross join fonctionnalites f
where p.code = 'SUPER_ADMIN';

insert into profils_acces_fonctionnalites (profil_id, fonctionnalite_id)
select p.id, f.id from profils_acces p join fonctionnalites f on f.code in (
    'TABLEAU_DE_BORD',
    'CONSULTER_PRODUITS', 'GERER_PRODUITS',
    'CONSULTER_STOCK', 'GERER_STOCK',
    'CONSULTER_CLIENTS', 'GERER_CLIENTS',
    'CONSULTER_COMMANDES', 'GERER_COMMANDES', 'ANNULER_COMMANDES')
where p.code = 'GESTIONNAIRE';

insert into profils_acces_fonctionnalites (profil_id, fonctionnalite_id)
select p.id, f.id from profils_acces p join fonctionnalites f on f.code in (
    'TABLEAU_DE_BORD', 'CONSULTER_PRODUITS', 'CONSULTER_STOCK', 'CONSULTER_CLIENTS', 'CONSULTER_COMMANDES')
where p.code = 'CONSULTATION';

-- ----------------------------------------------------------------- catégories du site
insert into categories (nom, slug, description, actif, date_creation, date_modification)
values ('Casquettes',       'casquettes',  'Des casquettes qui portent le nom et l''énergie de TCHAKAN.',     true, now(), now()),
       ('T-shirts',         't-shirts',    'Des t-shirts pour affirmer ton identité au quotidien.',           true, now(), now()),
       ('Hoodies & sweats', 'hoodies',     'Hoodies et sweats pour les jours où l''on veut se sentir solide.', true, now(), now()),
       ('Accessoires',      'accessoires', 'Les accessoires qui complètent l''univers TCHAKAN.',              true, now(), now());
