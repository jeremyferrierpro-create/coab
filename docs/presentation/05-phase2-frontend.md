# Phase 2 — Développement front-end & accessibilité : contenu de présentation

> **Contexte** : cette présentation décrit la **V1 livrée** — le
> front-end est branché au back-end PHP et à la base de données.
> Ne pas présenter l'état actuel du code (localStorage) : tout passe
> par l'API réelle.
>
> Partie du sommaire : **3 — DÉVELOPPEMENT FRONT-END & ACCESSIBILITÉ**
> « HTML5 sémantique, CSS responsive & audits RGAA / WCAG ».
> Compétences (tableau fil rouge) : interface statique responsive,
> accessibilité numérique, interface dynamique, workflow Git.

---

## 1. Trame de la phase 2 (déroulé oral)

| # | Moment | Durée | Contenu | Illustration |
|---|---|---|---|---|
| 1 | Accroche | 20 s | « La maquette est devenue un site réel — et ce site est né d'une contrainte : être utilisable par tous. » | Capture hero du site |
| 2 | Socle HTML sémantique | 1 min | Structure HTML5 : landmarks, hiérarchie de titres, formulaires natifs, SEO (JSON-LD, Open Graph). | Extrait `<header>`/`<main>`/`<form>` + meta SEO |
| 3 | CSS & responsive | 1 min 30 | `tokens.css` (charte → variables), breakpoints, grille fluide, mobile-first. | Comparatif desktop/mobile + extrait media queries |
| 4 | JavaScript vanilla | 1 min 30 | Stepper du formulaire, validation temps réel, pastilles communes, brouillon auto, toast de confirmation. | Extrait `form-jeunes.js` + démo live |
| 5 | Accessibilité — le point fort | 2 min | Barre d'outils (A-/A/A+, contraste élevé), aria-label/aria-pressed, navigation clavier, `prefers-reduced-motion`, audit Lighthouse >90. | Démo live de la barre + capture Lighthouse |
| 6 | Branché au back | 1 min | Le formulaire envoie en `POST /api/demandes` → validation serveur → insertion BDD → email de confirmation. Le front ne fait plus que de l'UX. | Schéma front → API → BDD |
| 7 | Git & qualité | 30 s | Feature branching, README, commits propres — le code est relisible par un tiers. | Capture GitHub / graphe de branches |
| 8 | Transition | 15 s | « Reste la question : où vont ces données ? C'est la phase back-end. » | — |

**Durée Phase 2 : ~8 min** — à ajuster selon le temps restant des 30 min.

---

## 2. Plan d'illustrations

| Visuel | Source | Diapo | Statut |
|---|---|---|---|
| Capture accueil desktop | `capture_site/` ou live | P2-1 | ✅ |
| Capture accueil mobile | Live (viewport mobile) | P2-3 | 🔄 à faire |
| Extrait HTML sémantique | `index.html` (header/main/nav/form) | P2-2 | ✅ existe |
| Extrait `tokens.css` | `css/tokens.css` | P2-3 | ✅ existe |
| Extrait media queries | `css/styles.css` | P2-3 | ✅ existe |
| Extrait JS stepper/validation | `js/v3-stepper.js`, `js/form-jeunes.js` | P2-4 | ✅ existe |
| Démo live formulaire | Site en ligne | P2-4/P2-6 | 🔄 à préparer |
| Barre accessibilité en action | `js/main.js` live | P2-5 | 🔄 à préparer |
| Capture Lighthouse (score >90) | Audit à lancer | P2-5 | ❌ à faire |
| Schéma front → API → BDD | À dessiner (draw.io) | P2-6 | ❌ à faire |
| Graphe de branches GitHub | Repo GitHub | P2-7 | ❌ à faire |

---

## 3. Slides de la Phase 2 — contenu prêt à l'emploi

### Diapo P2-1 — Titre de partie

```
PARTIE 3 — DÉVELOPPEMENT FRONT-END & ACCESSIBILITÉ
HTML5 sémantique · CSS responsive · JS vanilla · RGAA/WCAG
```

### Diapo P2-2 — HTML5 sémantique & SEO

- HTML5 sémantique : `<header>`, `<nav>`, `<main>`, `<section>`,
  `<footer>` — landmarks pour les lecteurs d'écran
