# Planning du stage — Jérémy Ferrier

> Document privé (hors AIDF). Stage : **23/11/2026 → 22/01/2027**.
> Amplitude : lundi–vendredi, **9h00–12h30** et **13h30–17h00**.
> Vacances : semaine du **25/12/2026 au 03/01/2027** inclus.
> Soutenance DWWM : à partir du **10/02/2027** (après la fin du stage).
>
> Projet : **COAB** — la V1 est à la fois le livrable jury et la V1 de
> l'association (mêmes fichiers, même code). On ne code que ce qui est
> dans le verrou `.aidf/docs/versions/V1.md`.
>
> Suivi réel : stage-tracker → espace COAB → onglet **Planning**
> (prévu vs réel, activités liées, preuves).

## Rappels de contrainte

- Une seule version à la fois : **V1 uniquement** jusqu'au feu vert.
- Réunions du **vendredi 27/11** : 9h30 COAB+Cohabilis, 14h30 COAB+BasiCompta.
- 23/11 : déjà travaillé (finalisation docs + maquettes).
- Hiérarchie du temps : **jury > COAB**. Si V1 déborde, on coupe les
  éléments non essentiels du verrou (témoignages complexes, carrousel
  partenaires avancé) — jamais le socle (vitrine + formulaire + admin).
- **ADR-028 (26/11)** : V1 = fondation structurelle complète — auth
  multi-rôles + tous les espaces en squelettes + CRUD de base +
  schéma 17 tables. Périmètre élargi → arbitrer l'avancement réel
  semaine par semaine ; les espaces squelettes peuvent être créés
  « en largeur » (routes + vues vides) tôt, le CRUD rempli ensuite.

---

## Semaine 1 — 23/11 → 27/11 : boucler la conception, lancer le code

