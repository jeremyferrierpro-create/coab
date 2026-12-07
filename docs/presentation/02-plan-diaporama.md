# Plan du diaporama — Présentation jury DWWM

> Référentiel : le projet étant réalisé **pendant la formation / stage**,
> suivre le plan « projet réalisé pendant la formation » du référentiel,
> enrichi des éléments du tableau fil rouge (sécurité, jeu d'essai, veille).
> Durée indicative : **10–12 minutes** de présentation + questions.

---

## Structure conseillée (~15–18 diapositives)

### 1. Introduction (2 diapositives)

| Diapo | Contenu |
|---|---|
| 1 | **Titre** : COAB — Refonte du site vitrine et espace de gestion. Nom, formation, date. |
| 2 | **Sommaire** : contexte → expression des besoins → conception → réalisations front → back → sécurité → déploiement → conclusion. |

### 2. Contexte & expression des besoins (3 diapositives)

| Diapo | Contenu | Preuve à montrer |
|---|---|---|
| 3 | L'association COAB : cohabitation intergénérationnelle solidaire en Ariège (CIS, HTH, CTS). Publics : seniors 60+, jeunes 18–30, prescripteurs. | Logo, organigramme simplifié, taille de l'équipe |
| 4 | **Expression des besoins** : objectifs (vitrotique + recueil des pré-candidatures + suivi interne) et limites du projet (périmètre V1). | Extrait du cahier des charges (`docs/conception_web/Cahier des charges COAB V1.pdf`) |
| 5 | **Environnement technique** : HTML/CSS/JS vanilla, PHP MVC, PostgreSQL, hébergement (justifier le choix), outils (Figma, Draw.io). | Schéma d'architecture, arborescence projet |

### 3. Conception (3 diapositives)

| Diapo | Contenu |
|---|---|
| 6 | **Diagramme de cas d'utilisation** (extrait des 124 UC, code couleur V1→V5). Insister sur les UC couverts par le projet. |
| 7 | **Maquettes / wireframes** : 1–2 écrans clés (accueil, formulaire) desktop + mobile. Schéma de l'enchaînement des écrans. |
| 8 | **MCD / MLD** : schéma conceptuel (entités : Demande, Jeune, Accueillant, Bénévole, Binôme…) + dictionnaire des données. |

### 4. Réalisations front-end (3 diapositives)

| Diapo | Contenu |
|---|---|
| 9 | **Maquettes UI + captures** : interfaces réalisées, adaptation web et mobile. |
| 10 | **Code front statique** : extrait HTML/CSS significatif (tokens.css, responsive, accessibilité aria). |
| 11 | **Code front dynamique** : extrait JS (validation du formulaire, stepper, persistance brouillon localStorage), démo live du formulaire. |

### 5. Réalisations back-end (3 diapositives)

| Diapo | Contenu |
|---|---|
| 12 | **Base de données** : script de création (extrait), schéma physique, exemple de données. |
| 13 | **Composants métier** : extraits PHP (ex : contrôleur Demande, modèle, qualification d'une demande). |
| 14 | **Composants d'accès aux données** : requêtes SQL préparées, couche repository/modèle. |

### 6. Sécurité, tests, déploiement (3 diapositives)

| Diapo | Contenu |
|---|---|
| 15 | **Éléments de sécurité** : hashage Argon2id, CSRF, anti-XSS, injection SQL, rate-limit login, RGPD/consentement. |
| 16 | **Jeu d'essai** : fonctionnalité la plus représentative (ex : soumission + qualification d'une demande) — données en entrée, attendues, obtenues, analyse des écarts. |
| 17 | **Veille sécurité** (1–2 diapos) : vulnérabilités étudiées (OWASP), failles trouvées/corrigées pendant le projet. |
| 18 | **Déploiement** : URL de production, config serveur, `.env`, sauvegardes. Screenshots du site en ligne. |

### 7. Conclusion (1–2 diapositives)

| Diapo | Contenu |
|---|---|
| 19 | **Synthèse** : compétences mises en œuvre, satisfactions et difficultés rencontrées. |
| 20 | **Questions / merci**. |

---

## Conseils de présentation

- **Démonstration live** : préparer un parcours cliquable (formulaire →
  back-office → demande qualifiée) + captures d'écran en secours.
- **Argumenter les choix** : pour chaque extrait de code, être prêt à
  répondre « pourquoi ce choix ? » (le référentiel l'exige explicitement,
  y compris pour la sécurité).
- **Vocabulaire** : privilégier les termes du référentiel (« composant
  métier », « composant d'accès aux données », « jeu d'essai », « veille »).
- **Anglais** : le pitch final en anglais est exigé par le tableau fil
  rouge — s'entraîner à présenter les 3 diapositives clés en 60–90 s.
- **Matériel** : diaporama unique « diaporama de projet » (un seul support
  pour l'ensemble des projets, imprimé du dossier consulté par le jury
  **avant** la présentation).
