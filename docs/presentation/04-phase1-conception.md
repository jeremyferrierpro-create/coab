# Phase 1 — Conception & maquettes : contenu de présentation

> Projet : **COAB** — Refonte du site vitrine + espace de gestion
> (cohabitation intergénérationnelle solidaire, Ariège).
> Phase 1 = **Conception** : du besoin client aux maquettes.
> Compétences couvertes (tableau fil rouge) : UML / cas d'utilisation,
> maquetter une application, charte graphique.

---

## 1. Trame de la phase 1 (déroulé oral)

> Contexte global de l'épreuve : **pitch anglais (≤ 5 min) + sommaire +
> 30 min de présentation** (le référentiel prévoit 40 min de présentation
> projet ; ton format = intro EN puis le détail des phases).

| # | Moment | Durée | Contenu | Illustration |
|---|---|---|---|---|
| 1 | Accroche | 30 s | « COAB accompagne… » — le site n'est pas qu'une vitrine : c'est l'outil de mission de l'association. | Capture du site en ligne / hero |
| 2 | Le besoin | 1 min | Qui est COAB, quels publics (seniors, jeunes, prescripteurs), quel problème (matching manuel, pas de suivi digital). | Photo binôme + organigramme simplifié |
| 3 | Expression des besoins | 1 min | Objectifs : vitrine + formulaire de pré-candidature + espace admin. Limites : périmètre V1 figé. | Extrait cahier des charges |
| 4 | Traduction UML | 1 min 30 | Du besoin → diagramme de cas d'utilisation : 124 UC cartographiés sur 5 versions, code couleur par version. | Schéma UC (extrait) |
| 5 | De l'UC à l'écran | 1 min 30 | Wireframes desktop/mobile → maquettes UI → charte graphique (tokens, logo, pictogrammes). | Comparatif wireframe → maquette |
| 6 | Choix de conception | 30 s | Pourquoi vanilla HTML/CSS/JS : accessibilité, performance, maintenance par une petite équipe. | Arborescence tokens.css |
| 7 | Transition | 15 s | « Cette conception validée est devenue le code de la phase suivante… » | — |

**Durée Phase 1 : ~6 min** — à intégrer dans les 30 min de présentation
(le reste du temps se répartit sur les phases 2 à 6, cf. sommaire).

---

## 2. Plan d'illustrations