- Hiérarchie de titres unique, formulaires natifs avec labels
- SEO complet : meta description, Open Graph, Twitter Card,
  **données structurées JSON-LD** (Organization, WebSite, Service)
- Preuve d'accessibilité dans le code : `aria-label`, `aria-pressed`,
  `role`, navigation clavier complète
- **Extrait code** : bloc JSON-LD ou structure `<main>`

### Diapo P2-3 — CSS & responsive

- `tokens.css` : toute la charte COAB en variables CSS
  (couleurs, polices, rayons) → cohérence + mode contraste élevé
- Échelle fluide `clamp()` pour le texte, media queries par paliers
- Mobile-first : le site est utilisable sur mobile (public terrain
  de l'association : jeunes sans ordinateur)
- **Extraits** : `:root { --color-primary-violet: #5f40b9 … }` +
  un `@media` ; captures desktop vs mobile

### Diapo P2-4 — JavaScript vanilla (partie dynamique)

- Stepper multi-étapes du formulaire de pré-candidature
- Validation temps réel + gestion d'erreurs accessible (focus,
  `aria-invalid`)
- Pastilles de communes interactives, brouillon sauvegardé
  (`localStorage`) pour ne pas perdre la saisie
- Toast de confirmation + résumé du dossier
- **Extrait** : fonction de validation ou stepper ; démo live

### Diapo P2-5 — Accessibilité : le différenciateur

- **Barre d'accessibilité** sur tout le site : A− / A / A+ (échelle
  `--font-scale`), contraste élevé (`data-contrast="high"`),
  persistance `localStorage`
- `prefers-reduced-motion` respecté, focus visible, contrastes
  vérifiés
- Audit Lighthouse : **score accessibilité > 90 %** (capture)
- Page `accessibilite.html` : déclaration de conformité RGAA
- **Message clé** : « L'accessibilité n'est pas une option pour une
  association qui accompagne des publics fragiles — c'est le cahier
  des charges. »

### Diapo P2-6 — Du front à la donnée (branché au back)

- `POST /api/demandes` : le formulaire envoie au back-end PHP
- Validation **côté serveur** (le front ne fait que l'UX)
- Réponse : confirmation + email automatique au candidat
- Le JSON local n'est qu'un cache de confort — la source de vérité
  est la base
- **Schéma** : Navigateur → fetch POST → API PHP → PostgreSQL → email

### Diapo P2-7 — Git, qualité & limites assumées

- Feature branching : `feat/formulaire`, `feat/accessibilite`…
- README + code commenté, IIFE + `"use strict"` partout
- **Limites assumées** (crédibilité !) : pas de framework JS = pas de
  build, mais réécriture manuelle de certains patterns ; formulaire
  sans JS = repli `<noscript>`
- → Transition : « Côté navigateur, c'est terminé. Voyons ce qui se
  passe côté serveur. »

---

## 4. Argumentaire à préparer (questions probables)

| Question | Réponse préparée |
|---|---|
| « Pourquoi vanilla JS et pas React/Vue ? » | Association sans équipe dev : zéro build, zéro dépendance à maintenir, HTML sémantique = accessibilité native. Pour un site vitrine + formulaire, un framework serait de la sur-ingénierie. |
| « Comment gérez-vous l'accessibilité ? » | Barre d'outils (texte, contraste), aria-label/pressed, navigation clavier, prefers-reduced-motion, audit Lighthouse >90, déclaration RGAA publiée. |
| « Que se passe-t-il si le JS est désactivé ? » | `<noscript>` + formulaire fonctionnel en POST natif ; la validation JS est un confort, pas une dépendance. |
| « Le brouillon localStorage, c'est une faille RGPD ? » | Non : données non sensibles, jamais transmises, purgeables ; le consentement RGPD est explicite avant envoi. |
| « Pourquoi CSS natif et pas SCSS ? » | Zéro build, zéro dépendance : custom properties + organisation par fichier suffisent pour ce périmètre ; un préprocesseur pourra être réintroduit si le projet grossit (ADR-033). |
| « Comment le front communique avec le back ? » | fetch() → API REST PHP → réponses JSON ; erreurs normalisées et affichées proprement. |
