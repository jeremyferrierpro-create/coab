# Checklist d'évaluation — Projet fil rouge COAB

> Basée sur le « Tableau des compétences — Suivi oral projet fil rouge »
> et le référentiel DWWM. À cocher au fur et à mesure des livrables.
> Colonnes : Compétence → Livrable attendu → Où le trouver → Statut → Observations.

## CONCEPTION

| # | Compétence | Livrable attendu | Emplacement actuel | Statut | À faire |
|---|---|---|---|---|---|
| C1 | UML : traduire le besoin client | Diagramme de cas d'utilisation | `docs/conception_web/COAB_UseCases_V1-V5_124UC.drawio`, `uml-coab.drawio` | ✅ | Exporter en PDF/PNG pour le dossier |
| C2 | Maquetter une application | Wireframes (Desktop/Mobile) / Maquette UI | `docs/conception_web/site-coab-maquette.fig`, `capture_site/` | ✅ | Prévoir version mobile dans les maquettes |
| C3 | Méthodologie projet | Backlog / preuve méthode agile | `docs/conception_web/PLANNING_STAGE.md` | ✅ | Ajouter captures type backlog si possible |
| C4 | Environnement & versioning | Repo GitHub initialisé + README | ❌ absent | ❌ | `git init`, pousser sur GitHub, rédiger README |

## GESTION DE PROJET

| # | Compétence | Livrable attendu | Emplacement actuel | Statut | À faire |
|---|---|---|---|---|---|
| G1 | Planning prévisionnel | Planning stage | `docs/conception_web/PLANNING_STAGE.md` | ✅ | Tenir à jour prévu vs réel |

## FRONT-END

| # | Compétence | Livrable attendu | Emplacement actuel | Statut | À faire |
|---|---|---|---|---|---|
| F1 | Interface statique responsive | Code HTML/CSS | `index.html`, `formulaire-jeunes.html`, `css/` | ✅ | — |
| F2 | Accessibilité numérique | Tests (contraste, daltonisme, Lighthouse >90 %) + code (aria-label…) | `js/main.js`, `accessibilite.html`, `css/tokens.css` | 🟡 | Lancer Lighthouse, documenter les scores |
| F3 | Interface dynamique | JS manipulation DOM, validation formulaires | `js/form-jeunes.js`, `js/v3-stepper.js`, `js/main.js` | ✅ | — |
| F4 | Workflow Git | Preuve feature branching | ❌ absent | ❌ | Créer des branches feature pour chaque module |

## BACK / BDD

| # | Compétence | Livrable attendu | Emplacement actuel | Statut | À faire |
|---|---|---|---|---|---|
| B1 | Créer une base de données | Schéma BDD (MCD/MLD) + dictionnaire des données | ❌ absent (17 tables prévues ADR-028) | ❌ | Produire MCD→MLD→MLD scripté + dictionnaire |
| B2 | Accès aux données | Requêtes SQL / scripts de connexion | `js/coab-db-toast.js` (localStorage) | ❌ | Requêtes réelles via backend PHP |
| B3 | Back-end | Code PHP (MVC ou objet) | ❌ absent | ❌ | Auth admin + persistance des demandes minimum |
| B4 | Sécurisation des accès | Injection SQL, XSS, hashage mots de passe | ❌ absent côté serveur | ❌ | Prepared statements, Argon2id, CSRF, échappement |

## DÉPLOIEMENT / QUALITÉ

| # | Compétence | Livrable attendu | Emplacement actuel | Statut | À faire |
|---|---|---|---|---|---|
| D1 | Stack technique & besoins | Étude comparative (hébergement local/cloud/VPS) | ❌ absent | ❌ | Rédiger 1 page comparative argumentée |
| D2 | Mise en ligne | Déploiement code + BDD, config serveur, `.env` | ❌ absent | ❌ | Déployer + documenter `DEPLOYMENT.md` |
| D3 | Maintenance & qualité | Documentation technique + tests unitaires | ❌ absent | ❌ | Doc API/installation + tests (PHPUnit ou JS) |

## SOFT SKILLS / ORAL

| # | Compétence | Livrable attendu | Emplacement actuel | Statut | À faire |
|---|---|---|---|---|---|
| S1 | Anglais | Pitch du projet en anglais | ❌ absent | ❌ | Script 60–90 s + répétition |
| S2 | Présentation orale | Slides / aisance échanges | `docs/presentation/02-plan-diaporama.md` | 🔄 | Construire le diaporama |
| S3 | Posture | Professionnalisme, clarté, argumentation, démo | — | 🔄 | Préparer démo live + plan B |

## Synthèse des axes prioritaires

1. **Git + repo** — débloque C4 et F4 d'un coup (30 min de travail).
2. **Back-end PHP + PostgreSQL** — débloque B1, B2, B3 (le gros morceau).
3. **Sécurité serveur** — B4, indissociable du back-end.
4. **Déploiement + doc** — D1, D2, D3.
5. **Oral anglais + diaporama** — S1, S2, S3.
