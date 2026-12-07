# Audit du projet — Site COAB (version_3)

> Date de l'audit : 05/12/2026
> Référentiels utilisés : **REFERENTIEL D'ÉVALUATION — Titre DWWM (TP-01280)** et
> **Suivi oral — Tableau des compétences du projet fil rouge**.
> Projet : refonte du site vitrine + espace admin de l'association **COAB**
> (cohabitation intergénérationnelle solidaire, Ariège).

---

## 1. Résumé exécutif

Le projet livré dans ce dossier est un **site statique front-end complet**
(HTML/CSS/JS vanilla, sans framework) : vitrine institutionnelle, formulaire
de pré-candidature, pages légales/accessibilité et une **maquette d'espace
administration** entièrement simulée côté client.

| Domaine DWWM | État | Verdict |
|---|---|---|
| Maquetter les interfaces | ✅ Réalisé (maquettes Figma, wireframes, captures) | Solide |
| Interfaces statiques | ✅ Réalisé (responsive, accessibilité soignée) | Solide |
| Partie dynamique front | ✅ Réalisé (JS vanilla : stepper, validation, accessibilité) | Solide |
| Base de données relationnelle | ⚠️ **Simulée** (`localStorage` + JSON) | **Critique** |
| Composants d'accès aux données | ⚠️ Absent côté serveur | **Critique** |
| Composants métier serveur | ❌ Aucun (pas de PHP/backend) | **Critique** |
| Sécurité applicative | ⚠️ Partielle (validation front, RGPD, hashage absent) | À renforcer |
| Déploiement / documentation | ❌ Non documenté ni réalisé | À faire |
| Veille sécurité | ❌ Non tracée | À faire |
| Pitch en anglais | ❌ À préparer | À faire |

**Conclusion :** le versant front-end est au niveau attendu pour le jury ;
le **versant back-end (BDD relationnelle, API, composants métier, sécurité
serveur, déploiement) est le chantier prioritaire** pour couvrir les 7
compétences du titre. Sans back-end réel, le jury ne peut pas valider
l'activité type 2 (« Développer la partie back-end ») — ce qui est
**obligatoire** selon le référentiel.

---

## 2. Inventaire technique du projet

```
version_3/
├── index.html                 # Vitrine (789 lignes, SEO complet)
├── formulaire-jeunes.html     # Formulaire pré-candidature (629 lignes)
├── accessibilite.html         # Déclaration accessibilité RGAA
├── mentions-legales.html      # Mentions légales
├── politique-confidentialite.html
├── plan-du-site.html
├── admin/admin.html           # Espace admin — maquette SPA (4 592 lignes)
├── css/                       # styles.css, tokens.css, form-jeunes.css,
│                              # admin-dock.css, legal-pages.css, v2-v3-extras.css
├── js/                        # main.js (accessibilité), form-jeunes.js,
│                              # admin-dock.js, coab-db-toast.js, v3-stepper.js
├── data/coab-dossiers-jeunes.json   # « BDD » simulée (1 enregistrement seed)
└── assets/img/                # Logo, photos, pictogrammes partenaires
```

### Points forts constatés

- **SEO exemplaire** : balises Open Graph, Twitter Card, données structurées
  JSON-LD (Organization, WebSite, WebPage, Service) dans `index.html`.
- **Accessibilité réelle** : barre d'outils (taille de texte, contraste élevé,
  persistance `localStorage`), `aria-pressed`, gestion clavier — à mettre en
  avant, c'est une compétence du tableau fil rouge.
- **Design system** : `tokens.css` + charte graphique COAB formalisée
  (`docs/design_graphisme/CharteGaphique_COAB_2026.pdf`).
- **Formulaire** : validation JS complète, brouillon sauvegardé
  (`localStorage`), consentement RGPD, gestion des erreurs accessible.
- **Conception documentée** : cahier des charges PDF, diagrammes de cas
  d'utilisation Draw.io (124 UC), wireframes, maquette Figma
  (`docs/conception_web/`).
- **Code propre** : IIFE, `"use strict"`, commentaires de section,
  séparations CSS par page.

### Points faibles / risques pour le jury

1. **Pas de back-end** : aucun PHP, aucune API, aucune vraie BDD.
   `coab-db-toast.js` est explicitement une *simulation* (localStorage).
2. **`admin/admin.html` est une maquette front** : les modules (binômes,
   demandes, utilisateurs) sont des données codées en dur dans le JS —
   aucune persistance, aucune sécurité.
3. **Pas de dépôt Git** : le dossier n'est pas un repository Git
   (`git status` → not a git repository). Le tableau fil rouge exige
   « Git / Proof Feature branching » + « Repo GitHub initialisé ».
4. **Pas de tests** : aucun test unitaire ni de recette documentée.
5. **Pas de déploiement** : site non en ligne, pas de doc d'installation.
6. **Sécurité non démontrable** : pas de hashage de mots de passe,
   CSRF, XSS côté serveur — le jury demandera ces extraits.
7. **Pas de MCD/MLD ni dictionnaire des données** dans le dossier
   (mentionnés dans le planning mais absents ici).

---

## 3. Écart avec le référentiel DWWM

Le référentiel impose que l'ensemble des projets couvre **obligatoirement** :

**Activité type 1 — Front-end**
- [x] Maquetter les interfaces utilisateur web/mobile
- [x] Réaliser des interfaces statiques web/mobile
- [x] Développer la partie dynamique des interfaces

**Activité type 2 — Back-end** *(non couverte à ce jour)*
- [ ] Mettre en place une base de données relationnelle
- [ ] Développer des composants d'accès aux données SQL et NoSQL
- [ ] Développer des composants métier côté serveur