| Jour | Matin (9h–12h30) | Après-midi (13h30–17h) | Livrable / note |
|---|---|---|---|
| Lun 23/11 | ✅ FAIT — docs AIDF, mockups, wireframes, versions V1–V5 | ✅ FAIT — injection AIDF 0.4.0 + npm | Terminer la relecture des verrous V1 |
| Mar 24/11 | Schéma `schema_coab.sql` PostgreSQL (depuis le CDC + BACKEND.md) | Exécuter le schéma sur Neon + `php artisan` squelette MVC COAB (config/, controllers/, models/, views/) | Schéma en base + squelette qui répond |
| Mer 25/11 | Reproduire les UC V1 dans StarUML (diagramme de cas d'utilisation) | Préparer l'architecture technique : front controller, routing, partials, tokens CSS charte | Diagramme UC + arborescence validée |
| Jeu 26/11 | **Journée conception jury** : diagramme UC StarUML (vision V1→V5, code couleur) — report depuis `UML.md` §1 / `USECASES.md` | MCD par version (depuis `MCD-MLD.md`) + dictionnaire des données (`DATA-DICTIONARY.md`) — dessin main pour l'oral | Dossier conception UC + MCD + dictionnaire prêt à dessiner |
| Ven 27/11 | **Réunion 9h30 COAB + Cohabilis** → notables : contrats, données partagées | **Réunion 14h30 COAB + BasiCompta** → notables : exports comptables | Compte-rendu dans DECISIONS.md (ADR si impact) ; sinon code V1 |

## Semaine 2 — 30/11 → 04/12 : front vitrine complet

| Jour | Matin | Après-midi | Livrable / note |
|---|---|---|---|
| Lun 30/11 | Composants réutilisables : header, toolbar, bouton flottant, breadcrumb | Page contact + page 404 | Premiers composants PHP/CSS |
| Mar 01/12 | Formulaire pré-candidature : 3 parcours (senior / junior / prescripteur) | Validation côté serveur + messages d'erreur + consentement RGPD | Formulaire fonctionnel → table `demandes` |
| Mer 02/12 | Pages légales : mentions légales, confidentialité, accessibilité, plan du site | Emails de notification (service SMTP) + page confirmations | Parcours complet testable |
| Jeu 03/12 | Simulateur financier (JS vanilla) + section témoignages | Accessibilité : focus visible, contrastes, `prefers-reduced-motion`, navigation clavier | Audit rapide RGAA maison |
| Ven 04/12 | Revue V1 front : toutes les sections, responsive mobile | Commit + point d'étape : ce qui reste pour le back-office | Vitrine ~finie |

## Semaine 3 — 07/12 → 11/12 : back-office socle

| Jour | Matin | Après-midi | Livrable / note |
|---|---|---|---|
| Lun 07/12 | Auth admin : composant réutilisable (login, session, Argon2id) | Dashboard demandes : liste, filtres, statuts | Login + liste demandes |
| Mar 08/12 | Qualification d'une demande (statut, notes internes) | Saisie assistée : formulaire admin pour déposer une demande au nom d'un usager | Workflow demande complet |
| Mer 09/12 | Paramètres SMTP en back-office (champs, test d'envoi) | Notifications email réelles sur nouvelle demande | Emails partent vraiment |
| Jeu 10/12 | Sécurité : revue SECURITY.md vs code (CSRF, XSS, injections, rate-limit login) | Corrections + tests | Checklist sécurité cochée |
| Ven 11/12 | Recette croisée : parcours public + admin de bout en bout | Liste des trous → arbitrages avec TO | V1 fonctionnelle en local |

## Semaine 4 — 14/12 → 18/12 : recette + préparation jury

| Jour | Matin | Après-midi | Livrable / note |
|---|---|---|---|
| Lun 14/12 | Mise en ligne Render + Neon (config prod, variables d'env) | Test du site en ligne + corrections | V1 accessible en production |
| Mar 15/12 | Jeu de données de démo (3 demandes fictives) pour le jury | Parcours jury répété : accueil → formulaire → admin | Démo rodée |
| Mer 16/12 | Rédaction : note de synthèse technique (ce qui est prouvé : Neon, PDO, sessions, emails) | Schéma BDD + diagramme pour le jury | Support technique prêt |
| Jeu 17/12 | Slides/outline présentation jury (problème → solution → V1 → suite V2–V5) | Répétition orale chronométrée | Présentation ~15 min rodée |
| Ven 18/12 | Corrections finales V1 + freeze du code | Point COAB : retours sur la vitrine | Code figé pour les vacances |

## Semaine 5 — 21/12 → 25/12 : buffer + transition

| Jour | Matin | Après-midi | Livrable / note |
|---|---|---|---|
| Lun 21/12 | Dernières retouches V1 + documentation développeur (README projet) | Export/backup base Neon + repo propre | Tout est sauvegardé |
| Mar 22/12 | Préparation du dossier jury : mémoire/DP (état d'avancement) | Relecture des documents AIDF (statuts VALIDATED) | Dossier jury à jour |
| Mer 23/12 | Tests finaux + parcours complet chronométré | Bilan personnel de mi-stage (ce qui a marché / pas) | Bilan dans CHANGELOG.md |
| Jeu 24/12 | **Jour light** — relecture, repos, préparation mentale | — | — |
| Ven 25/12 | **VACANCES** | | |

## Vacances — 28/12 → 03/01 : stage suspendu

| Jour | Statut |
|---|---|
| Lun 28/12 → Jeu 31/12 | Vacances |
| Ven 01/01 | Vacances |
| Sam 02/01, Dim 03/01 | Week-end |

## Semaine 6 — 04/01 → 08/01 : V1 finale + préparation soutenance

| Jour | Matin | Après-midi | Livrable / note |
|---|---|---|---|
| Lun 04/01 | Reprise : vérification que tout tourne encore (site, admin, emails) | Corrections post-retour | V1 stable confirmée |
| Mar 05/01 | Revue du code pour la soutenance : savoir expliquer CHAQUE fichier touché | Q/R technique : prepared statements, sessions, hash Argon2id, pourquoi pas de framework | Capacité de défense vérifiée |
| Mer 06/01 | Avancer le dossier mémoire/DP (rédaction) | Compléter la documentation technique pour le jury | Dossier ~complet |
| Jeu 07/01 | Préparer les questions pièges (limites V1, sécurité, pourquoi ce stack) | Répétition soutenance complète chronométrée | Soutenance rodée |
| Ven 08/01 | Ajustements finaux présentation | Check-list finale jury : code + docs + démo + oral | Prêt pour le jury |

## Semaine 7 — 11/01 → 15/01 : frontière jury / COAB V2

| Jour | Matin | Après-midi | Livrable / note |
|---|---|---|---|
| Lun 11/01 | **Point d'étape jury si planifié** — sinon : finition V1 | Selon résultat : soit correctifs V1, soit démarrage V2 | V1 close côté jury |
| Mar 12/01 | Démarrage V2 : auth par rôle (composant réutilisable, moteur de rôles) | Espaces membres : squelette senior/junior/HTH/prescripteur | Fondations V2 |
| Mer 13/01 | Module partenaires : CRUD back-office + upload logo → WebP | Carrousel partenaires branché sur les vraies données | Partenaires gérés |
| Jeu 14/01 | Suivi mensuel MACIF : structure questionnaire + compteur HTH | Intégrations : structure connecteurs CRM/ERP/HelloAsso (lecture) | Moteurs V2 amorcés |
| Ven 15/01 | Revue V2 + point d'avancement COAB | Plan V3–V5 mis à jour si besoin | V2 en bonne voie |

## Semaine 8 — 18/01 → 22/01 : clôture du stage

| Jour | Matin | Après-midi | Livrable / note |
|---|---|---|---|
| Lun 18/01 | Finalisation V2 (selon avancement réel) | Documentation V2 dans les verrous | V2 documentée |
| Mar 19/01 | Tests + recette V2 | Corrections | V2 candidate |
| Mer 20/01 | Rédaction bilan de stage + rapport final | Mise à jour PLAN.md / CHANGELOG.md | Traçabilité complète |
| Jeu 21/01 | Dernière revue code + docs | Préparation passation (README, .env.example, guides) | Projet transmissible |
| Ven 22/01 | **FIN DU STAGE** — point final avec l'encadrant | Remise des documents jury restants | Stage clos |

## Après le stage — à partir du 10/02/2027 : soutenance

| Période | Contenu |
|---|---|
| 25/01 → 09/02 | Finitions dossier (mémoire, DP, slides), répétitions |
| À partir du 10/02 | Soutenance DWWM — V1 = le code COAB défendu |
| Après soutenance | Reprise V2 → V5 selon les verrous |

---

## Comment utiliser ce planning

1. Le matin : cocher les tâches dans **stage-tracker → Planning** au fur et
   à mesure (le réel vs prévu est calculé automatiquement).
2. Toute tâche terminée peut générer une **activité** liée (depuis la page
   Planning) puis une **preuve** (capture, doc, commit) — c'est la
   traçabilité jury.
3. Si une semaine déborde : décaler, ne jamais élargir le périmètre V1.
4. Réunions COAB = demi-journées : ne pas planifier de gros chantiers
   ces jours-là.