| Visuel | Source | Emplacement diapo | Statut |
|---|---|---|---|
| Hero / capture site d'accueil | `docs/conception_web/capture_site/` ou capture live | Diapo 1 | ✅ à faire |
| Photo « binôme » (jeune + senior) | `assets/img/pourquoi-binome.png` | Diapo 2 | ✅ existe |
| Schéma cas d'utilisation (extrait zoomé) | Export PNG/PDF de `COAB_UseCases_V1-V5_124UC.drawio` | Diapo 4 | 🔄 à exporter |
| Wireframe desktop + mobile | Figma `site-coab-maquette.fig` ou captures | Diapo 5 | 🔄 à faire |
| Maquette UI vs code final | Comparatif Figma / screenshot `index.html` | Diapo 5 | 🔄 à faire |
| Planche charte : logo + couleurs + pictogrammes | `docs/design_graphisme/` (logo, flyers, pictogrammes) | Diapo 6 | ✅ existe |
| Extrait `tokens.css` | `css/tokens.css` | Diapo 6 | ✅ existe |
| Arborescence des écrans (schéma d'enchaînement) | À dessiner (draw.io) | Diapo 5 ou 6 | ❌ à faire |

---

## 3. Reprise en français — transition pitch EN → Partie 2 (~45 s)

> Le pitch anglais s'achève par « I will now continue in French ».
> Ce texte français enchaîne **directement** sur la Partie 2
> (Cadrage & conception) : c'est l'accroche d'ouverture, pas un
> second pitch complet.

> « Bonjour, je suis **Jérémy Ferrier**, en stage chez **COAB**, une
> association ariégeoise qui œuvre pour la cohabitation
> intergénérationnelle solidaire — elle met en relation des personnes
> de 60 ans et plus disposant d'une chambre avec des jeunes de 18 à 30
> ans, via les dispositifs CIS, HTH et CTS.
>
> Mon projet : **refondre leur site web** et y ajouter un espace de
> gestion interne. En Phase 1, j'ai travaillé la conception : à partir
> du cahier des charges, j'ai produit le **diagramme de cas
> d'utilisation** — 124 cas d'utilisation cartographiés sur cinq
> versions — puis les **wireframes** desktop et mobile, les **maquettes
> UI** et la **charte graphique**. Chaque écran part d'un besoin
> exprimé, devient un cas d'utilisation, puis une maquette : rien n'est
> dessiné sans traçabilité.
>
> Je vous propose maintenant de voir comment cette conception est
> devenue une interface réelle. »

---

## 4. Ordre de présentation & sommaire complet

**Séquence :** ① pitch en anglais (≤ 5 min : présentation de moi +
abstract du projet) → ② diapositive sommaire → ③ les 6 parties en
français (~30 min) → ④ questions du jury.

| # | Partie de la présentation | Sous-titre / fil conducteur |
|---|---|---|
| 1 | **INTRODUCTION EN ANGLAIS** | Parcours professionnel & genèse du projet |
| 2 | **CADRAGE & CONCEPTION DU PROJET** | De l'analyse du besoin au maquettage UI & modélisation UML *(= Phase 1, ce document)* |
| 3 | **DÉVELOPPEMENT FRONT-END & ACCESSIBILITÉ** | HTML5 sémantique, CSS responsive & audits RGAA / WCAG |
| 4 | **DÉVELOPPEMENT BACK-END & BASE DE DONNÉES** | Schéma relationnel PostgreSQL & architecture PHP 8 MVC sécurisée |
| 5 | **DÉPLOIEMENT & DÉMONSTRATION** | Conteneurisation Docker & démonstration des fonctionnalités |
| 6 | **BILAN TECHNIQUE & AVENIR PROFESSIONNEL** | Défis relevés, perspectives & poursuite vers le titre CDA |

---

## 5. Pitch en anglais — « me + abstract » (≤ 5 min)

> **Annonce au début** : dire explicitement que la présentation
> commence en anglais. **Annonce au retour** : signaler le passage
> en français (« I will now continue in French » / « Je continue
> maintenant en français »).
>
> Vise **4 min 30** pour garder de la marge sous les 5 min.

### (a) Parcours professionnel (~2 min)

> « Good morning. My name is **Jérémy Ferrier**. I am forty-six years
> old, and I live in **Pamiers**, in the south of France.
>
> For **twenty years**, I worked as a **gardening specialist** —
> greenhouse grower, florist, and nursery manager. This passion even
> took me to **Réunion Island for six years**, where I looked after
> many rare, tropical and fragile plants.
>
> This year, I decided to make a **big career change**. I joined this
> intensive training program to become a **full-stack web and mobile
> developer**. During this course, I learned front-end technologies —
> **semantic HTML5, modern CSS and vanilla JavaScript** — and
> back-end programming with **PHP 8 and MySQL databases**. »

### (b) Abstract du projet COAB (~2 min 30)

> « And this career change led me to my project — an **apprenticeship
> with an association** called **COAB**.
>
> COAB is based in the **Ariège region**. It runs
> **intergenerational co-living programs**: it matches people aged 60
> and over who have a spare room with young adults aged 18 to 30,
> through national solidarity schemes called CIS, HTH and CTS.
>
> When I arrived, the association had **no website** and managed
> everything manually — matching, follow-up, partnerships. My mission
> was to design and build their **institutional website**, a
> **pre-application form** for three user types — seniors, young
> people and social workers — and an **internal management
> back-office**.
>
> Technically, it is a **semantic HTML5 front-end**, a **secure PHP 8
> MVC back-end** and a **relational database**. But the core of the
> project is not the stack — it is the method: I started from a
> **use case diagram with 124 use cases**, produced wireframes and UI
> mockups, and every screen traces back to a validated requirement.
>
> **I will now continue in French.** Je vais maintenant continuer
> en français. »

### Points de vigilance pour le pitch

- **Prononciation** : répéter « Jérémy Ferrier », « Pamiers »
  (/pa-mjɛʁ/), « Réunion » (/ʁe.y.njɔ̃/), « Ariège » (/a.ʁjɛʒ/),
  « COAB » (/ko.ab/ ou épeler C-O-A-B au besoin), « CIS / HTH / CTS »
  → épeler les lettres.
- Ne pas lire : phrases courtes, pauses, regarder le jury.
- Prévoir une **version longue (~5 min)** et une **version courte
  (~3 min)** au cas où on te couperait.
- « CDA » dans le sommaire = titre **Concepteur Développeur
  d'Applications** (niveau 6/7) — suite logique après le DWWM.

---

## 5bis. Direction artistique de la présentation (charte COAB)

> Le diaporama doit reprendre l'identité visuelle du site :
> **violet primaire + teal + coral**, surfaces lavande, typographies
> de la charte.

### Palette (extraite de `css/tokens.css` — palette officielle Figma)

| Rôle | Couleur | Usage slides |
|---|---|---|
| Violet primaire | `#5f40b9` | Titres de parties, éléments forts |
| Violet foncé | `#5b3fb5` | Dégradés, hover states |
| Teal | `#0d9092` | Accents secondaires, labels |
| Coral | `#f85c48` | Points d'attention, chiffres clés |
| Lavande | `#ece8f8` | Fonds de slides, encadrés |
| Encre | `#38373d` | Texte courant |
| Blanc | `#ffffff` | Fond principal |

### Typographies

| Usage | Police | Remarque |
|---|---|---|
| Titres / display | **Anton** | Impact-like, très « poster » — parfait pour les titres de slides |
| Sous-titres / condensé | **Barlow Condensed** | Fil conducteur, intertitres |
| Corps de texte | **Maven Pro** | Lisible, professionnelle |
| Alternative | Nunito Sans, Crimson Text | Voir `tokens.css` |

### Recommandations pratiques

- **Fond** : blanc ou lavande très clair (`#ece8f8` à 30–50 %
  d'opacité) — jamais de fond violet foncé plein (illisible).
- **Un accent par slide** : violet = structure, teal = technique,
  coral = « point clé à retenir ».
- **Pictogrammes COAB** (`docs/pictogrammes/`) en illustrations de
  transition entre parties — clé, tasse, montagne, main, point
  d'interrogation.
- **Logo** : `assets/img/logo-coab.png` (couleur) sur fond clair,
  `logo-coab-blanc.png` uniquement sur fond violet foncé.
- Prévoir une **version « contraste élevé »** des slides si le jury
  demande / si projeté en conditions difficiles (reprendre les
  valeurs `data-contrast="high"` de `tokens.css` : violet `#2d1478`,
  coral `#b31e0e`).

---

## 6. Slides de la Phase 1 — contenu prêt à l'emploi

### Diapo P1-1 — Titre de phase

```
PHASE 1 — CONCEPTION
Du besoin client aux maquettes
─────────────────────────────
Projet : COAB — Refonte site vitrine + espace de gestion
Jérémy Ferrier · Stage COAB · Soutenance DWWM
```

### Diapo P1-2 — Le contexte COAB

- Association de cohabitation intergénérationnelle solidaire (Ariège)
- Dispositifs : **CIS** (cohabitation solidaire), **HTH** (hébergement temporaire), **CTS** (cohabitation temporaire)
- 3 publics : seniors 60+ (accueillant·e), jeunes 18–30, prescripteurs (Mission Locale, services sociaux)
- Problématique : appariement et suivi gérés manuellement → besoin d'un site vitrine + outil interne
- **Visuel** : `pourquoi-binome.png`

### Diapo P1-3 — Expression des besoins

- **Objectif** : site vitrine institutionnel + formulaire de pré-candidature (3 parcours : senior / jeune / prescripteur) + espace admin de suivi
- **Limites (périmètre V1)** : vitrine complète, formulaire fonctionnel, admin en squelettes — le reste en versions suivantes
- Méthode : cahier des charges formalisé + expression des besoins validée avec l'association
- **Visuel** : extrait du `Cahier des charges COAB V1.pdf`

### Diapo P1-4 — Du besoin au cas d'utilisation

- 124 cas d'utilisation cartographiés, organisés en 5 versions (V1 → V5)
- Code couleur par version → vision complète du produit dès la conception
- Outil : Draw.io / StarUML ; livrable : `COAB_UseCases_V1-V5_124UC.drawio`
- **Visuel** : capture du diagramme (extrait zoomé sur le périmètre V1)

### Diapo P1-5 — Wireframes → maquettes UI

- Wireframes desktop **et mobile** pour chaque écran clé (accueil, formulaire, pages légales)
- Enchaînement des écrans formalisé (schéma de navigation)
- Maquettes UI validées avant tout développement → le code suit la maquette, pas l'inverse
- **Visuels** : wireframe + maquette côte à côte, flèche « validé → développé »

### Diapo P1-6 — Charte graphique & fondations techniques

- Logo COAB (variantes), pictogrammes métier (clé, tasse, montagne…)
- `tokens.css` : couleurs, typographies, espacements centralisés → cohérence sur tout le site
- Choix technique argumenté : HTML/CSS/JS vanilla = accessibilité native, zéro dépendance, maintenance simple pour une association
- **Visuels** : planche logo/pictogrammes + extrait tokens.css

### Diapo P1-7 — Bilan de phase & transition

- ✅ Besoin exprimé → UC → wireframes → maquettes → charte : chaîne de traçabilité complète
- Compétences : modélisation UML, maquettage, design system
- → « Phase 2 : cette conception est devenue le code — interfaces statiques et dynamiques. »
- **Visuel** : schéma de la chaîne Besoin → UC → Wireframe → Maquette → Code

---

## 7. Argumentaire à préparer (questions probables du jury)

| Question | Réponse préparée |
|---|---|
| « Pourquoi 124 UC ? N'est-ce pas surdimensionné ? » | Vision V1→V5 complète dès la conception ; le code couleur isole le périmètre V1 réellement développé — ça évite de re-modéliser à chaque version. |
| « Comment justifiez-vous le choix vanilla vs framework ? » | Association sans équipe dev dédiée : zéro build, zéro dépendance à maintenir, accessibilité native HTML, courbe d'apprentissage faible pour les bénévoles. |
| « Où est la version mobile ? » | Wireframes et maquettes produits en desktop **et** mobile ; breakpoints gérés dans `styles.css` (montrer un exemple). |
| « Comment le besoin client a-t-il été recueilli ? » | Cahier des charges + réunions avec la direction COAB (Cohabilis, BasiCompta) — documents dans `docs/`. |