**Autres compétences à couvrir (entretien technique/questionnaire)**
- [~] Installer/configurer l'environnement → partiel (pas de repo, pas de doc)
- [ ] Documenter le déploiement
- [~] Sécurisation → uniquement côté front (validation, RGPD)

### Exigences du dossier de projet (30–50 pages + annexes 30 pages)

Pour un projet réalisé **en entreprise/période de stage**, le plan impose :
contexte, expression des besoins, contraintes, livrables, environnement
humain/technique, puis **front-end** (maquettes web + mobile, schéma
d'enchaînement, captures, extraits de code statique et dynamique) puis
**back-end** (schéma conceptuel + physique + script SQL, extraits de
composants métier et d'accès aux données, éléments de sécurité, **jeu
d'essai** de la fonctionnalité la plus représentative, **veille
sécurité**). Annexes : maquettes, captures + code, composants clés.

⚠️ Les livrables actuels couvrent ~60 % du dossier. Il manque
systématiquement tout le volet back-end et les annexes de code serveur.

---

## 4. Écart avec le tableau fil rouge (compétences attendues)

| Compétence | Livrable attendu | État |
|---|---|---|
| UML / cas d'utilisation | Diagramme UC | ✅ Draw.io présent (124 UC V1–V5) |
| Maquette / charte | Wireframes + UI | ✅ Figma + charte PDF |
| Backlog agile | Planning | ✅ `PLANNING_STAGE.md` |
| Environnement & versioning | GitHub + README | ❌ Pas de repo Git |
| Interface statique responsive | HTML/CSS | ✅ |
| Accessibilité | Tests contraste/Lighthouse + code aria | 🟡 Code OK, tests non documentés |
| Interface dynamique | JS DOM + formulaires | ✅ |
| Workflow Git | Feature branching | ❌ Pas de Git |
| Base de données | MCD/MLD + dictionnaire + SQL | ❌ Simulé localStorage |
| Accès aux données | Requêtes SQL / connexion | ❌ Absent |
| Back-end | Code PHP MVC | ❌ Absent |
| Sécurisation | Injection SQL, XSS, hashage | ❌ Absent (serveur) |
| Stack & besoins (RGPD) | Étude comparative hébergement | 🟡 À documenter |
| Déploiement | FTP/GIT + config serveur + .env | ❌ Absent |
| Maintenance & qualité | Doc technique + tests unitaires | ❌ Absent |
| Anglais | Pitch en anglais | ❌ À préparer |
| Posture orale | Slides + démonstration | 🔄 Ce dossier |

---

## 5. Plan d'action recommandé (par priorité jury)

### Priorité 1 — Back-end minimal mais réel (débloque l'activité type 2)

Le planning stage prévoyait déjà : **Laravel/PHP MVC + PostgreSQL (Neon)**
avec un schéma de 17 tables (ADR-028). C'est la trajectoire la plus
crédible :

1. `git init` + repo GitHub + README (débloque aussi la ligne « Git »).
2. Schéma `schema_coab.sql` : MCD → MLD → dictionnaire des données
   (documents à produire pour le dossier).
3. Back-end PHP minimal viable : **auth admin (login + Argon2id +
   session)** + **liste des demandes du formulaire persistées en base**
   + 1–2 composants métier (ex : qualifier une demande, statut).
4. Brancher `formulaire-jeunes.html` sur un endpoint réel
   (`POST /demandes`) avec validation côté serveur.

### Priorité 2 — Sécurité démontrable

- Hashage Argon2id/bcrypt des mots de passe admin.
- Requêtes préparées (anti injection SQL), échappement/templating
  (anti XSS), CSRF token sur les formulaires, rate-limit login.
- Tracer chaque mesure dans un document « Sécurité » (base du jeu
  d'essai et de la veille à présenter).

### Priorité 3 — Jeu d'essai + veille

- Fonctionnalité la plus représentative : **soumission + qualification
  d'une demande de pré-candidature** (parcours complet front → back → BDD).
- Jeu d'essai : données en entrée / attendues / obtenues + analyse d'écarts.
- Veille sécurité : 1 page documentant les vulnérabilités étudiées
  (OWASP Top 10) et les correctifs appliqués.

### Priorité 4 — Déploiement & documentation

- Déployer sur un hébergement réel (VPS/LWS/OVH mutualisé PHP ou
  Laravel + Neon PostgreSQL).
- `DEPLOYMENT.md` : prérequis, variables `.env`, config serveur web,
  migrations, sauvegardes.
- Étude comparative hébergement (obligatoire : « Stack technique &
  besoins » — où héberger, pourquoi).

### Priorité 5 — Oral

- Pitch de 60–90 s **en anglais** (obligatoire pour le jury international).
- Diaporama selon le plan « projet en entreprise » du référentiel
  (voir `02-plan-diaporama.md`).
- Préparer les annexes : captures + extraits de code des composants
  les plus significatifs (front **et** back).

---

## 6. Risques majeurs à anticiper

| Risque | Impact jury | Mitigation |
|---|---|---|
| Pas de back-end réel | Échec de l'activité type 2 → blocage du titre | Priorité 1 immédiate |
| BDD simulée visible dans le code | Le jury lira `localStorage` et sanctionnera | Remplacer par appels API réels |
| Pas de repo Git | Compétence « workflow Git » non prouvée | Git dès le premier jour |
| Dossier incomplet (30–50 p.) | Attendu formel non respecté | Structurer selon le plan officiel |
| Questions sur le code jamais écrit | L'entretien technique est bloquant | Ne présenter que ce qui est démontrable |
