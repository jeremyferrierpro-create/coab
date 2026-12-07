# Checklist pré-jury — Actions avant la soutenance DWWM

> Soutenance à partir du **10/02/2027**. À dérouler dans l'ordre.

## Phase A — Socle technique (à faire en premier)

- [ ] `git init` + `.gitignore` (node_modules, .env, exports) + premier commit
- [ ] Créer le repo **GitHub** + README.md (présentation projet, stack, lancement)
- [ ] Travailler en **feature branches** (ex : `feat/formulaire`, `feat/admin`) pour la preuve workflow Git
- [ ] Choisir et figer la stack back : **PHP (MVC) + PostgreSQL** (cf. planning : Laravel ou PHP natif + Neon)

## Phase B — Back-end minimal jury-compatible

- [ ] Script `schema_coab.sql` (17 tables prévues) exécuté en base
- [ ] MCD → MLD → **dictionnaire des données** (docs à produire)
- [ ] Endpoint `POST /demandes` : le formulaire `formulaire-jeunes.html` persiste en base
- [ ] Auth admin : login + **Argon2id** + session + logout
- [ ] 2 composants métier minimum : ex. *lister les demandes*, *qualifier une demande* (statut + notes)
- [ ] Brancher `admin/admin.html` sur l'API réelle (remplacer les données en dur)

## Phase C — Sécurité (tracé pour le dossier)

- [ ] Requêtes préparées / ORM (anti injection SQL)
- [ ] Échappement des sorties (anti XSS)
- [ ] Token CSRF sur tous les formulaires
- [ ] Rate-limit sur le login
- [ ] Validation côté serveur (le front ne suffit pas)
- [ ] Fichier `docs/SECURITE.md` : mesures appliquées + veille OWASP effectuée

## Phase D — Dossier de projet (30–50 pages + annexes ≤30 p.)

Structure officielle (projet en formation/entreprise) :

- [ ] Page de garde + sommaire
- [ ] Liste des compétences couvertes
- [ ] Contexte : présentation association/service, expression des besoins, contraintes, livrables, environnement humain/technique, objectifs qualité
- [ ] Réalisations front : maquettes web+mobile, schéma d'enchaînement, captures, extraits code statique + dynamique
- [ ] Réalisations back : schéma conceptuel + physique + script SQL, extraits composants métier + accès données, éléments de sécurité
- [ ] **Jeu d'essai** de la fonctionnalité la plus représentative (entrée/attendu/obtenu + écarts)
- [ ] **Veille sécurité** (1–2 pages)
- [ ] Annexes : maquettes, captures + code, composants clés

## Phase E — Déploiement & qualité

- [ ] Déployer en production (site + BDD + admin)
- [ ] `DEPLOYMENT.md` : prérequis, `.env`, config serveur, migrations, sauvegardes
- [ ] Étude comparative hébergement (local/cloud/VPS) — 1 page argumentée
- [ ] Tests unitaires minimum + documentation technique (API/installation)

## Phase F — Oral

- [ ] Diaporama construit selon `02-plan-diaporama.md` (~15–18 diapos)
- [ ] **Pitch anglais 60–90 s** rédigé et répété
- [ ] Démo live préparée + plan B (captures/vidéo si pas de réseau)
- [ ] QCM blanc : s'entraîner à justifier chaque choix technique et chaque mesure de sécurité
- [ ] Vérifier la **questionnaire professionnel** : doc technique en anglais, 2 QCM FR + 2 questions ouvertes EN (réponses courtes en anglais)

## Rappel des durées officielles

| Modalité | Durée |
|---|---|
| Présentation projet (diaporama + questions) | 40 min |
| Entretien technique | 35 min |
| Questionnaire professionnel | 15 min |
| **Total** | **2 h 00** |
