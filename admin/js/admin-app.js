(() => {
      "use strict";

      /* ======================================================================
         1. COUCHE DE PERSISTANCE (transition) & MODE DÉMONSTRATION
         ----------------------------------------------------------------------
         Le bureau est actuellement persisté en localStorage via le point
         d'entrée unique `loadState()` / `persist()`. Lors de la migration MVC,
         ce bloc sera remplacé par des appels `fetch()` vers l'API PHP
         (src/Controllers/Admin/*) sans toucher au reste du code.

         - Sans paramètre d'URL : état de production vide (aucune donnée
           fictive injectée).
         - Avec `?demo=1` : charge le jeu de données 100 % fictives (seedState)
           pour les démonstrations et les tests.
         ====================================================================== */
      const DEMO_MODE = new URLSearchParams(window.location.search).has("demo");
      const STORAGE_KEY = "coab_admin_state_v1";
      const LEGACY_KEY = "coab_admin_workspace_demo_v1";

      // Les 10 applications cœur du bureau — ordre = pôles du dock
      // (Quotidien · Terrain · Pilotage) pour un regroupement visuel par défaut.
      const APPS_CATALOG = [
        { id: "accueil", title: "Accueil & Pilotage", short: "Accueil" },
        { id: "crm", title: "CRM, Bénéficiaires & Orientations", short: "CRM & Dossiers" },
        { id: "suivis", title: "Suivis & Rendez-vous", short: "Suivis & Contrats" },
        { id: "agenda", title: "Agenda, Tâches & Journal", short: "Agenda & Journal" },
        { id: "satisfaction", title: "Satisfaction & Campagnes", short: "Satisfaction" },
        { id: "evenements", title: "Événements & Inscriptions", short: "Événements" },
        { id: "partenaires", title: "Partenaires & Prescripteurs", short: "Partenaires" },
        { id: "erp", title: "ERP, Adhésions, Frais & Notes de frais", short: "ERP & Frais" },
        { id: "financeurs", title: "Financeurs & Bilans", short: "Financeurs" },
        { id: "parametres", title: "Paramètres, Habilitations & RGPD", short: "Paramètres" }
      ];

      const appIcons = {
        accueil: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10.5 9-7 9 7"></path><path d="M5.5 9.5V21h13V9.5"></path><path d="M9 21v-7h6v7"></path></svg>`,
        crm: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"></circle><path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20"></path><circle cx="18" cy="9" r="2.3"></circle><path d="M16.5 15.8a4.2 4.2 0 0 1 4 4.2"></path></svg>`,
        erp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 10h18M8 15h4"></path><circle cx="17" cy="14" r="2"></circle></svg>`,
        suivis: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"></rect><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 14h7M8.5 18h4"></path></svg>`,
        satisfaction: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M8 14s1.3 2 4 2 4-2 4-2M9 9h.01M15 9h.01"></path></svg>`,
        evenements: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h6"></path></svg>`,
        partenaires: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 12 2.2 2.2a2 2 0 0 0 2.8 0l2-2M7 8l3-3 3 2 2-1 4 4-3 3M5 10 3 12l4 4 2-2M19 10l2 2-4 4-2-2"></path></svg>`,
        financeurs: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path></svg>`,
        agenda: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h13v17H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"></path><path d="M8 8h7M8 12h7M8 16h5"></path></svg>`,
        parametres: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"></path><circle cx="9" cy="6" r="2" fill="currentColor"></circle><circle cx="15" cy="12" r="2" fill="currentColor"></circle><circle cx="7" cy="18" r="2" fill="currentColor"></circle></svg>`
      };

      // 3 pôles métier du dock, séparés par un fin trait vertical :
      // Quotidien (pilotage de la semaine) · Terrain (actions de proximité) · Pilotage (gestion).
      const DOCK_POLES = {
        accueil: "quotidien", crm: "quotidien", suivis: "quotidien", agenda: "quotidien",
        satisfaction: "terrain", evenements: "terrain", partenaires: "terrain",
        erp: "pilotage", financeurs: "pilotage", parametres: "pilotage"
      };
      const DOCK_POLE_LABELS = { quotidien: "Quotidien", terrain: "Terrain", pilotage: "Pilotage" };

      // Libellés courts et couleurs de tuiles du dock (maquette audit « Après ») :
      // explicites pour tous les publics, un code couleur COAB par application.
      const DOCK_LABELS = {
        accueil: "Accueil", crm: "CRM", suivis: "Suivis", agenda: "Agenda",
        satisfaction: "Satisf.", evenements: "Événem.", partenaires: "Parten.",
        erp: "ERP", financeurs: "Bilans", parametres: "Param."
      };
      const DOCK_COLORS = {
        accueil: "#5f40b9", crm: "#f85c48", suivis: "#0d9092", agenda: "#0d9092",
        satisfaction: "#0d9092", evenements: "#f85c48", partenaires: "#5b3fb5",
        erp: "#5b3fb5", financeurs: "#5b3fb5", parametres: "#2b2a2f"
      };
      // Résumé métier d'une ligne par application (source : docs/administration,
      // architecture des 10 applications) — affiché dans la vue « Activités ».
      const APP_BLURBS = {
        accueil: "Tableau de bord : alertes du jour, tâches et indicateurs K01–K19 sur période libre",
        crm: "Fiches bénéficiaires, orientations prescripteurs et import/export CRM externe",
        erp: "Adhésions, écritures comptables, frais de suivi et notes de frais",
        suivis: "Binômes, 10 rendez-vous du parcours, signatures et états des lieux",
        satisfaction: "Campagnes semestrielles hébergeur / hébergé et taux de satisfaction",
        evenements: "Ateliers et actions collectives, inscription publique et mode tablette",
        partenaires: "Annuaire des structures, conventions et relances partenaires",
        financeurs: "Conventions, indicateurs exigés K01–K19 et bilans exportables",
        agenda: "Tâches reportées automatiquement, point hebdo et journal d'équipe",
        parametres: "Comptes, habilitations fines, trames, modèles et conformité RGPD"
      };

      /* ======================================================================
         2. RÉFÉRENTIELS MÉTIER — SOURCE : js/referentiels.js
         ----------------------------------------------------------------------
         Données extraites du classeur « Suivi terrain.xlsx » (onglets
         Financements, Trames & réglages, Modèles). Ne pas dupliquer ces
         informations dans le code : les modifier dans referentiels.js ou
         via l'app Paramètres de l'admin.
         ====================================================================== */
      const REFERENTIELS = window.COAB_REFERENTIELS || {
        reglages: {}, trames: {}, modeles: {}, referentiels: [],
        periodes: {}, indicateurs: {}, financements: []
      };

      // Les 10 types de rendez-vous du parcours (ordre = enchaînement métier).
      // code = code_formulaire des trames ; label = libellé de l'onglet Trames.
      const RDV_TYPES = [
        ["DIAGNOSTIC_SENIOR", "Diagnostic senior (1re visite à domicile)"],
        ["ENTRETIEN_JEUNE", "Entretien préalable jeune (éligibilité)"],
        ["RENCONTRE_PRESENTATION", "Rencontre de présentation (mise en relation)"],
        ["SIGNATURE_CONTRAT", "Signature du contrat et de la charte"],
        ["INSTALLATION_EDL", "Installation et état des lieux d'entrée"],
        ["SUIVI_MENSUEL", "Visite de suivi (mensuelle)"],
        ["SUIVI_SATISFACTION", "Visite de suivi + satisfaction (semestrielle)"],
        ["MEDIATION", "Médiation"],
        ["FIN_COHABITATION", "Fin de cohabitation et état des lieux de sortie"],
        ["APPEL_ECHANGE", "Appel ou échange"]
      ];
      const RDV_LABELS = Object.fromEntries(RDV_TYPES);

      // Périodes des référentiels (onglet « Trames & réglages » / Financements
      // du classeur Suivi terrain) : sert à associer une cible à l'année de fin
      // de période pour l'affichage « Cible AAAA ».
      const REFERENTIEL_PERIODS = REFERENTIELS.periodes || {};

      // K01–K19 officiel : label, contexte convention et cibles par référentiel
      // (Macif 2026/2027/2028/2029, CAF, CDD Pedro, dates libres).
      const INDICATORS_K = Object.keys(REFERENTIELS.indicateurs || {}).sort().map((code) => {
        const it = REFERENTIELS.indicateurs[code];
        const targets = {};
        Object.entries(it.cibles || {}).forEach(([ref, val]) => {
          const fin = (REFERENTIEL_PERIODS[ref] || {}).fin;
          const year = fin ? Number(fin.slice(0, 4)) : null;
          if (year) targets[year] = val;
        });
        return { code, label: it.label || code, contexte: it.contexte || "", cibles: it.cibles || {}, targets };
      });

      // Correspondance format du classeur → type de champ du formulaire admin.
      const TRAME_FORMAT_MAP = {
        "texte": "text",
        "texte long": "textarea",
        "nombre": "number",
        "date": "date",
        "liste": "select",
        "note 1-5": "rating",
        "fiche personne": "person_ref"
      };

      // Trames des 10 types de rendez-vous (onglet « Trames & réglages »).
      // `double_saisie` = question posée séparément au senior et au jeune
      // (réponses stockées sous reponses[cle] = { senior, jeune }).
      function defaultTrames() {
        const out = [];
        RDV_TYPES.forEach(([code, label]) => {
          const questions = (REFERENTIELS.trames && REFERENTIELS.trames[label]) || [];
          questions.forEach((q, i) => {
            const typeChamp = TRAME_FORMAT_MAP[q.format] || "text";
            out.push({
              id: `TR-${code}-${String(i + 1).padStart(2, "0")}`,
              code_formulaire: code,
              libelle_type: label,
              section: q.section || "",
              ordre_affichage: Number(q.ordre) || i + 1,
              cle_champ: q.cle || `champ_${i + 1}`,
              libelle: q.question || q.cle || "",
              type_champ: typeChamp,
              format_brut: q.format || "",
              options_json: typeChamp === "select" ? (q.options || []) : null,
              double_saisie: q.senior_jeune === "Oui",
              obligatoire: Boolean(q.obligatoire),
              aide: q.aide || "",
              actif: true
            });
          });
        });
        return out;
      }

      // Modèles de documents (onglet « Modèles ») : blocs Titre / Section /
      // Texte / Signature / Tableau / Objet assemblés en un template {{vars}}.
      const MODELE_DEFS = [
        ["CONTRAT", "Contrat", "Contrat de cohabitation intergénérationnelle solidaire"],
        ["CHARTE", "Charte", "Charte de cohabitation COAB"],
        ["EDL", "État des lieux", "État des lieux (entrée / sortie)"],
        ["RECU_SUIVI", "Reçu frais de suivi", "Reçu / quittance de frais de suivi"],
        ["MAIL_DOCS", "Mail documents signés", "Mail d'envoi des documents signés"],
        ["MAIL_RECU", "Mail reçu", "Mail d'envoi du reçu"]
      ];

      function defaultModelesDocuments() {
        return MODELE_DEFS.map(([code, nom, titre]) => {
          const blocks = (REFERENTIELS.modeles && REFERENTIELS.modeles[nom]) || [];
          const contenu = blocks.map((b) => {
            if (b.style === "Titre") return b.texte;
            if (b.style === "Section") return `\n== ${b.texte} ==\n`;
            if (b.style === "Signature") return `\n\n${b.texte}\n____________________\n`;
            if (b.style === "Tableau") return "\n\n{{TABLEAU}}\n\n";
            if (b.style === "Objet") return `Objet : ${b.texte}`;
            return b.texte;
          }).join("\n\n");
          return {
            id: `MOD-${code}`,
            code_modele: code,
            titre,
            canal: code.startsWith("MAIL") ? "EMAIL_DRAFT" : "PDF",
            contenu_template: contenu
          };
        });
      }


      /* ======================================================================
         3. UTILITAIRES DE SEMAINE ISO (POUR REPORT AUTO DES TÂCHES)
         ====================================================================== */
      function getIsoWeekCode(dateObj = new Date()) {
        const d = new Date(Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate()));
        const dayNum = d.getUTCDay() || 7;
        d.setUTCDate(d.getUTCDate() + 4 - dayNum);
        const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
        const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
        return `${d.getUTCFullYear()}-S${String(weekNo).padStart(2, "0")}`;
      }

      function weekDiff(olderWeek, currentWeek) {
        const parse = (code) => {
          const m = String(code || "").match(/^(\d{4})-S(\d{2})$/);
          return m ? Number(m[1]) * 52 + Number(m[2]) : null;
        };
        const a = parse(olderWeek);
        const b = parse(currentWeek);
        return (a !== null && b !== null) ? b - a : 0;
      }

      /* ======================================================================
         4. JEU DE DONNÉES INITIAL COMPLET (100 % FICTIF)
         ====================================================================== */
      function seedState() {
        const currentWeek = getIsoWeekCode();
        const prevWeekNum = Math.max(1, Number(currentWeek.slice(-2)) - 1);
        const prevWeek = `${currentWeek.slice(0, 4)}-S${String(prevWeekNum).padStart(2, "0")}`;

        return {
          version: 5,
          utilisateurs: [
            {
              id: "USR-ADMIN-01",
              email: "president@coab-demo.invalid",
              nom_complet: "Théo (Président Démo)",
              role: "admin",
              partenaire_id: "",
              actif: true
            },
            {
              id: "USR-BENEV-01",
              email: "benevole@coab-demo.invalid",
              nom_complet: "Bénévole Terrain Démo",
              role: "membre_habilite",
              partenaire_id: "",
              actif: true
            },
            {
              id: "USR-SAL-01",
              email: "salarie@coab-demo.invalid",
              nom_complet: "Salarié·e Coordination Démo",
              role: "membre_habilite",
              partenaire_id: "",
              actif: true
            },
            {
              id: "USR-PRESC-01",
              email: "mission-locale@coab-demo.invalid",
              nom_complet: "Valérie (Mission Locale Démo)",
              role: "prescripteur",
              partenaire_id: "PAR-DEMO-01",
              actif: true
            }
          ],
          habilitations_utilisateur: [
            // Bénévole terrain : accès ciblé sur ses binômes, suivis, événements, agenda
            { utilisateur_id: "USR-BENEV-01", module_code: "crm", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "affecte" },
            { utilisateur_id: "USR-BENEV-01", module_code: "suivis", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "affecte" },
            { utilisateur_id: "USR-BENEV-01", module_code: "satisfaction", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "affecte" },
            { utilisateur_id: "USR-BENEV-01", module_code: "evenements", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "tout" },
            { utilisateur_id: "USR-BENEV-01", module_code: "agenda", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "affecte" },
            { utilisateur_id: "USR-BENEV-01", module_code: "erp", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "affecte" },

            // Salarié·e coordination : accès terrain étendu
            { utilisateur_id: "USR-SAL-01", module_code: "crm", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "tout" },
            { utilisateur_id: "USR-SAL-01", module_code: "erp", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "tout" },
            { utilisateur_id: "USR-SAL-01", module_code: "suivis", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "tout" },
            { utilisateur_id: "USR-SAL-01", module_code: "satisfaction", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "tout" },
            { utilisateur_id: "USR-SAL-01", module_code: "evenements", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "tout" },
            { utilisateur_id: "USR-SAL-01", module_code: "partenaires", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "tout" },
            { utilisateur_id: "USR-SAL-01", module_code: "agenda", peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "tout" }
          ],
          partenaires: [
            {
              id: "PAR-DEMO-01",
              nom_structure: "Mission Locale Ariège (Démo)",
              categorie: "Jeunesse",
              est_prescripteur: true,
              est_partenaire_operationnel: true,
              est_financeur: false,
              formalise: true,
              date_formalisation: "2026-02-13",
              contact_nom: "Valérie Démo",
              contact_fonction: "Conseillère insertion",
              email: "ml-demo@exemple.invalid",
              telephone: "0561000001",
              historique_notes: "Orientation régulière des jeunes vers CIS et HTH.",
              prochaine_action: "Point trimestriel de suivi des orientations",
              echeance_action: "2026-12-20",
              dernier_echange: "2026-11-28",
              rgpd_consentement: true
            },
            {
              id: "PAR-DEMO-02",
              nom_structure: "CLIC de Varilhes (Démo)",
              categorie: "Santé",
              est_prescripteur: true,
              est_partenaire_operationnel: true,
              est_financeur: false,
              formalise: true,
              date_formalisation: "2026-02-02",
              contact_nom: "Claire Démo",
              contact_fonction: "Coordinatrice CLIC",
              email: "clic-demo@exemple.invalid",
              telephone: "0561000002",
              historique_notes: "Repérage de seniors isolés autour de Varilhes et Foix.",
              prochaine_action: "Co-organiser réunion d'information janvier",
              echeance_action: "2026-12-10",
              dernier_echange: "2026-11-20",
              rgpd_consentement: true
            }
          ],
          personnes: [
            {
              id: "PER-SEN-01",
              reference_externe_crm: "COH-SEN-101",
              categorie_personne: "senior",
              dispositif: "CIS",
              prenom: "Jeanne",
              nom: "Exemple",
              date_naissance: "1954-04-12",
              genre: "Femme",
              adresse: "10 avenue de la Montagne",
              code_postal: "09000",
              commune: "Foix",
              telephone: "0600000011",
              email: "jeanne-demo@exemple.invalid",
              statut_dossier: "ADMISSIBLE",
              foyer_type: "Seul·e",
              gir: "GIR 6",
              niveau_isolement: 3,
              logement_conformite: "Chambre conforme",
              budget_max_mensuel: 0,
              mobilite: "Proche centre-ville et bus",
              projet_resume: "Souhaite une présence conviviale le soir.",
              donnees_specifiques: { statut_occupation: "Propriétaire", formule: "Solidaire" },
              rgpd_consentement: true,
              rgpd_consentement_date: "2026-11-20",
              date_conservation_limite: "2029-11-20"
            },
            {
              id: "PER-JEU-01",
              reference_externe_crm: "COH-JEU-201",
              categorie_personne: "jeune",
              dispositif: "CIS",
              prenom: "Camille",
              nom: "Exemple",
              date_naissance: "2004-09-18",
              genre: "Femme",
              adresse: "5 rue des Étudiants",
              code_postal: "09000",
              commune: "Foix",
              telephone: "0600000022",
              email: "camille-demo@exemple.invalid",
              statut_dossier: "EN_COHABITATION",
              foyer_type: "Individuel",
              gir: "",
              niveau_isolement: 1,
              logement_conformite: "",
              budget_max_mensuel: 150,
              mobilite: "À pied / vélo",
              projet_resume: "Étudiante en BTS à Foix, disponible le soir.",
              donnees_specifiques: { situation: "Étudiant·e", prise_en_charge: "CROUS" },
              rgpd_consentement: true,
              rgpd_consentement_date: "2026-11-25",
              date_conservation_limite: "2029-11-25"
            },
            {
              id: "PER-CTS-01",
              reference_externe_crm: "COH-CTS-301",
              categorie_personne: "adulte_30_plus_cts",
              dispositif: "CTS",
              prenom: "Alex",
              nom: "Exemple",
              date_naissance: "1983-06-10",
              genre: "Homme",
              adresse: "Hébergement temporaire",
              code_postal: "09100",
              commune: "Pamiers",
              telephone: "0600000033",
              email: "alex-demo@exemple.invalid",
              statut_dossier: "A_QUALIFIER",
              foyer_type: "Individuel",
              gir: "",
              niveau_isolement: 2,
              logement_conformite: "",
              budget_max_mensuel: 180,
              mobilite: "Voiture",
              projet_resume: "Formation professionnelle à Pamiers, orienté par services sociaux.",
              donnees_specifiques: { type_convention: "Bail mobilité" },
              rgpd_consentement: true,
              rgpd_consentement_date: "2026-11-28",
              date_conservation_limite: "2029-11-28"
            }
          ],
          orientations: [
            {
              id: "ORI-DEMO-01",
              prescripteur_utilisateur_id: "USR-PRESC-01",
              partenaire_id: "PAR-DEMO-01",
              categorie_personne: "jeune",
              dispositif: "HTH",
              urgence: "Urgente",
              identite_resume: "Samir Exemple (21 ans)",
              commune: "Pamiers",
              motif_orientation: "Apprenti en mécanique à Pamiers, recherche chambre temporaire 6 mois.",
              consentement_recueilli: true,
              statut_validation: "EN_ATTENTE",
              commentaire_admin: "",
              personne_id: "",
              date_orientation: "2026-12-01"
            }
          ],
          binomes: [
            {
              id: "BIN-DEMO-01",
              senior_id: "PER-SEN-01",
              jeune_id: "PER-JEU-01",
              referent_utilisateur_id: "USR-BENEV-01",
              partenaire_id: "PAR-DEMO-02",
              commune: "Foix",
              formule: "Solidaire",
              etape_courante: 5,
              statut: "EN_COURS",
              date_signature: "2026-11-28",
              date_debut: "2026-12-01",
              date_fin_prevue: "2027-06-30",
              date_fin_reelle: "",
              contrepartie_mensuelle: 100,
              charges_mensuelles: 25,
              frais_suivi_mensuels: 10,
              depot_garantie: 100,
              prochaine_visite: "2026-12-01", // Volontairement passée pour montrer l'alerte temps réel sur Accueil !
              commentaire: "Binôme actif sur Foix."
            }
          ],
          etapes_suivi: [
            {
              id: "SUIVI-DEMO-01",
              binome_id: "BIN-DEMO-01",
              personne_id: "PER-SEN-01",
              etape_numero: 5,
              rdv_code: "SUIVI_MENSUEL",
              type_rendez_vous: "Visite de suivi (mensuelle)",
              date_rendez_vous: "2026-11-29",
              intervenant_utilisateur_id: "USR-BENEV-01",
              duree_heures: 1,
              note_senior: 5,
              note_jeune: 5,
              mediation_requise: false,
              frais_suivi_a_jour: false, // Déclenche alerte frais dus sur Accueil !
              prochaine_visite: "2026-12-01",
              reponses: {
                presents: "Les deux (senior et jeune)",
                points_positifs_difficultes: "Très bonne entente quotidienne. Penser à régulariser les frais de suivi.",
                evolution_autonomie: "Améliorée",
                satisfaction_remplie: "Oui"
              }
            }
          ],
          trames_formulaires: defaultTrames(),
          modeles_documents: defaultModelesDocuments(),
          documents_signature: [
            {
              id: "DOC-DEMO-01",
              binome_id: "BIN-DEMO-01",
              modele_code: "CONTRAT_CIS",
              intitule: "Contrat CIS — Jeanne & Camille",
              jeton_signature: "SIG-DEMO-2026-01",
              statut_signature: "ENVOYE", // Déclenche alerte signature en attente !
              signe_le: "",
              contenu_rendu: "",
              lien_fichier: "https://coab-ariege.fr/signature/SIG-DEMO-2026-01"
            }
          ],
          campagnes_satisfaction: [
            { id: "CAMP-2026-S2", libelle: "S2 2026 (démo)", date_debut: "2026-10-01", date_fin: "2026-12-31", statut: "DIFFUSEE" }
          ],
          reponses_satisfaction: [
            {
              id: "SAT-DEMO-01",
              campagne_id: "CAMP-2026-S2",
              binome_id: "BIN-DEMO-01",
              role_repondant: "HEBERGEUR",
              date_reponse: "2026-12-02",
              satisfaction_globale: 5,
              relation_note: 5,
              charte_note: 5,
              accompagnement_note: 5,
              recommande: true,
              poursuivre: "Oui",
              reponses_detail: { isolement: "Moins seul·e", securite: 5, commentaire: "Très rassurant." }
            }
          ],
          evenements: [
            {
              id: "EVT-DEMO-01",
              titre: "Atelier convivial intergénérationnel (Démo)",
              type_evenement: "Atelier intergénérationnel",
              date_evenement: "2026-12-15",
              heure_debut: "14:30",
              heure_fin: "16:30",
              lieu: "Léo de Foix",
              commune: "Foix",
              places_prevues: 15,
              animateurs: "Théo, Bénévole Démo",
              jeton_public: "atelier-foix-demo",
              commentaires: "Ouvert aux seniors et jeunes du territoire.",
              partenaire_ids: ["PAR-DEMO-02"]
            }
          ],
          participants_evenement: [
            {
              id: "PART-DEMO-01",
              evenement_id: "EVT-DEMO-01",
              personne_id: "",
              date_inscription: "2026-12-02",
              nom_prenom: "Marie Exemple",
              categorie_public: "SENIOR",
              tranche_age: "60–74",
              commune: "Foix",
              telephone: "0600000099",
              email: "marie-demo@exemple.invalid",
              source_connaissance: "CLIC",
              souhaite_recontact: true,
              role_recontact: "Hébergeur·se",
              rgpd_consentement: true
            }
          ],
          conventions_financeurs: [
            {
              id: "FIN-MACIF-2026",
              partenaire_id: "",
              nom_financeur: "Fondation Macif (Convention 2026-2029)",
              dispositif_objet: "Cohabitations intergénérationnelles et ateliers collectifs",
              montant_accorde: 10000,
              periode_debut: "2026-08-01",
              periode_fin: "2027-07-01",
              indicateurs_demandes: ["K01", "K02", "K03", "K04", "K05", "K06", "K07", "K08", "K09", "K10", "K14"],
              reference_convention: "Convention Macif août 2026",
              actions_financees: "Cohabitations intergénérationnelles et actions collectives de repérage de publics",
              convention_document: "Convention Fondation Macif 2026-2029",
              notes: "Période glissante Macif."
            },
            {
              id: "FIN-CAF-2026",
              partenaire_id: "",
              nom_financeur: "CAF de l'Ariège",
              dispositif_objet: "Accompagnement jeunes et seniors",
              montant_accorde: 5000,
              periode_debut: "2026-07-01",
              periode_fin: "2027-06-01",
              indicateurs_demandes: ["K01", "K02", "K03", "K11", "K12"],
              reference_convention: "Accord du 03/07/2026",
              actions_financees: "Accompagnement de jeunes et de seniors en cohabitation",
              convention_document: "Accord CAF Ariège du 03/07/2026",
              notes: "Période glissante CAF."
            }
          ],
          ecritures_comptables: [
            {
              id: "CPT-DEMO-01",
              code_basicompta: "756-ADHESION",
              date_operation: "2026-11-28",
              type_flux: "RECETTE",
              categorie_compta: "ADHESION",
              montant: 20,
              statut_paiement: "PAYE_HELLOASSO",
              km_parcourus: "",
              bareme_km: "",
              personne_id: "PER-JEU-01",
              binome_id: "",
              utilisateur_id: "USR-ADMIN-01",
              libelle: "Adhésion annuelle Camille (HelloAsso démo)"
            },
            {
              id: "CPT-DEMO-02",
              code_basicompta: "706-SUIVI",
              date_operation: "2026-12-01",
              type_flux: "RECETTE",
              categorie_compta: "FRAIS_SUIVI",
              montant: 10,
              statut_paiement: "A_PERCEVOIR",
              km_parcourus: "",
              bareme_km: "",
              personne_id: "",
              binome_id: "BIN-DEMO-01",
              utilisateur_id: "USR-ADMIN-01",
              libelle: "Frais de suivi mensuels décembre — Binôme Foix"
            },
            {
              id: "CPT-DEMO-03",
              code_basicompta: "625-KM",
              date_operation: "2026-12-01",
              type_flux: "DEPENSE",
              categorie_compta: "NOTE_FRAIS_KM",
              montant: 18.40,
              statut_paiement: "EN_ATTENTE_VALIDATION",
              km_parcourus: 40,
              bareme_km: 0.46,
              personne_id: "",
              binome_id: "BIN-DEMO-01",
              utilisateur_id: "USR-BENEV-01",
              libelle: "Déplacement visite à domicile Foix ↔ Varilhes (40 km)"
            }
          ],
          taches_agenda: [
            {
              id: "TAC-DEMO-01",
              numero_ordre: 1,
              titre: "Relancer la signature du contrat CIS Foix",
              mission: "Suivi juridique",
              prochaine_action: "Appeler Jeanne et Camille pour signature",
              priorite: "Haute",
              semaine_prevue: prevWeek, // Report automatique vers la semaine en cours !
              statut: "A_FAIRE",
              fait_le: "",
              temps_estime_heures: 0.5,
              commentaire: "Planifiée la semaine dernière, reportée automatiquement.",
              lie_a_ref: "BIN-DEMO-01"
            },
            {
              id: "TAC-DEMO-02",
              numero_ordre: 2,
              titre: "Préparer les flyers de l'atelier du 15/12",
              mission: "Animation",
              prochaine_action: "Imprimer 30 exemplaires et tester le mode tablette",
              priorite: "Moyenne",
              semaine_prevue: currentWeek,
              statut: "EN_COURS",
              fait_le: "",
              temps_estime_heures: 1.5,
              commentaire: "",
              lie_a_ref: "EVT-DEMO-01"
            },
            {
              id: "TAC-DEMO-03",
              numero_ordre: 3,
              titre: "Préparer le dossier convention BasiCompta 2027",
              mission: "Administration",
              prochaine_action: "À planifier ultérieurement",
              priorite: "Basse",
              semaine_prevue: "", // Reste en Réserve !
              statut: "A_FAIRE",
              fait_le: "",
              temps_estime_heures: 2,
              commentaire: "En réserve (sans semaine).",
              lie_a_ref: ""
            }
          ],
          journaux_hebdo: [
            {
              id: "JRN-DEMO-01",
              semaine_iso: currentWeek,
              date_lundi: new Date().toISOString().slice(0, 10),
              auteur_utilisateur_id: "USR-BENEV-01",
              heures_travaillees: 4.5,
              energie_note: 4,
              charge_note: 3,
              ce_qui_a_marche: "Bon accueil lors de la visite de suivi à Foix.",
              ce_qui_a_bloque: "Signature du contrat encore en attente.",
              priorites_semaine_suivante: "Boucler l'atelier du 15/12 et régulariser les frais de suivi.",
              retour_president: "Merci pour le suivi rapide ! On fait le point vendredi.",
              decisions_engagements: "Valider la note de frais km dès réception du justificatif."
            }
          ],
          journal_audit_rgpd: [
            {
              id: "AUD-DEMO-01",
              utilisateur_id: "USR-ADMIN-01",
              action_type: "INIT_PROTOTYPE",
              entite: "systeme",
              entite_id: "V1",
              details: { message: "Initialisation du jeu de démonstration fictif" },
              created_at: new Date().toISOString()
            }
          ]
        };
      }

      /* ======================================================================
         4bis. ÉTAT DE PRODUCTION VIDE (aucune donnée fictive)
         ----------------------------------------------------------------------
         Structure identique à seedState() mais toutes les collections
         opérationnelles sont vides. Seuls les référentiels de configuration
         (trames de formulaires, modèles de documents) sont pré-remplis :
         ce sont des données métier, pas des simulations.
         ====================================================================== */
      function emptyState() {
        return {
          version: 5,
          utilisateurs: [],
          habilitations_utilisateur: [],
          partenaires: [],
          personnes: [],
          orientations: [],
          binomes: [],
          etapes_suivi: [],
          trames_formulaires: defaultTrames(),
          modeles_documents: defaultModelesDocuments(),
          documents_signature: [],
          campagnes_satisfaction: [],
          reponses_satisfaction: [],
          evenements: [],
          participants_evenement: [],
          conventions_financeurs: [],
          ecritures_comptables: [],
          taches_agenda: [],
          journaux_hebdo: [],
          journal_audit_rgpd: []
        };
      }

      function initialState() {
        return DEMO_MODE ? seedState() : emptyState();
      }

      /* ======================================================================
         5. CHARGEMENT, VALIDATION & PERSISTANCE LOCALE
         ====================================================================== */
      const COLLECTION_KEYS = [
        "utilisateurs", "habilitations_utilisateur", "partenaires", "personnes", "orientations",
        "binomes", "etapes_suivi", "trames_formulaires", "modeles_documents", "documents_signature",
        "campagnes_satisfaction", "reponses_satisfaction", "evenements", "participants_evenement",
        "conventions_financeurs", "ecritures_comptables", "taches_agenda", "journaux_hebdo", "journal_audit_rgpd"
      ];

      function validState(value) {
        return Boolean(
          value &&
          value.version === 5 &&
          COLLECTION_KEYS.every((k) => Array.isArray(value[k]))
        );
      }

      function migrateFromV4(oldState) {
        const base = seedState();
        // Préserver si besoin les anciens enregistrements v1..v4 sans perte silencieuse
        if (Array.isArray(oldState.dossiers)) {
          oldState.dossiers.forEach((d) => {
            if (!base.personnes.some((p) => p.id === d.id)) {
              base.personnes.push({
                id: d.id,
                reference_externe_crm: "",
                categorie_personne: d.kind === "Accueillant·e" ? "senior" : "jeune",
                dispositif: (d.profile && d.profile.dispositif) || "A_QUALIFIER",
                prenom: (d.profile && d.profile.firstName) || d.name || "Démo",
                nom: (d.profile && d.profile.lastName) || "",
                commune: d.city || "",
                statut_dossier: d.status || "A_QUALIFIER",
                donnees_specifiques: d.profile || {},
                rgpd_consentement: true
              });
            }
          });
        }
        return base;
      }

      let state = null;
      let storageIssue = "";

      // Fusionne les trames par défaut manquantes dans un état existant
      // (ex. INSCRIPTION_JEUNE ajoutée après la première sauvegarde locale).
      function ensureDefaultTrames(s) {
        const have = new Set((s.trames_formulaires || []).map((t) => t.id));
        const missing = defaultTrames().filter((t) => !have.has(t.id));
        if (missing.length) s.trames_formulaires = (s.trames_formulaires || []).concat(missing);
        return s;
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw !== null) {
            const parsed = JSON.parse(raw);
            if (!validState(parsed)) throw new Error("Format local v2 non reconnu.");
            return ensureDefaultTrames(parsed);
          }
          // La migration de l'ancien format démo (v1) n'a de sens qu'en mode ?demo=1.
          if (DEMO_MODE) {
            const legacyRaw = localStorage.getItem(LEGACY_KEY);
            if (legacyRaw !== null) {
              const oldParsed = JSON.parse(legacyRaw);
              const migrated = migrateFromV4(oldParsed);
              localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
              return migrated;
            }
          }
          return initialState();
        } catch (err) {
          storageIssue = `Impossible de lire le stockage local : ${err.message || "erreur"}`;
          return null;
        }
      }

      function addAuditLog(targetState, actionType, entite, entiteId, details) {
        targetState.journal_audit_rgpd.unshift({
          id: newId("AUD"),
          utilisateur_id: currentUser ? currentUser.id : "SYSTEM",
          action_type: actionType,
          entite,
          entite_id: entiteId || "",
          details: details || {},
          created_at: new Date().toISOString()
        });
      }

      /* ======================================================================
         6. RÉFÉRENCES DOM & VARIABLES D'ÉTAT UI
         ====================================================================== */
      const profileScreen = document.getElementById("profile-screen");
      const workspace = document.getElementById("workspace");
      const nav = document.getElementById("app-nav");
      const appView = document.getElementById("app-view");
      const notice = document.getElementById("notice");
      const storageError = document.getElementById("storage-error");
      const profileNameEl = document.getElementById("active-profile");
      const activeScopePill = document.getElementById("active-scope-pill");
      const panelUser = document.getElementById("panel-user");
      const panelCurrentApp = document.getElementById("panel-current-app");
      const switchButton = document.getElementById("switch-profile");
      const appWindow = document.getElementById("app-window");
      const dockHost = document.querySelector(".desk-sidebar");
      const desktopStatus = document.getElementById("desktop-status");
      const dockContextMenu = document.getElementById("dock-context-menu");
      const activitiesButton = document.getElementById("activities-btn");
      const appOverview = document.getElementById("app-overview");
      const appOverviewGrid = document.getElementById("app-overview-grid");
      const appOverviewSearch = document.getElementById("app-overview-search");
      const appOverviewEmpty = document.getElementById("app-overview-empty");

      const dockOrders = new Map();
      let contextApp = "";
      let draggedApp = "";
      let overviewOpen = false;
      let overviewCloseTimer = 0;

      let currentRole = null;       // "admin" | "membre_habilite" | "prescripteur"
      let currentUser = null;       // objet utilisateur courant
      let currentApp = "accueil";
      let activeTab = {};           // { [appId]: tabId }
      let searchFilters = {};       // { [appId]: query }
      let periodStart = `${new Date().getFullYear()}-01-01`;
      let periodEnd = `${new Date().getFullYear()}-12-31`;
      let selectedFundingId = "";
      let tabletEventId = "";
      let prefillSatisfactionBinomeId = "";
      let previewDocHtml = "";
      let selectedTrameCode = RDV_TYPES[0][0];
      let selectedCrmPersonId = "";
      let selectedPartenaireId = "";

      /* ======================================================================
         7. FONCTIONS UTILITAIRES GÉNÉRALES
         ====================================================================== */
      function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>"']/g, (c) => ({
          "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        }[c]));
      }

      function newId(prefix) {
        const suffix = window.crypto && typeof window.crypto.randomUUID === "function"
          ? window.crypto.randomUUID().slice(0, 8)
          : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        return `${prefix}-${suffix.toUpperCase()}`;
      }

      function displayDate(value) {
        if (!value) return "—";
        const d = new Date(`${value}T12:00:00`);
        return Number.isNaN(d.getTime()) ? escapeHtml(value) : d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
      }

      function announce(message, kind) {
        notice.className = kind ? `desk-alert desk-alert--${kind}` : "";
        notice.textContent = message;
        notice.hidden = !message;
      }

      function announceDesktop(message) {
        desktopStatus.textContent = message;
      }

      function showStorageError() {
        storageError.replaceChildren();
        if (storageIssue) {
          const p = document.createElement("p");
          p.textContent = storageIssue;
          const btn = document.createElement("button");
          btn.className = "desk-button desk-button--danger desk-button--small";
          btn.type = "button";
          btn.dataset.action = "recover-storage";
          btn.textContent = "Réinitialiser le jeu local de démo";
          storageError.append(p, btn);
        }
        storageError.hidden = !storageIssue;
        document.querySelectorAll("[data-demo-role]").forEach((b) => { b.disabled = Boolean(storageIssue); });
      }

      function persist(mutator, message, auditInfo) {
        if (!state || storageIssue) {
          announce("Enregistrement impossible : stockage local indisponible.", "error");
          return false;
        }
        const next = JSON.parse(JSON.stringify(state));
        try {
          mutator(next);
          if (auditInfo) {
            addAuditLog(next, auditInfo.action, auditInfo.entite, auditInfo.entite_id, auditInfo.details);
          }
          if (!validState(next)) throw new Error("Structure de données invalide.");
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
          state = next;
          announce(message, "success");
          renderApp(currentApp);
          return true;
        } catch (err) {
          announce(`Erreur d'enregistrement : ${err.message}`, "error");
          return false;
        }
      }

      function personFullName(id) {
        const p = state.personnes.find((x) => x.id === id);
        return p ? `${p.prenom} ${p.nom}`.trim() : "Personne inconnue";
      }

      function partnerFullName(id) {
        const p = state.partenaires.find((x) => x.id === id);
        return p ? p.nom_structure : "—";
      }

      function userFullName(id) {
        const u = state.utilisateurs.find((x) => x.id === id);
        return u ? u.nom_complet : "—";
      }

      function binomeLabel(id) {
        const b = state.binomes.find((x) => x.id === id);
        return b ? `${personFullName(b.senior_id)} + ${personFullName(b.jeune_id)} (${b.commune})` : "Binôme inconnu";
      }

      /* ======================================================================
         8. CONTRÔLE D'ACCÈS RBAC + ABAC LÉGER (DÉMO CLIENT)
         ====================================================================== */
      function getModulePermission(moduleCode) {
        if (!currentUser) return { peut_lire: false, peut_ecrire: false, peut_valider: false, perimetre: "affecte" };
        if (currentUser.role === "admin") {
          return { peut_lire: true, peut_ecrire: true, peut_valider: true, perimetre: "tout" };
        }
        if (currentUser.role === "prescripteur") {
          if (moduleCode === "accueil" || moduleCode === "crm") {
            return { peut_lire: true, peut_ecrire: true, peut_valider: false, perimetre: "propre_structure" };
          }
          return { peut_lire: false, peut_ecrire: false, peut_valider: false, perimetre: "propre_structure" };
        }
        if (moduleCode === "accueil") {
          return { peut_lire: true, peut_ecrire: false, peut_valider: false, perimetre: "affecte" };
        }
        if (moduleCode === "parametres" || moduleCode === "financeurs") {
          return { peut_lire: false, peut_ecrire: false, peut_valider: false, perimetre: "affecte" };
        }
        const found = state.habilitations_utilisateur.find(
          (h) => h.utilisateur_id === currentUser.id && h.module_code === moduleCode
        );
        return found || { peut_lire: false, peut_ecrire: false, peut_valider: false, perimetre: "affecte" };
      }

      function availableApps() {
        if (!currentUser) return [];
        return APPS_CATALOG.filter((app) => getModulePermission(app.id).peut_lire).map((app) => app.id);
      }

      function getAppTitle(appId) {
        if (currentRole === "prescripteur" && appId === "crm") return "Mes orientations";
        const item = APPS_CATALOG.find((a) => a.id === appId);
        return item ? item.short : appId;
      }

      function visibleBinomes() {
        const perm = getModulePermission("suivis");
        if (currentRole === "admin" || perm.perimetre === "tout") return state.binomes;
        return state.binomes.filter((b) => b.referent_utilisateur_id === currentUser.id);
      }

      /* ======================================================================
         9. MOTEUR DE CALCUL DES 19 INDICATEURS K01–K19 (PÉRIODES GLISSANTES)
         ====================================================================== */
      // Calcul des K01–K19 sur une période libre, selon les définitions de
      // l'onglet « Indicateurs suivi » du classeur « Suivi terrain ».
      function computeIndicators(start, end) {
        const inPeriod = (dateStr) => Boolean(dateStr && dateStr >= start && dateStr <= end);
        const rdvCode = (e) => e.rdv_code || "";
        const isRdv = (e, code) => rdvCode(e) === code;

        const activeBinomes = state.binomes.filter((b) => {
          if (!["EN_COURS", "MEDIATION", "TERMINE", "RUPTURE"].includes(b.statut)) return false;
          const bStart = b.date_debut || b.date_signature;
          const bEnd = b.date_fin_reelle || b.date_fin_prevue || "9999-12-31";
          return bStart && bStart <= end && bEnd >= start;
        });
        const signedBinomes = state.binomes.filter((b) => inPeriod(b.date_signature));

        const rdvList = state.etapes_suivi.filter((e) => inPeriod(e.date_rendez_vous));
        const countRdv = (code) => rdvList.filter((e) => isRdv(e, code)).length;

        // K04 : moyenne des visites de suivi mensuelles par binôme suivi
        const monthly = rdvList.filter((e) => isRdv(e, "SUIVI_MENSUEL"));
        const binomesSuivis = new Set(monthly.map((e) => e.binome_id).filter(Boolean));
        const k04 = binomesSuivis.size ? (monthly.length / binomesSuivis.size).toFixed(1) : "0";

        const campaigns = state.campagnes_satisfaction.filter((c) => ["DIFFUSEE", "CLOTUREE"].includes(c.statut) && c.date_debut <= end && c.date_fin >= start);
        const satisfactions = state.reponses_satisfaction.filter((r) => inPeriod(r.date_reponse));
        const countSat = (role) => satisfactions.filter((r) => r.role_repondant === role).length;
        const rateForRole = (role) => {
          const list = satisfactions.filter((r) => r.role_repondant === role);
          if (!list.length) return "Aucune réponse";
          const ok = list.filter((r) => Number(r.satisfaction_globale) >= 4).length;
          return `${Math.round((ok / list.length) * 100)} % (${ok}/${list.length})`;
        };

        // Événements : « action collective » = atelier intergénérationnel ou
        // événement explicitement flaggé (colonne « Action collective » du classeur).
        const isActionCollective = (ev) => ev.action_collective === true || ev.type_evenement === "Atelier intergénérationnel";
        const events = state.evenements.filter((ev) => inPeriod(ev.date_evenement));
        const actionEvents = events.filter(isActionCollective);
        const actionEventIds = new Set(actionEvents.map((ev) => ev.id));
        const participants = state.participants_evenement.filter((p) => actionEventIds.has(p.evenement_id));
        const workshops = actionEvents.filter((ev) => Number(ev.places_prevues) > 0);
        const avgParticipation = workshops.length
          ? `${Math.round((workshops.reduce((acc, ev) => {
              const count = participants.filter((p) => p.evenement_id === ev.id).length;
              return acc + (count / Number(ev.places_prevues));
            }, 0) / workshops.length) * 100)} %`
          : "N/A";

        const mobilizedPartnerIds = new Set();
        actionEvents.forEach((ev) => (ev.partenaire_ids || []).forEach((id) => mobilizedPartnerIds.add(id)));
        state.orientations.filter((o) => inPeriod(o.date_orientation)).forEach((o) => { if (o.partenaire_id) mobilizedPartnerIds.add(o.partenaire_id); });
        activeBinomes.forEach((b) => { if (b.partenaire_id) mobilizedPartnerIds.add(b.partenaire_id); });

        const formalPartners = state.partenaires.filter((p) => p.formalise && (!p.date_formalisation || p.date_formalisation <= end)).length;

        // K15 : personnes âgées sensibilisées = émargements « senior » des actions collectives
        const seniorsSensibilises = participants.filter((p) =>
          p.categorie_public === "SENIOR" || p.categorie_public === "Senior (60 ans et +)" || p.role_recontact === "Hébergeur·se"
        ).length;

        // K17 / K18 : premières rencontres de la période (1re fiche de la personne)
        const firstRdvByPersonne = {};
        rdvList.forEach((e) => {
          if (!e.personne_id) return;
          if (!firstRdvByPersonne[e.personne_id] || e.date_rendez_vous < firstRdvByPersonne[e.personne_id]) {
            firstRdvByPersonne[e.personne_id] = e.date_rendez_vous;
          }
        });
        const newPersons = state.personnes.filter((p) => firstRdvByPersonne[p.id] && inPeriod(firstRdvByPersonne[p.id]));
        const newSeniors = newPersons.filter((p) => p.categorie_personne === "senior").length;
        const newJeunes = newPersons.filter((p) => p.categorie_personne === "jeune").length;

        return {
          K01: String(signedBinomes.length),
          K02: String(new Set(activeBinomes.map((b) => b.jeune_id)).size),
          K03: String(new Set(activeBinomes.map((b) => b.senior_id)).size),
          K04: `${k04} / binôme (${monthly.length} suivi(s) · ${binomesSuivis.size} binôme(s))`,
          K05: String(campaigns.length),
          K06: String(countSat("HEBERGEUR")),
          K07: String(countSat("HEBERGE")),
          K08: rateForRole("HEBERGEUR"),
          K09: rateForRole("HEBERGE"),
          K10: String(actionEvents.length),
          K11: String(participants.length),
          K12: avgParticipation,
          K13: String(mobilizedPartnerIds.size),
          K14: String(formalPartners),
          K15: String(seniorsSensibilises),
          K16: String(countRdv("DIAGNOSTIC_SENIOR")),
          K17: String(newSeniors),
          K18: String(newJeunes),
          K19: String(countRdv("RENCONTRE_PRESENTATION"))
        };
      }

      /* ======================================================================
         10. EXPORTS CSV & EXCEL XML (.xls COMPATIBLE ZOHO CRM / BASICOMPTA)
         ====================================================================== */
      function downloadFile(filename, mimeType, content) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }

      function exportCsv(filename, rows) {
        const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
        const csv = "\ufeff" + rows.map((r) => r.map(cell).join(";")).join("\r\n");
        downloadFile(filename, "text/csv;charset=utf-8", csv);
      }

      // Export tableur ouvrable directement dans Excel / LibreOffice sans dépendance JS externe
      function exportExcelXml(filename, sheetName, rows) {
        const xmlEscape = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const xmlRows = rows.map((row) =>
          `<Row>${row.map((val) => `<Cell><Data ss:Type="String">${xmlEscape(val)}</Data></Cell>`).join("")}</Row>`
        ).join("");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Worksheet ss:Name="${xmlEscape(sheetName)}"><Table>${xmlRows}</Table></Worksheet>
</Workbook>`;
        downloadFile(filename, "application/vnd.ms-excel;charset=utf-8", xml);
      }

      /* ======================================================================
         11. RENDU DES 10 APPLICATIONS DU BUREAU
         ====================================================================== */
      // Contexte affiché en eyebrow : évite la répétition du nom d'application
      // déjà visible dans le panneau, la barre de fenêtre et le titre H1.
      function currentContextLabel() {
        if (!currentUser) return "Bureau COAB";
        const roleLabel = currentUser.role === "admin" ? "Administrateur" : currentUser.role === "membre_habilite" ? "Équipe habilitée" : "Prescripteur";
        const scope = currentUser.role === "admin" ? "Périmètre : Tout" : currentUser.role === "prescripteur" ? "Mes orientations" : "Périmètre : habilitations";
        return `${roleLabel} · ${scope}`;
      }

      function heading(title, lead, actionsHtml = "") {
        return `<header class="desk-content__header">
          <div>
            <p class="desk-eyebrow">${escapeHtml(currentContextLabel())}</p>
            <h1 id="app-title" class="desk-content__heading" tabindex="-1">${escapeHtml(title)}</h1>
            <p class="desk-content__lead">${escapeHtml(lead)}</p>
          </div>
          ${actionsHtml ? `<div class="record-actions" style="margin-top:0;">${actionsHtml}</div>` : ""}
        </header>`;
      }

      function renderTabs(appKey, tabs, defaultTab) {
        const current = activeTab[appKey] || defaultTab || tabs[0].id;
        return `<div class="desk-tabs" role="tablist">
          ${tabs.map((t) => `<button type="button" class="desk-tab" role="tab" aria-selected="${current === t.id ? "true" : "false"}" data-tab-app="${appKey}" data-tab-id="${t.id}">${escapeHtml(t.label)}</button>`).join("")}
        </div>`;
      }

      /* ----------------------------------------------------------------------
         APP 1 : ACCUEIL & PILOTAGE
         ---------------------------------------------------------------------- */
      // Mini-carte de pilotage : chiffre clé + libellé + action. Toute la carte
      // est cliquable vers l'application (data-open-app / data-open-tab).
      function miniCard({ label, value, hint = "", app = "", tab = "", tone = "info", badge = 0 }) {
        const badgeHtml = badge ? `<span class="desk-mini__badge" aria-hidden="true">${badge > 9 ? "9+" : badge}</span>` : "";
        const content = `${badgeHtml}<span class="desk-mini__label">${escapeHtml(label)}</span>
          <span class="desk-mini__value">${value}</span>
          ${hint ? `<span class="desk-mini__hint">${escapeHtml(hint)}</span>` : ""}`;
        const cls = `desk-mini desk-mini--${tone}`;
        if (!app) return `<div class="${cls}">${content}</div>`;
        return `<button type="button" class="${cls}" data-open-app="${escapeHtml(app)}"${tab ? ` data-open-tab="${escapeHtml(tab)}"` : ""}>${content}</button>`;
      }

      function renderAccueil() {
        const today = new Date().toISOString().slice(0, 10);
        const currentWeek = getIsoWeekCode();
        const perms = getModulePermission("accueil");

        const sameRoleUsers = state.utilisateurs.filter((u) => u.role === currentRole && u.actif);
        const switcherHtml = sameRoleUsers.length > 1
          ? `<div class="desk-form" style="margin-bottom:1rem;">
              <div class="desk-field"><label for="active-user-switch">Compte actif (${currentRole === "prescripteur" ? "Prescripteur" : "Équipe habilitée"})</label>
                <select id="active-user-switch" data-user-switch>${sameRoleUsers.map((u) => `<option value="${escapeHtml(u.id)}"${u.id === currentUser.id ? " selected" : ""}>${escapeHtml(u.nom_complet)} (${escapeHtml(u.email)})</option>`).join("")}</select>
              </div>
            </div>`
          : "";

        if (currentRole === "prescripteur") {
          const mine = state.orientations.filter((o) => o.prescripteur_utilisateur_id === currentUser.id);
          const enAttente = mine.filter((o) => o.statut_validation === "EN_ATTENTE").length;
          const validees = mine.filter((o) => o.statut_validation === "VALIDEE").length;
          const recentes = mine.slice(0, 4).map((o) => `
            <article class="desk-list-item${o.statut_validation === "EN_ATTENTE" ? " desk-list-item--pending" : ""}">
              <div class="desk-list-item__top">
                <strong>${escapeHtml(o.identite_resume)} <span class="desk-pill">${escapeHtml(o.dispositif)}</span></strong>
                <span class="desk-pill ${o.statut_validation === "VALIDEE" ? "desk-pill--teal" : "desk-pill--coral"}">${escapeHtml(o.statut_validation)}</span>
              </div>
              <p class="desk-meta">${escapeHtml(o.commune)} · ${displayDate(o.date_orientation)}</p>
              ${o.commentaire_admin ? `<p class="desk-note"><strong>Retour COAB :</strong> ${escapeHtml(o.commentaire_admin)}</p>` : ""}
            </article>`).join("");
          return `${heading("Accueil Prescripteur", `Déposez vos orientations vers COAB et suivez leur validation — ${displayDate(today)}.`)}${switcherHtml}
            <div class="desk-minis">
              ${miniCard({ label: "Mes orientations", value: mine.length, hint: "dossiers déposés", app: "crm", tab: "orientations", tone: "info" })}
              ${miniCard({ label: "En attente", value: enAttente, hint: "de validation COAB", app: "crm", tab: "orientations", tone: enAttente ? "warn" : "ok", badge: enAttente })}
              ${miniCard({ label: "Validées", value: validees, hint: "prises en charge", app: "crm", tab: "orientations", tone: "ok" })}
              ${miniCard({ label: "Action", value: "+ Déposer", hint: "nouvelle orientation", app: "crm", tab: "create", tone: "alert" })}
            </div>
            <div class="desk-grid" style="margin-bottom:1rem;">
              <article class="desk-card desk-card--teal">
                <div><h3>Comment ça marche</h3><p>Chaque orientation déposée arrive directement dans la file de validation de l'administrateur COAB. Vous êtes notifié ici dès qu'elle est examinée.</p></div>
              </article>
            </div>
            ${mine.length ? `<h2 style="margin:.2rem 0 .6rem;">Dernières orientations</h2><div class="desk-list">${recentes}</div>` : `<div class="desk-empty">Aucune orientation pour l'instant — utilisez « + Déposer » pour transmettre votre premier dossier.</div>`}`;
        }

        // Membre habilité (bénévole / salarié·e) : tableau de bord opérationnel
        // personnel, limité aux modules et au périmètre de ses habilitations.
        if (currentRole !== "admin") {
          return renderAccueilMembre(today, currentWeek, switcherHtml);
        }

        const myBinomes = visibleBinomes();
        const lateVisits = myBinomes.filter((b) => b.statut === "EN_COURS" && b.prochaine_visite && b.prochaine_visite < today);
        const feesDue = state.ecritures_comptables.filter((e) => e.categorie_compta === "FRAIS_SUIVI" && e.statut_paiement === "A_PERCEVOIR");
        const pendingSigs = state.documents_signature.filter((d) => ["BROUILLON", "ENVOYE", "SIGNE_PARTIEL"].includes(d.statut_signature));
        const pendingOrientations = state.orientations.filter((o) => o.statut_validation === "EN_ATTENTE");
        const latePartnerActions = state.partenaires.filter((p) => p.echeance_action && p.echeance_action < today);
        const lateTasks = state.taches_agenda.filter((t) => t.statut !== "FAIT" && t.semaine_prevue && t.semaine_prevue < currentWeek);

        const kpi = computeIndicators(periodStart, periodEnd);
        const kpiRows = INDICATORS_K.map((k) => `<tr>
          <td><strong>${escapeHtml(k.code)}</strong></td>
          <td>${escapeHtml(k.label)}</td>
          <td><strong>${escapeHtml(kpi[k.code] ?? "—")}</strong></td>
          <td>${escapeHtml(k.targets[2026] || "—")}</td>
        </tr>`).join("");

        const feesDueTotal = feesDue.reduce((s, e) => s + Number(e.montant || 0), 0);
        const demandesRecentes = (demandesSite || []).slice(0, 4).map((d) => `
          <article class="desk-list-item">
            <div class="desk-list-item__top">
              <strong>${escapeHtml(nomDemandeSite(d))}</strong>
              <span class="desk-pill">${escapeHtml(TYPE_DEMANDE_LABEL[d.type] || d.type)}</span>
            </div>
            <p class="desk-meta">${escapeHtml(d.reference || "")} · ${displayDate(d.date_reception)}</p>
            <div class="record-actions"><button class="desk-button desk-button--teal desk-button--small" type="button" data-open-app="crm" data-open-tab="candidature">Traiter</button></div>
          </article>`).join("");

        return `${heading("Accueil & Pilotage de l'association", `Vue d'ensemble du ${displayDate(today)} : alertes, demandes reçues et indicateurs K01–K19.`)}${switcherHtml}
          <div class="desk-minis">
            ${miniCard({ label: "Demandes site", value: demandesNonVues, hint: "non consultées", app: "crm", tab: "candidature", tone: demandesNonVues ? "alert" : "ok", badge: demandesNonVues })}
            ${miniCard({ label: "Orientations", value: pendingOrientations.length, hint: "à valider", app: "crm", tab: "orientations", tone: pendingOrientations.length ? "alert" : "ok", badge: pendingOrientations.length })}
            ${miniCard({ label: "Visites retard", value: lateVisits.length, hint: "binômes en cours", app: "suivis", tone: lateVisits.length ? "warn" : "ok" })}
            ${miniCard({ label: "Docs signature", value: pendingSigs.length, hint: "contrats · EDL · chartes", app: "suivis", tone: "info" })}
            ${miniCard({ label: "Frais à percevoir", value: `${feesDueTotal.toFixed(0)} €`, hint: `${feesDue.length} écriture(s)`, app: "erp", tone: "info" })}
            ${miniCard({ label: "Tâches reportées", value: lateTasks.length, hint: `semaine ${escapeHtml(currentWeek)}`, app: "agenda", tone: lateTasks.length ? "warn" : "ok" })}
            ${miniCard({ label: "Relances partenaires", value: latePartnerActions.length, hint: "échéances passées", app: "partenaires", tone: latePartnerActions.length ? "warn" : "ok" })}
          </div>
          <div class="desk-accueil">
            <div class="desk-accueil__col">
              <h2>À traiter en priorité</h2>
              <div class="desk-list">
                ${pendingOrientations.length && getModulePermission("crm").peut_valider ? `<div class="desk-alert desk-alert--error" role="status"><strong>${pendingOrientations.length} orientation(s) prescripteur en attente de validation :</strong> <button class="desk-button desk-button--coral desk-button--small" type="button" data-open-app="crm" data-open-tab="orientations">Valider maintenant</button></div>` : ""}
                ${lateVisits.length ? `<div class="desk-alert desk-alert--warning" role="status"><strong>${lateVisits.length} visite(s) mensuelle(s) en retard :</strong> ${lateVisits.map((b) => escapeHtml(binomeLabel(b.id))).join(", ")} <button class="desk-button desk-button--teal desk-button--small" type="button" data-app="suivis" style="margin-left:.5rem;">Saisir un suivi</button></div>` : ""}
                ${feesDue.length && getModulePermission("erp").peut_lire ? `<div class="desk-alert desk-alert--info" role="status"><strong>${feesDue.length} frais de suivi à percevoir</strong> (${feesDueTotal.toFixed(2)} €).</div>` : ""}
                ${pendingSigs.length && getModulePermission("suivis").peut_lire ? `<div class="desk-alert desk-alert--info" role="status"><strong>${pendingSigs.length} document(s) en attente de signature</strong> (contrats / chartes / EDL).</div>` : ""}
                ${latePartnerActions.length && getModulePermission("partenaires").peut_lire ? `<div class="desk-alert desk-alert--warning" role="status"><strong>${latePartnerActions.length} relance(s) partenaire(s) échue(s)</strong> : ${latePartnerActions.map((p) => escapeHtml(p.nom_structure)).join(", ")}.</div>` : ""}
                ${lateTasks.length && getModulePermission("agenda").peut_lire ? `<div class="desk-alert desk-alert--warning" role="status"><strong>${lateTasks.length} tâche(s) reportée(s) automatiquement</strong> vers la semaine ${escapeHtml(currentWeek)}.</div>` : ""}
                ${!pendingOrientations.length && !lateVisits.length && !feesDue.length && !pendingSigs.length && !latePartnerActions.length && !lateTasks.length ? `<div class="desk-alert desk-alert--success">Aucune alerte critique en attente.</div>` : ""}
              </div>
              ${demandesRecentes ? `<h2 style="margin-top:1.7rem;">Dernières demandes du site</h2><div class="desk-list">${demandesRecentes}</div>` : ""}
            </div>

            <div class="desk-accueil__col">
              <h2>Indicateurs K01–K19</h2>
              <div class="desk-form desk-accueil__period">
                <div class="desk-form__grid">
                  <div class="desk-field"><label for="home-start">Date de début</label><input id="home-start" type="date" data-period-start value="${escapeHtml(periodStart)}"></div>
                  <div class="desk-field"><label for="home-end">Date de fin</label><input id="home-end" type="date" data-period-end value="${escapeHtml(periodEnd)}"></div>
                </div>
              </div>
              <div class="desk-grid" style="margin-bottom:.8rem;">
                <article class="desk-card desk-card--accent"><div><h3>K01 · Cohabitations signées</h3><p class="desk-stat">${escapeHtml(kpi.K01)}</p><p>Cible 2026 : 4 · 2027 : 10</p></div></article>
                <article class="desk-card desk-card--teal"><div><h3>K02/K03 · Jeunes / Seniors</h3><p class="desk-stat">${escapeHtml(kpi.K02)} / ${escapeHtml(kpi.K03)}</p><p>Binômes actifs sur la période</p></div></article>
                <article class="desk-card desk-card--coral"><div><h3>K06/K07 · Satisfaction</h3><p class="desk-stat" style="font-size:1.25rem;line-height:1.25;">Héb. ${escapeHtml(kpi.K06)}<br>Jeune ${escapeHtml(kpi.K07)}</p><p>Cible 2026 : &gt; 70 %</p></div></article>
                <article class="desk-card desk-card--accent"><div><h3>K08/K09 · Événements</h3><p class="desk-stat">${escapeHtml(kpi.K08)} / ${escapeHtml(kpi.K09)}</p><p>Ateliers / participants</p></div></article>
              </div>
              <details class="record-view">
                <summary>Détail des 19 indicateurs</summary>
                <div class="desk-table-wrap"><table class="desk-table">
                  <thead><tr><th>Code</th><th>Indicateur</th><th>Résultat</th><th>Cible 2026</th></tr></thead>
                  <tbody>${kpiRows}</tbody>
                </table></div>
              </details>
            </div>
          </div>`;
      }

      // Tableau de bord « Mon espace » des membres habilités : pilotage de la
      // semaine et du périmètre affecté, sans indicateurs financeurs ni file
      // de validation (réservés à l'administrateur).
      function renderAccueilMembre(today, currentWeek, switcherHtml) {
        const p = (m) => getModulePermission(m);
        const firstName = (currentUser.nom_complet || "").split(" ")[0];
        const myBinomes = visibleBinomes();
        const activeBinomes = myBinomes.filter((b) => ["EN_COURS", "MEDIATION"].includes(b.statut));
        const lateVisits = activeBinomes.filter((b) => b.prochaine_visite && b.prochaine_visite < today);
        const myTasks = state.taches_agenda.filter((t) => t.semaine_prevue === currentWeek);
        const openTasks = myTasks.filter((t) => t.statut !== "FAIT");
        const carriedTasks = state.taches_agenda.filter((t) => t.statut !== "FAIT" && t.semaine_prevue && t.semaine_prevue < currentWeek);
        const myDocs = state.documents_signature.filter((d) =>
          ["BROUILLON", "ENVOYE", "SIGNE_PARTIEL"].includes(d.statut_signature) && myBinomes.some((b) => b.id === d.binome_id)
        );
        const journalDone = state.journaux_hebdo.some((j) => j.semaine_iso === currentWeek && j.auteur_utilisateur_id === currentUser.id);
        const myKmNotes = p("erp").peut_lire
          ? state.ecritures_comptables.filter((e) => e.categorie_compta === "NOTE_FRAIS_KM" && e.utilisateur_id === currentUser.id && e.statut_paiement !== "PAYE_HELLOASSO")
          : [];
        const upcomingEvents = p("evenements").peut_lire ? state.evenements.filter((e) => e.date_evenement >= today).slice(0, 4) : [];
        const campaigns = p("satisfaction").peut_lire ? state.campagnes_satisfaction.filter((c) => c.statut !== "CLOTUREE").slice(0, 4) : [];

        const alerts = [
          lateVisits.length && p("suivis").peut_lire ? `<div class="desk-alert desk-alert--warning" role="status"><strong>${lateVisits.length} visite(s) de suivi en retard</strong> : ${lateVisits.map((b) => escapeHtml(binomeLabel(b.id))).join(", ")} <button class="desk-button desk-button--teal desk-button--small" type="button" data-app="suivis" style="margin-left:.5rem;">Saisir un suivi</button></div>` : "",
          carriedTasks.length && p("agenda").peut_lire ? `<div class="desk-alert desk-alert--info" role="status"><strong>${carriedTasks.length} tâche(s) reportée(s)</strong> automatiquement sur la semaine ${escapeHtml(currentWeek)}.</div>` : "",
          myDocs.length && p("suivis").peut_lire ? `<div class="desk-alert desk-alert--info" role="status"><strong>${myDocs.length} document(s) en attente de signature</strong> sur mes binômes.</div>` : "",
          p("agenda").peut_lire && !journalDone ? `<div class="desk-alert desk-alert--warning" role="status"><strong>Journal hebdo ${escapeHtml(currentWeek)} à compléter</strong> pour le point d'équipe.</div>` : ""
        ].join("");

        const minis = [
          p("suivis").peut_lire ? miniCard({ label: "Mes binômes", value: activeBinomes.length, hint: `${myBinomes.length} dans mon périmètre`, app: "suivis", tone: "info" }) : "",
          p("suivis").peut_lire ? miniCard({ label: "Visites retard", value: lateVisits.length, hint: "prochaines visites échues", app: "suivis", tone: lateVisits.length ? "warn" : "ok", badge: lateVisits.length }) : "",
          p("agenda").peut_lire ? miniCard({ label: "Tâches semaine", value: `${openTasks.length}/${myTasks.length}`, hint: `sem. ${escapeHtml(currentWeek)}`, app: "agenda", tone: openTasks.length ? "info" : "ok" }) : "",
          p("agenda").peut_lire ? miniCard({ label: "Journal hebdo", value: journalDone ? "Fait" : "À faire", hint: `sem. ${escapeHtml(currentWeek)}`, app: "agenda", tone: journalDone ? "ok" : "warn" }) : "",
          p("suivis").peut_lire && myDocs.length ? miniCard({ label: "Docs à signer", value: myDocs.length, hint: "contrats · EDL · chartes", app: "suivis", tone: "alert", badge: myDocs.length }) : "",
          p("erp").peut_lire ? miniCard({ label: "Notes de frais", value: myKmNotes.length, hint: "kilométriques en cours", app: "erp", tone: "info" }) : ""
        ].join("");

        const binomeItems = activeBinomes.slice(0, 5).map((b) => `
          <article class="desk-list-item">
            <div class="desk-list-item__top">
              <strong>${escapeHtml(binomeLabel(b.id))}</strong>
              <span class="desk-pill desk-pill--teal">${escapeHtml(b.statut)}</span>
            </div>
            <p class="desk-meta">Prochaine visite : ${b.prochaine_visite ? displayDate(b.prochaine_visite) : "—"}${b.prochaine_visite && b.prochaine_visite < today ? ' <span class="desk-pill desk-pill--warn">en retard</span>' : ""}</p>
          </article>`).join("");

        const taskItems = myTasks.slice(0, 6).map((t) => `
          <article class="desk-list-item">
            <div class="desk-list-item__top">
              <strong>${escapeHtml(t.titre)}</strong>
              <span class="desk-pill ${t.statut === "FAIT" ? "desk-pill--teal" : t.priorite === "Haute" ? "desk-pill--coral" : ""}">${escapeHtml(t.statut === "FAIT" ? "FAIT" : t.priorite)}</span>
            </div>
            ${t.mission ? `<p class="desk-meta">${escapeHtml(t.mission)}</p>` : ""}
          </article>`).join("");

        const docItems = myDocs.slice(0, 4).map((d) => `
          <article class="desk-list-item">
            <div class="desk-list-item__top"><strong>${escapeHtml(d.intitule)}</strong><span class="desk-pill">${escapeHtml(d.statut_signature)}</span></div>
            <p class="desk-meta">${escapeHtml(binomeLabel(d.binome_id))}</p>
          </article>`).join("");

        const eventItems = upcomingEvents.map((e) => `
          <article class="desk-list-item">
            <div class="desk-list-item__top"><strong>${escapeHtml(e.titre)}</strong><span class="desk-pill">${escapeHtml(e.type_evenement)}</span></div>
            <p class="desk-meta">${displayDate(e.date_evenement)}${e.heure_debut ? ` · ${escapeHtml(e.heure_debut)}` : ""} · ${escapeHtml(e.commune || "")} · ${escapeHtml(e.lieu || "")}</p>
          </article>`).join("");

        const campaignItems = campaigns.map((c) => `
          <article class="desk-list-item">
            <div class="desk-list-item__top"><strong>${escapeHtml(c.libelle)}</strong><span class="desk-pill ${c.statut === "DIFFUSEE" ? "desk-pill--teal" : ""}">${escapeHtml(c.statut)}</span></div>
            <p class="desk-meta">${displayDate(c.date_debut)} → ${displayDate(c.date_fin)}</p>
          </article>`).join("");

        return `${heading(`Bonjour ${escapeHtml(firstName)}`, `Votre espace de travail du ${displayDate(today)} : binômes affectés, semaine en cours et actions prioritaires.`)}${switcherHtml}
          ${minis ? `<div class="desk-minis">${minis}</div>` : ""}
          <div class="desk-accueil">
            <div class="desk-accueil__col">
              <h2>À traiter en priorité</h2>
              <div class="desk-list">${alerts || `<div class="desk-alert desk-alert--success">Aucune action urgente cette semaine.</div>`}</div>
              <h2 style="margin-top:1.7rem;">Mes binômes (${activeBinomes.length})</h2>
              <div class="desk-list">${binomeItems || `<div class="desk-empty">Aucun binôme actif dans votre périmètre.</div>`}</div>
              ${p("agenda").peut_lire ? `<h2 style="margin-top:1.7rem;">Ma semaine — tâches (${openTasks.length} restante(s))</h2>
              <div class="desk-list">${taskItems || `<div class="desk-empty">Aucune tâche planifiée pour ${escapeHtml(currentWeek)}.</div>`}</div>` : ""}
            </div>
            <div class="desk-accueil__col">
              ${p("suivis").peut_lire && myDocs.length ? `<h2>Documents à signer</h2><div class="desk-list">${docItems}</div>` : ""}
              ${p("agenda").peut_lire ? `<h2${myDocs.length ? ' style="margin-top:1.7rem;"' : ""}>Journal &amp; point hebdo</h2>
                <div class="desk-list"><article class="desk-list-item"><div class="desk-list-item__top"><strong>Semaine ${escapeHtml(currentWeek)}</strong><span class="desk-pill ${journalDone ? "desk-pill--teal" : "desk-pill--coral"}">${journalDone ? "Journal complété" : "À compléter"}</span></div>
                <p class="desk-meta">Saisissez vos heures, points d'équipe et priorités de la semaine prochaine.</p>
                <div class="record-actions"><button class="desk-button desk-button--teal desk-button--small" type="button" data-app="agenda">Ouvrir Agenda &amp; Journal</button></div></article></div>` : ""}
              ${p("satisfaction").peut_lire && campaigns.length ? `<h2 style="margin-top:1.7rem;">Campagnes satisfaction</h2><div class="desk-list">${campaignItems}</div>` : ""}
              ${p("evenements").peut_lire && upcomingEvents.length ? `<h2 style="margin-top:1.7rem;">Événements à venir</h2><div class="desk-list">${eventItems}</div>` : ""}
            </div>
          </div>`;
      }

      /* ----------------------------------------------------------------------
         APP 2 : CRM, BÉNÉFICIAIRES & ORIENTATIONS (+ COHABILIS CRM)
         ---------------------------------------------------------------------- */
      function renderCrm() {
        const perm = getModulePermission("crm");
        const tab = activeTab.crm || (currentRole === "prescripteur" ? "orientations" : "personnes");
        const query = (searchFilters.crm || "").toLocaleLowerCase("fr");

        // Vue restreinte Prescripteur : uniquement ses propres orientations + création
        if (currentRole === "prescripteur") {
          const mine = state.orientations.filter((o) => o.prescripteur_utilisateur_id === currentUser.id);
          const tabs = renderTabs("crm", [
            { id: "orientations", label: `Mes orientations (${mine.length})` },
            { id: "create", label: "+ Instruire une orientation" }
          ], "orientations");

          if (tab === "create") {
            return `${heading("Nouvelle orientation vers COAB", "Déposez un dossier Jeune, Senior ou >30 ans CTS pour validation rapide par l'administrateur.")}${tabs}
              <form class="desk-form" data-form="orientation-create">
                <div class="desk-form__grid">
                  <div class="desk-field"><label for="ori-cat">Public *</label><select id="ori-cat" name="categorie_personne" required><option value="jeune">Jeune (&lt; 30 ans)</option><option value="senior">Senior (60 ans et +)</option><option value="adulte_30_plus_cts">Adulte &gt; 30 ans / CTS</option></select></div>
                  <div class="desk-field"><label for="ori-disp">Dispositif pressenti *</label><select id="ori-disp" name="dispositif" required><option value="CIS">CIS — Cohabitation intergénérationnelle</option><option value="HTH">HTH — Hébergement temporaire (≤ 8 mois)</option><option value="CTS">CTS — Cohabitation temporaire solidaire</option></select></div>
                  <div class="desk-field"><label for="ori-identite">Identité fictive (Prénom Nom) *</label><input id="ori-identite" name="identite_resume" required placeholder="Ex. Nadia Exemple"></div>
                  <div class="desk-field"><label for="ori-commune">Commune souhaitée / actuelle *</label><input id="ori-commune" name="commune" required placeholder="Ex. Foix"></div>
                  <div class="desk-field"><label for="ori-urg">Degré d'urgence</label><select id="ori-urg" name="urgence"><option>Normale</option><option>Urgente</option></select></div>
                  <div class="desk-field"><label for="ori-part">Structure prescriptrice</label><select id="ori-part" name="partenaire_id">${state.partenaires.map((p) => `<option value="${escapeHtml(p.id)}"${p.id === currentUser.partenaire_id ? " selected" : ""}>${escapeHtml(p.nom_structure)}</option>`).join("")}</select></div>
                  <div class="desk-field desk-field--wide"><label for="ori-motif">Motif et situation résumée *</label><textarea id="ori-motif" name="motif_orientation" required placeholder="Situation, contraintes, besoins repérés…"></textarea></div>
                  <div class="desk-field desk-field--wide"><label class="desk-check"><input type="checkbox" name="consentement_recueilli" value="true" required><span>Consentement explicite recueilli pour transmission à COAB  *</span></label></div>
                </div>
                <div><button class="desk-button desk-button--coral" type="submit">Transmettre l'orientation à l'administrateur</button></div>
              </form>`;
          }

          return `${heading("Mes orientations prescripteur", "Suivez en temps réel l'état de validation de vos dossiers par l'administrateur COAB.")}${tabs}
            <div class="desk-list">${mine.length ? mine.map((o) => `
              <article class="desk-list-item${o.statut_validation === "EN_ATTENTE" ? " desk-list-item--pending" : ""}">
                <div class="desk-list-item__top">
                  <strong>${escapeHtml(o.identite_resume)} <span class="desk-pill">${escapeHtml(o.dispositif)}</span></strong>
                  <span class="desk-pill ${o.statut_validation === "VALIDEE" ? "desk-pill--teal" : "desk-pill--coral"}">${escapeHtml(o.statut_validation)}</span>
                </div>
                <p class="desk-meta">${escapeHtml(o.commune)} · Urgence : ${escapeHtml(o.urgence)} · Déposée le ${displayDate(o.date_orientation)}</p>
                <p style="margin:.4rem 0 0;">${escapeHtml(o.motif_orientation)}</p>
                ${o.commentaire_admin ? `<p class="desk-alert desk-alert--info" style="margin:.55rem 0 0;"><strong>Retour administrateur :</strong> ${escapeHtml(o.commentaire_admin)}</p>` : ""}
              </article>`).join("") : `<div class="desk-empty">Aucune orientation transmise pour l'instant.</div>`}
            </div>`;
        }

        // Vue Admin / Salarié·e / Bénévole habilité·e
        const myPairPersonIds = new Set();
        visibleBinomes().forEach((b) => { myPairPersonIds.add(b.senior_id); myPairPersonIds.add(b.jeune_id); });
        const people = state.personnes
          .filter((p) => perm.perimetre === "tout" || myPairPersonIds.has(p.id))
          .filter((p) => !query || `${p.prenom} ${p.nom} ${p.commune} ${p.categorie_personne} ${p.dispositif} ${p.reference_externe_crm}`.toLocaleLowerCase("fr").includes(query));

        const pendingOri = state.orientations.filter((o) => o.statut_validation === "EN_ATTENTE");

        const exportBtns = `${perm.peut_ecrire ? `<button class="desk-button desk-button--small" type="button" data-tab-app="crm" data-tab-id="create">+ Nouvelle fiche</button>` : ""}
          <button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="export-zoho-csv">Export Cohabilis CRM (CSV)</button>
          <button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="export-zoho-xls">Export Cohabilis CRM (Excel .xls)</button>`;

        const tabs = renderTabs("crm", [
          { id: "personnes", label: `Bénéficiaires CRM (${people.length})` },
          { id: "orientations", label: `Orientations prescripteurs (${pendingOri.length} à valider)` },
          ...(perm.peut_ecrire ? [{ id: "create", label: "+ Nouvelle fiche personne" }] : []),
          ...(perm.peut_ecrire ? [{ id: "candidature", label: "+ Candidature jeune" }] : []),
          ...(perm.peut_ecrire ? [{ id: "import", label: "Import Cohabilis CRM" }] : [])
        ], "personnes");

        let body = "";
        if (tab === "orientations") {
          body = `<div class="desk-list">${state.orientations.length ? state.orientations.map((o) => `
            <article class="desk-list-item${o.statut_validation === "EN_ATTENTE" ? " desk-list-item--pending" : ""}">
              <div class="desk-list-item__top">
                <strong>${escapeHtml(o.identite_resume)} <span class="desk-pill">${escapeHtml(o.categorie_personne)} · ${escapeHtml(o.dispositif)}</span></strong>
                <span class="desk-pill ${o.statut_validation === "VALIDEE" ? "desk-pill--teal" : "desk-pill--coral"}">${escapeHtml(o.statut_validation)}</span>
              </div>
              <p class="desk-meta">Commune : ${escapeHtml(o.commune)} · Urgence : <strong>${escapeHtml(o.urgence)}</strong> · Structure : ${escapeHtml(partnerFullName(o.partenaire_id))}</p>
              <p style="margin:.4rem 0 0;">${escapeHtml(o.motif_orientation)}</p>
              ${o.commentaire_admin ? `<p class="desk-note"><strong>Commentaire :</strong> ${escapeHtml(o.commentaire_admin)}</p>` : ""}
              ${perm.peut_valider && !o.personne_id ? `<div class="record-actions">
                <button class="desk-button desk-button--teal desk-button--small" type="button" data-action="crm-validate-ori" data-id="${escapeHtml(o.id)}">✓ Valider &amp; créer fiche CRM</button>
                <button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="crm-complement-ori" data-id="${escapeHtml(o.id)}">Demander complément</button>
                <button class="desk-button desk-button--danger desk-button--small" type="button" data-action="crm-refuse-ori" data-id="${escapeHtml(o.id)}">Non retenue</button>
              </div>` : o.personne_id ? `<p class="desk-meta">Convertie en fiche CRM : <code>${escapeHtml(o.personne_id)}</code></p>` : ""}
            </article>`).join("") : `<div class="desk-empty">Aucune orientation enregistrée.</div>`}</div>`;
        } else if (tab === "create" && perm.peut_ecrire) {
          body = `<form class="desk-form" data-form="personne-create">
            <div class="desk-form__grid">
              <div class="desk-field"><label for="per-cat">Catégorie *</label><select id="per-cat" name="categorie_personne" required><option value="senior">Senior (60 ans et +)</option><option value="jeune">Jeune (&lt; 30 ans)</option><option value="adulte_30_plus_cts">Adulte &gt; 30 ans / CTS</option></select></div>
              <div class="desk-field"><label for="per-disp">Dispositif *</label><select id="per-disp" name="dispositif" required><option value="CIS">CIS</option><option value="HTH">HTH</option><option value="CTS">CTS</option><option value="A_QUALIFIER">À qualifier</option></select></div>
              <div class="desk-field"><label for="per-prenom">Prénom *</label><input id="per-prenom" name="prenom" required></div>
              <div class="desk-field"><label for="per-nom">Nom *</label><input id="per-nom" name="nom" required></div>
              <div class="desk-field"><label for="per-dob">Date de naissance</label><input id="per-dob" name="date_naissance" type="date"></div>
              <div class="desk-field"><label for="per-commune">Commune *</label><input id="per-commune" name="commune" required></div>
              <div class="desk-field"><label for="per-cp">Code postal</label><input id="per-cp" name="code_postal"></div>
              <div class="desk-field"><label for="per-tel">Téléphone (fictif)</label><input id="per-tel" name="telephone" type="tel"></div>
              <div class="desk-field"><label for="per-email">E-mail (fictif)</label><input id="per-email" name="email" type="email"></div>
              <div class="desk-field"><label for="per-zoho">Réf. externe Cohabilis CRM</label><input id="per-zoho" name="reference_externe_crm" placeholder="Ex. COH-12345"></div>
              <div class="desk-field"><label for="per-foyer">Foyer (si senior)</label><select id="per-foyer" name="foyer_type"><option value="Seul·e">Seul·e</option><option value="Couple">Couple</option><option value="Individuel">Individuel</option></select></div>
              <div class="desk-field"><label for="per-gir">GIR (si connu)</label><select id="per-gir" name="gir"><option value="">Inconnu</option><option>GIR 1</option><option>GIR 2</option><option>GIR 3</option><option>GIR 4</option><option>GIR 5</option><option>GIR 6</option></select></div>
              <div class="desk-field"><label for="per-iso">Isolement (1–5)</label><select id="per-iso" name="niveau_isolement"><option value="1">1</option><option value="2">2</option><option value="3" selected>3</option><option value="4">4</option><option value="5">5</option></select></div>
              <div class="desk-field"><label for="per-budget">Budget max / mois (€)</label><input id="per-budget" name="budget_max_mensuel" type="number" min="0" step="10"></div>
              <div class="desk-field"><label for="per-mob">Mobilité</label><input id="per-mob" name="mobilite" placeholder="Voiture, bus, vélo…"></div>
              <div class="desk-field"><label for="per-log">Conformité logement</label><select id="per-log" name="logement_conformite"><option value="">Non applicable</option><option>Chambre conforme</option><option>À aménager</option><option>Non adaptée</option></select></div>
              <div class="desk-field desk-field--wide"><label for="per-proj">Résumé du projet / besoins</label><textarea id="per-proj" name="projet_resume"></textarea></div>
              <div class="desk-field desk-field--wide"><label class="desk-check"><input type="checkbox" name="rgpd_consentement" value="true" required><span>Consentement RGPD consigné  *</span></label></div>
            </div>
            <div><button class="desk-button" type="submit">Créer la fiche CRM</button></div>
          </form>`;
        } else if (tab === "candidature" && perm.peut_ecrire) {
          // Demandes réelles issues des 3 formulaires publics (api/soumettre.php
          // → data/demandes-*.jsonl, lues via api/demandes.php).
          if (demandesSite === null) chargerDemandesSite();
          const parType = { jeune: [], accueillant: [], prescripteur: [], contact: [] };
          (demandesSite || []).forEach((d) => { (parType[d.type] || parType.contact).push(d); });
          const ligneDemande = (d) => {
            const c = d.champs || {};
            const nom = c.nom && c.prenom ? `${c.prenom} ${c.nom}` : (c.nom_complet || c.nom || c.prenom || "—");
            const contact = [c.telephone, c.email].filter(Boolean).join(" · ");
            const lieu = c.commune || (Array.isArray(c.communes_recherche) ? c.communes_recherche.join(", ") : "");
            const peutConvertir = d.type === "jeune" || d.type === "accueillant";
            return `<article class="desk-list-item">
              <div class="desk-list-item__top"><strong>${escapeHtml(nom)}</strong><span class="desk-pill">${escapeHtml(d.type)} · ${escapeHtml(d.reference)}</span></div>
              <p class="desk-meta">${displayDate(d.date_reception)} · ${escapeHtml(contact || "—")}${lieu ? ` · ${escapeHtml(lieu)}` : ""}</p>
              ${peutConvertir && perm.peut_ecrire ? `<div class="record-actions"><button class="desk-button desk-button--teal desk-button--small" type="button" data-action="demande-to-crm" data-idx="${escapeHtml(String((demandesSite || []).indexOf(d)))}">+ Créer la fiche CRM</button></div>` : ""}
            </article>`;
          };
          body = `<div class="desk-form">
            <h2>Demandes reçues via le site public</h2>
            <p class="desk-note">Les candidatures des formulaires <code>formulaire-jeunes.html</code>, <code>formulaire-accueillants.html</code> et <code>formulaire-prescripteurs.html</code> arrivent ici automatiquement (stockage <code>data/demandes-*.jsonl</code>).</p>
            ${demandesSite === null ? `<p class="desk-note">Chargement des demandes…</p>` : ""}
            ${demandesSite !== null && !demandesSite.length ? `<p class="desk-note">Aucune demande pour le moment.</p>` : ""}
          </div>
          ${["jeune", "accueillant", "prescripteur", "contact"].map((t) => {
            const liste = parType[t];
            if (!liste.length) return "";
            const titres = { jeune: "Jeunes (recherche de logement)", accueillant: "Accueillants (proposition de logement)", prescripteur: "Orientations prescripteurs", contact: "Messages de contact" };
            return `<section class="desk-section"><h2>${titres[t]} (${liste.length})</h2><div class="desk-list">${liste.map(ligneDemande).join("")}</div></section>`;
          }).join("")}`;
        } else if (tab === "import" && perm.peut_ecrire) {
          body = `<div class="desk-form">
            <h2>Import CSV Cohabilis CRM</h2>
            <p class="desk-note">Colonnes attendues (séparateur <code>;</code>) : <code>reference_externe_crm;categorie_personne;dispositif;prenom;nom;commune;email;telephone</code>. (Pour un fichier <code>.xlsx</code> Cohabilis, exportez-le au format CSV UTF-8 depuis Excel/LibreOffice).</p>
            <div class="desk-field"><label for="zoho-csv-input">Coller les lignes CSV ou choisir un fichier .csv</label><input id="zoho-csv-file" type="file" accept=".csv,text/csv"></div>
            <div class="desk-field"><textarea id="zoho-csv-input" rows="5" placeholder="COH-999;jeune;CIS;Lina;Exemple;Foix;lina@exemple.invalid;0600000088"></textarea></div>
            <div><button class="desk-button desk-button--teal" type="button" data-action="import-zoho-csv">Importer dans le CRM</button></div>
          </div>`;
        } else {
          // Vue Maître / Détail : liste des bénéficiaires à gauche, fiche complète à droite
          const sel = people.find((p) => p.id === selectedCrmPersonId) || people[0] || null;
          const selBinomes = sel ? state.binomes.filter((b) => b.senior_id === sel.id || b.jeune_id === sel.id) : [];
          const statutPill = (st) => st === "ACTIF" || st === "ADMISSIBLE" ? "desk-pill--teal" : st === "ARCHIVE" || st === "TERMINE" ? "" : "desk-pill--warn";
          body = `<div class="desk-toolbar">
            <input class="desk-search-input" type="search" placeholder="Filtrer par nom, commune, dispositif, réf. CRM…" value="${escapeHtml(searchFilters.crm || "")}" data-search-app="crm">
            <span class="desk-meta">${people.length} fiche(s)</span>
          </div>
          <div class="desk-split">
            <div class="desk-split__list" role="list" aria-label="Liste des bénéficiaires">
              ${people.map((p) => `
                <button type="button" class="desk-split__item${sel && p.id === sel.id ? " is-active" : ""}" data-select-person="${escapeHtml(p.id)}" role="listitem">
                  <span class="desk-split__item-top"><strong>${escapeHtml(p.prenom)} ${escapeHtml(p.nom)}</strong><span class="desk-pill ${statutPill(p.statut_dossier)}">${escapeHtml(p.statut_dossier)}</span></span>
                  <span class="desk-meta">${escapeHtml(p.categorie_personne)} · ${escapeHtml(p.dispositif || "—")} · ${escapeHtml(p.commune || "—")}</span>
                </button>`).join("") || `<div class="desk-empty">Aucune fiche ne correspond au filtre.</div>`}
            </div>
            <div class="desk-split__detail">
              ${sel ? `
                <div class="desk-split__detail-head">
                  <div>
                    <h3>${escapeHtml(sel.prenom)} ${escapeHtml(sel.nom)}</h3>
                    <p class="desk-meta">${escapeHtml(sel.categorie_personne)} · ${escapeHtml(sel.dispositif || "—")} · ${escapeHtml(sel.commune || "—")}${sel.code_postal ? ` (${escapeHtml(sel.code_postal)})` : ""}</p>
                  </div>
                  <div class="desk-split__chips">
                    <span class="desk-pill ${statutPill(sel.statut_dossier)}">${escapeHtml(sel.statut_dossier)}</span>
                    ${sel.reference_externe_crm ? `<span class="desk-pill">CRM · ${escapeHtml(sel.reference_externe_crm)}</span>` : ""}
                    ${sel.rgpd_consentement ? `<span class="desk-pill desk-pill--teal">RGPD</span>` : ""}
                  </div>
                </div>
                <dl class="record-details">
                  <div><dt>Date de naissance</dt><dd>${sel.date_naissance ? escapeHtml(displayDate(sel.date_naissance)) : "—"}</dd></div>
                  <div><dt>Téléphone</dt><dd>${escapeHtml(sel.telephone || "—")}</dd></div>
                  <div><dt>E-mail</dt><dd>${escapeHtml(sel.email || "—")}</dd></div>
                  <div><dt>Foyer</dt><dd>${escapeHtml(sel.foyer_type || "—")}</dd></div>
                  <div><dt>GIR</dt><dd>${escapeHtml(sel.gir || "Inconnu")}</dd></div>
                  <div><dt>Isolement (1–5)</dt><dd>${escapeHtml(sel.niveau_isolement ?? "—")}</dd></div>
                  <div><dt>Budget max / mois</dt><dd>${sel.budget_max_mensuel != null && sel.budget_max_mensuel !== "" ? `${escapeHtml(sel.budget_max_mensuel)} €` : "—"}</dd></div>
                  <div><dt>Mobilité</dt><dd>${escapeHtml(sel.mobilite || "—")}</dd></div>
                  <div><dt>Logement</dt><dd>${escapeHtml(sel.logement_conformite || "—")}</dd></div>
                  ${sel.projet_resume ? `<div style="grid-column:1 / -1;"><dt>Projet / besoins</dt><dd>${escapeHtml(sel.projet_resume)}</dd></div>` : ""}
                  ${sel.donnees_specifiques && typeof sel.donnees_specifiques === "object" ? Object.entries(sel.donnees_specifiques).filter(([, v]) => v !== "" && v != null && !(Array.isArray(v) && v.length === 0)).map(([k, v]) => `<div><dt>${escapeHtml(trameLabelFor(k))}</dt><dd>${escapeHtml(Array.isArray(v) ? v.join(", ") : String(v))}</dd></div>`).join("") : ""}
                </dl>
                ${selBinomes.length ? `<p class="desk-meta" style="margin-top:.6rem;"><strong>Binôme(s) :</strong> ${selBinomes.map((b) => escapeHtml(binomeLabel(b.id))).join(" · ")}</p>` : ""}
                ${perm.peut_ecrire ? `<div class="record-actions"><label class="desk-meta">Statut du dossier : <select data-person-status data-id="${escapeHtml(sel.id)}">${["A_QUALIFIER", "ADMISSIBLE", "ACTIF", "TERMINE", "ARCHIVE"].map((st) => `<option value="${st}"${sel.statut_dossier === st ? " selected" : ""}>${st}</option>`).join("")}</select></label></div>` : ""}
              ` : `<div class="desk-empty">Sélectionnez une fiche dans la liste de gauche.</div>`}
            </div>
          </div>`;
        }

        return `${heading("CRM, Bénéficiaires & Orientations", "Référentiel unique Seniors, Jeunes et >30 ans CTS, validation des orientations et passerelle Cohabilis CRM.", exportBtns)}${tabs}${body}`;
      }

      /* ----------------------------------------------------------------------
         APP 3 : ERP, ADHÉSIONS, FRAIS & NOTES DE FRAIS (+ BASICOMPTA)
         ---------------------------------------------------------------------- */
      function renderErp() {
        const perm = getModulePermission("erp");
        const tab = activeTab.erp || "ecritures";
        const visibleEcritures = perm.perimetre === "tout"
          ? state.ecritures_comptables
          : state.ecritures_comptables.filter((e) => e.utilisateur_id === currentUser.id);

        const recettes = visibleEcritures.filter((e) => e.type_flux === "RECETTE").reduce((s, e) => s + Number(e.montant || 0), 0);
        const depenses = visibleEcritures.filter((e) => e.type_flux === "DEPENSE").reduce((s, e) => s + Number(e.montant || 0), 0);
        const aPercevoir = visibleEcritures.filter((e) => e.statut_paiement === "A_PERCEVOIR").reduce((s, e) => s + Number(e.montant || 0), 0);

        const exportBtns = `<button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="export-basicompta-csv">Export BasiCompta (CSV)</button>
          <button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="export-basicompta-xls">Export BasiCompta (Excel .xls)</button>`;

        const tabs = renderTabs("erp", [
          { id: "ecritures", label: `Écritures & Trésorerie (${visibleEcritures.length})` },
          ...(perm.peut_ecrire ? [{ id: "create", label: "+ Nouvelle écriture / Adhésion" }] : []),
          ...(perm.peut_ecrire ? [{ id: "km", label: "+ Note de frais km" }] : [])
        ], "ecritures");

        let body = "";
        if (tab === "create" && perm.peut_ecrire) {
          body = `<form class="desk-form" data-form="erp-create">
            <div class="desk-form__grid">
              <div class="desk-field"><label for="erp-date">Date opération *</label><input id="erp-date" name="date_operation" type="date" required value="${new Date().toISOString().slice(0, 10)}"></div>
              <div class="desk-field"><label for="erp-flux">Type de flux *</label><select id="erp-flux" name="type_flux" required><option value="RECETTE">RECETTE</option><option value="DEPENSE">DEPENSE</option></select></div>
              <div class="desk-field"><label for="erp-cat">Catégorie comptable *</label><select id="erp-cat" name="categorie_compta" required><option value="ADHESION">Adhésion (HelloAsso / direct)</option><option value="FRAIS_SUIVI">Frais de suivi COAB</option><option value="CONTREPARTIE">Contrepartie mensuelle</option><option value="CHARGES">Charges</option><option value="SUBVENTION">Subvention</option><option value="FONCTIONNEMENT">Fonctionnement</option><option value="INVESTISSEMENT">Investissement</option></select></div>
              <div class="desk-field"><label for="erp-montant">Montant (€) *</label><input id="erp-montant" name="montant" type="number" step="0.01" min="0" required></div>
              <div class="desk-field"><label for="erp-code">Code BasiCompta</label><input id="erp-code" name="code_basicompta" placeholder="Ex. 756-ADHESION"></div>
              <div class="desk-field"><label for="erp-statut">Statut paiement</label><select id="erp-statut" name="statut_paiement"><option value="ENREGISTRE">Enregistré / Payé</option><option value="PAYE_HELLOASSO">Payé via HelloAsso</option><option value="A_PERCEVOIR">À percevoir (reste dû)</option></select></div>
              <div class="desk-field"><label for="erp-binome">Binôme lié (optionnel)</label><select id="erp-binome" name="binome_id"><option value="">Aucun</option>${state.binomes.map((b) => `<option value="${escapeHtml(b.id)}">${escapeHtml(binomeLabel(b.id))}</option>`).join("")}</select></div>
              <div class="desk-field"><label for="erp-pers">Personne liée (optionnel)</label><select id="erp-pers" name="personne_id"><option value="">Aucune</option>${state.personnes.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.prenom)} ${escapeHtml(p.nom)}</option>`).join("")}</select></div>
              <div class="desk-field desk-field--wide"><label for="erp-lib">Libellé de l'écriture *</label><input id="erp-lib" name="libelle" required placeholder="Ex. Adhésion annuelle ou frais de suivi"></div>
            </div>
            <div><button class="desk-button" type="submit">Enregistrer l'écriture</button></div>
          </form>`;
        } else if (tab === "km" && perm.peut_ecrire) {
          body = `<form class="desk-form" data-form="erp-km">
            <div class="desk-form__grid">
              <div class="desk-field"><label for="km-date">Date déplacement *</label><input id="km-date" name="date_operation" type="date" required value="${new Date().toISOString().slice(0, 10)}"></div>
              <div class="desk-field"><label for="km-dist">Kilomètres parcourus *</label><input id="km-dist" name="km_parcourus" type="number" step="0.1" min="0" required></div>
              <div class="desk-field"><label for="km-bareme">Barème (€ / km) *</label><input id="km-bareme" name="bareme_km" type="number" step="0.001" min="0" value="0.46" required></div>
              <div class="desk-field"><label for="km-binome">Binôme / visite concernée</label><select id="km-binome" name="binome_id"><option value="">Autre mission</option>${visibleBinomes().map((b) => `<option value="${escapeHtml(b.id)}">${escapeHtml(binomeLabel(b.id))}</option>`).join("")}</select></div>
              <div class="desk-field desk-field--wide"><label for="km-lib">Trajet et motif *</label><input id="km-lib" name="libelle" required placeholder="Ex. Visite à domicile Foix ↔ Lavelanet"></div>
            </div>
            <div><button class="desk-button desk-button--teal" type="submit">Soumettre la note de frais km (validation Admin)</button></div>
          </form>`;
        } else {
          body = `<div class="desk-grid" style="margin-bottom:1rem;">
            <article class="desk-card desk-card--teal"><div><h3>Recettes</h3><p class="desk-stat">${recettes.toFixed(2)} €</p></div></article>
            <article class="desk-card desk-card--coral"><div><h3>Dépenses</h3><p class="desk-stat">${depenses.toFixed(2)} €</p></div></article>
            <article class="desk-card desk-card--accent"><div><h3>Solde &amp; Restes dus</h3><p class="desk-stat">${(recettes - depenses).toFixed(2)} €</p><p>À percevoir : ${aPercevoir.toFixed(2)} €</p></div></article>
          </div>
          <div class="desk-table-wrap"><table class="desk-table">
            <thead><tr><th>Date</th><th>Flux &amp; Catégorie</th><th>Libellé</th><th>Montant</th><th>Statut &amp; Validation</th></tr></thead>
            <tbody>${visibleEcritures.map((e) => `<tr>
              <td>${displayDate(e.date_operation)}</td>
              <td><span class="desk-pill ${e.type_flux === "RECETTE" ? "desk-pill--teal" : "desk-pill--coral"}">${escapeHtml(e.type_flux)}</span><br><span class="desk-meta">${escapeHtml(e.categorie_compta)} · ${escapeHtml(e.code_basicompta || "—")}</span></td>
              <td><strong>${escapeHtml(e.libelle)}</strong>${e.km_parcourus ? `<br><span class="desk-meta">${escapeHtml(e.km_parcourus)} km × ${escapeHtml(e.bareme_km)} €/km · ${escapeHtml(userFullName(e.utilisateur_id))}</span>` : ""}</td>
              <td><strong>${Number(e.montant || 0).toFixed(2)} €</strong></td>
              <td><span class="desk-pill">${escapeHtml(e.statut_paiement)}</span>
                ${perm.peut_valider && e.statut_paiement === "EN_ATTENTE_VALIDATION" ? `<div class="record-actions"><button class="desk-button desk-button--teal desk-button--small" type="button" data-action="erp-validate" data-id="${escapeHtml(e.id)}">✓ Valider frais</button></div>` : ""}
                ${perm.peut_valider && e.statut_paiement === "A_PERCEVOIR" ? `<div class="record-actions"><button class="desk-button desk-button--small" type="button" data-action="erp-mark-paid" data-id="${escapeHtml(e.id)}">Marquer encaissé</button></div>` : ""}
              </td>
            </tr>`).join("")}</tbody>
          </table></div>`;
        }

        return `${heading("ERP, Adhésions, Frais & Notes de frais", "Centralisation financière (HelloAsso, mensualités binômes, indemnités km) et export comptable BasiCompta.", exportBtns)}${tabs}${body}`;
      }

      /* ----------------------------------------------------------------------
         APP 4 : SUIVIS (7 ÉTAPES) & SIGNATURES / MODÈLES {{ }}
         ---------------------------------------------------------------------- */
      function renderTemplateString(templateText, binome, extraVars = {}) {
        const senior = state.personnes.find((p) => p.id === binome.senior_id);
        const jeune = state.personnes.find((p) => p.id === binome.jeune_id);
        const seniorFull = senior ? `${senior.prenom} ${senior.nom}`.trim() : "";
        const jeuneFull = jeune ? `${jeune.prenom} ${jeune.nom}`.trim() : "";
        const lastFollow = state.etapes_suivi.find((e) => e.binome_id === binome.id);
        const seniorTel = senior ? String(senior.telephone || "") : "";
        const jeuneTel = jeune ? String(jeune.telephone || "") : "";
        const vars = {
          binome_id: binome.id,
          binome: binomeLabel(binome.id),
          senior_nom: senior ? `${senior.prenom} ${senior.nom}`.trim() : "Senior",
          senior_telephone: seniorTel,
          jeune_nom: jeune ? `${jeune.prenom} ${jeune.nom}`.trim() : "Jeune",
          jeune_telephone: jeuneTel,
          commune: binome.commune || "",
          adresse_logement: binome.adresse_logement || binome.adresse || "",
          occupation: binome.occupation || "propriétaire",
          formule: binome.formule || "",
          nb_pieces: binome.nb_pieces || "",
          surface: binome.surface || "",
          communs_partages: binome.communs_partages || "",
          duree_mois: binome.duree_mois || "",
          date_signature: displayDate(binome.date_signature),
          date_debut: displayDate(binome.date_debut || binome.date_signature),
          date_fin: displayDate(binome.date_fin_prevue),
          date_fin_prevue: displayDate(binome.date_fin_prevue),
          date_fin_reelle: displayDate(binome.date_fin_reelle),
          contrepartie: String(binome.contrepartie_mensuelle ?? binome.contrepartie ?? 0),
          charges: String(binome.charges_mensuelles ?? binome.charges ?? 0),
          charges_detail: binome.charges_detail || "",
          depot: String(binome.depot_garantie ?? binome.depot ?? 0),
          frais_suivi: String(binome.frais_suivi_mensuels ?? binome.frais_suivi ?? 10),
          lieu_signature: binome.lieu_signature || binome.commune || "",
          coab_nom: "L'équipe COAB – Cohabitation intergénérationnelle en Ariège",
          date_du_jour: displayDate(new Date().toISOString().slice(0, 10)),
          prochaine_visite: displayDate(binome.prochaine_visite),
          aujourd_hui: displayDate(new Date().toISOString().slice(0, 10)),
          commentaire_suivi: (lastFollow && lastFollow.reponses && (lastFollow.reponses.edl_chambre_detail || lastFollow.reponses.edl_chambre_inventaire || lastFollow.reponses.points_positifs_difficultes || lastFollow.reponses.va_bien)) || binome.commentaire || "",
          // Variables utilisées par les modèles officiels (onglet « Modèles »).
          sens_majuscule: extraVars.sens_majuscule || "ENTRÉE",
          mention_senior: senior ? `né·e le ${displayDate(senior.date_naissance) || "—"}, ${seniorFull}` : "le senior",
          mention_jeune: jeune ? `né·e le ${displayDate(jeune.date_naissance) || "—"}, ${jeuneFull}` : "le jeune",
          SIGNATURE_SENIOR: `\nLe senior, ${seniorFull || "……"},\nSignature : ____________________\n`,
          SIGNATURE_JEUNE: `\nLe jeune, ${jeuneFull || "……"},\nSignature : ____________________\n`,
          SIGNATURE_COAB: "\nPour COAB, l'équipe de coordination,\nSignature : ____________________\n",
          TABLEAU: "[Grille d'état des lieux : pièces, équipements et état constaté — à compléter lors de la visite]",
          liste_documents: "Contrat de cohabitation, Charte, État des lieux d'entrée",
          date_paiement: displayDate(new Date().toISOString().slice(0, 10)),
          montant: String(binome.frais_suivi_mensuels ?? 10),
          moyen: binome.moyen_paiement || "virement",
          numero: binome.id,
          payeur_nom: seniorFull || jeuneFull || "……",
          periode_texte: `${displayDate(binome.date_debut || binome.date_signature)} → ${displayDate(binome.date_fin_prevue)}`,
          prenom: (senior && senior.prenom) || (jeune && jeune.prenom) || "",
          prenoms: [senior && senior.prenom, jeune && jeune.prenom].filter(Boolean).join(" et ")
        };
        Object.assign(vars, extraVars);
        // Rendu texte brut : les marqueurs **gras** des modèles deviennent du texte simple.
        return String(templateText || "")
          .replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, (_, key) => vars[key] ?? `{{${key}}}`)
          .replace(/\*\*([^*]+)\*\*/g, "$1");
      }

      function trameLabelFor(cle) {
        const f = state.trames_formulaires.find((t) => t.cle_champ === cle);
        return f ? f.libelle : cle;
      }

      // Historique d'étape lisible : paires clé/valeur avec les libellés des trames
      // (remplace l'ancien <pre>JSON.stringify</pre> brut).
      // Demandes publiques chargées depuis api/demandes.php (null = pas encore
      // chargé, [] = aucune ou API indisponible).
      let demandesSite = null;
      function chargerDemandesSite() {
        fetch("../api/demandes.php", { headers: { Accept: "application/json" } })
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
          .then((data) => {
            demandesSite = Array.isArray(data.demandes) ? data.demandes : [];
          })
          .catch(() => { demandesSite = []; })
          .finally(() => { if (currentApp === "crm") renderApp("crm"); });
      }

      /* ------------------------------------------------------------------
         Notifications : polling des demandes publiques (api/demandes.php).
         Badge sur l'app CRM + toast à chaque nouvelle demande reçue.
         Les références déjà consultées sont mémorisées en localStorage.
         ------------------------------------------------------------------ */
      const DEMANDES_POLL_MS = 25000;
      const DEMANDES_VUES_KEY = "coab_admin_demandes_vues_v1";
      const TYPE_DEMANDE_LABEL = {
        jeune: "Candidature jeune",
        accueillant: "Proposition d'accueil",
        prescripteur: "Orientation prescripteur",
        contact: "Message de contact",
      };
      let demandesInit = false;   // true après le 1er polling réussi
      let demandesNonVues = 0;    // demandes jamais ouvertes dans le CRM

      function demandesVues() {
        try {
          const brut = JSON.parse(localStorage.getItem(DEMANDES_VUES_KEY) || "[]");
          return new Set(Array.isArray(brut) ? brut : []);
        } catch { return new Set(); }
      }

      function marquerDemandesVues() {
        if (!demandesSite || !demandesSite.length) { demandesNonVues = 0; return; }
        const vues = demandesVues();
        const refs = demandesSite.map((d) => d.reference).filter(Boolean);
        if (refs.some((r) => !vues.has(r))) {
          const keep = [...new Set([...vues, ...refs])].slice(-500);
          try { localStorage.setItem(DEMANDES_VUES_KEY, JSON.stringify(keep)); } catch { /* quota */ }
        }
        demandesNonVues = 0;
      }

      function nomDemandeSite(d) {
        const c = (d && d.champs) || {};
        return c.nom && c.prenom ? `${c.prenom} ${c.nom}` : (c.nom_complet || c.nom || c.prenom || "—");
      }

      function toastDemandeSite(d) {
        const host = document.getElementById("toast-host");
        if (!host) return;
        const el = document.createElement("div");
        el.className = "desk-toast";
        el.setAttribute("role", "status");
        const libelle = TYPE_DEMANDE_LABEL[d.type] || "Nouvelle demande";
        el.innerHTML = `<span class="desk-toast__icon" aria-hidden="true">✉</span>
          <div class="desk-toast__body">
            <div class="desk-toast__title">${escapeHtml(libelle)}</div>
            <div class="desk-toast__meta">${escapeHtml(nomDemandeSite(d))} · ${escapeHtml(d.reference || "")}</div>
          </div>
          <button type="button" class="desk-toast__close" aria-label="Fermer la notification">×</button>`;
        el.querySelector(".desk-toast__close").addEventListener("click", (e) => {
          e.stopPropagation();
          el.remove();
        });
        el.addEventListener("click", () => { el.remove(); openApp("crm", true); });
        host.appendChild(el);
        window.setTimeout(() => el.classList.add("is-leaving"), 9000);
        window.setTimeout(() => el.remove(), 9300);
      }

      function pollDemandesSite() {
        if (document.hidden) return;
        fetch("../api/demandes.php", { headers: { Accept: "application/json" } })
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
          .then((data) => {
            const liste = Array.isArray(data.demandes) ? data.demandes : [];
            const precedentes = demandesInit
              ? new Set((demandesSite || []).map((d) => d.reference))
              : null;
            demandesSite = liste;
            const vues = demandesVues();
            demandesNonVues = liste.filter((d) => d.reference && !vues.has(d.reference)).length;
            if (demandesInit && currentUser && workspace && !workspace.hidden) {
              // toast uniquement pour les références réellement nouvelles
              liste
                .filter((d) => precedentes && d.reference && !precedentes.has(d.reference))
                .forEach(toastDemandeSite);
            }
            demandesInit = true;
            // déjà dans le CRM → les demandes affichées sont considérées consultées
            if (currentApp === "crm" && demandesNonVues) marquerDemandesVues();
            if (currentUser) renderNav();
          })
          .catch(() => { /* API indisponible : on réessaiera au prochain passage */ });
      }

      function demarrerPollingDemandes() {
        pollDemandesSite();
        window.setInterval(pollDemandesSite, DEMANDES_POLL_MS);
        document.addEventListener("visibilitychange", () => {
          if (!document.hidden) pollDemandesSite();
        });
      }

      /* ------------------------------------------------------------------
         CMS : contenu du site public (api/contenu.php ↔ data/contenu-site.json)
         ------------------------------------------------------------------ */
      let contenuSite = null;
      let contenuSiteCharge = false;
      let contenuSiteSauvegarde = false;

      function chargerContenuSite() {
        fetch("../api/contenu.php", { headers: { Accept: "application/json" } })
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
          .then((data) => {
            contenuSite = data && typeof data === "object" ? data : {};
            contenuSite.temoignages = Array.isArray(contenuSite.temoignages) ? contenuSite.temoignages : [];
            contenuSite.photos = Array.isArray(contenuSite.photos) ? contenuSite.photos : [];
            contenuSite.videos = Array.isArray(contenuSite.videos) ? contenuSite.videos : [];
            contenuSite.bandeau = contenuSite.bandeau && typeof contenuSite.bandeau === "object" ? contenuSite.bandeau : {};
          })
          .catch(() => { contenuSite = null; })
          .finally(() => {
            contenuSiteCharge = true;
            if (currentApp === "parametres") renderApp("parametres");
          });
      }

      const champContenu = (name, value, label, type = "text") =>
        `<div class="desk-field"><label>${escapeHtml(label)}</label><input type="${type}" data-contenu-field="${escapeHtml(name)}" value="${escapeHtml(value || "")}"></div>`;

      function renderContenuSiteEditor() {
        if (contenuSite === null) {
          return `<div class="desk-alert desk-alert--info"><strong>API indisponible :</strong> le contenu du site se gère via <code>api/contenu.php</code> (serveur HTTP requis — pas de <code>file://</code>). Les fichiers statiques restent affichés.</div>`;
        }
        const t = contenuSite.temoignages || [];
        const p = contenuSite.photos || [];
        const v = contenuSite.videos || [];
        const b = contenuSite.bandeau || {};
        const temHtml = t.map((tem, i) => `
          <article class="desk-list-item">
            <div class="desk-list-item__top"><strong>Témoignage ${i + 1}</strong>
              <span class="desk-pill ${tem.actif === false ? "" : "desk-pill--teal"}">${tem.actif === false ? "Masqué" : "Publié"}</span></div>
            <div class="desk-form__grid">
              ${champContenu(`tem${i}.titre`, tem.titre, "Titre (ex. Catherine & Jérémy)")}
              ${champContenu(`tem${i}.meta`, tem.meta, "Sous-titre (ex. En cohabitation depuis 2026)")}
            </div>
            <div class="desk-field"><label>Citations — une par ligne : <code>auteur | rôle | surligne(oui/non) | texte</code></label>
              <textarea rows="4" data-contenu-field="tem${i}.citations">${escapeHtml((tem.citations || []).map((c) => [c.auteur, c.role, c.surligne ? "oui" : "non", c.texte].join(" | ")).join("\n"))}</textarea></div>
            <label class="desk-check"><input type="checkbox" data-contenu-field="tem${i}.actif" ${tem.actif !== false ? "checked" : ""}><span>Publié sur le site</span></label>
            <div class="record-actions"><button class="desk-button desk-button--danger desk-button--small" type="button" data-action="contenu-del-temoignage" data-idx="${i}">Supprimer</button></div>
          </article>`).join("");
        const photoHtml = p.map((ph, i) => `
          <article class="desk-list-item">
            <div class="desk-list-item__grid desk-form__grid">
              ${champContenu(`photo${i}.cle`, ph.cle, "Clé (ex. pourquoi)")}
              ${champContenu(`photo${i}.src`, ph.src, "Chemin / URL de l'image")}
              ${champContenu(`photo${i}.alt`, ph.alt, "Texte alternatif")}
            </div>
            <div class="record-actions"><button class="desk-button desk-button--danger desk-button--small" type="button" data-action="contenu-del-photo" data-idx="${i}">Supprimer</button></div>
          </article>`).join("");
        const videoHtml = v.map((vd, i) => `
          <article class="desk-list-item">
            <div class="desk-form__grid">
              ${champContenu(`video${i}.titre`, vd.titre, "Titre")}
              ${champContenu(`video${i}.url`, vd.url, "URL (YouTube, Vimeo…)")}
            </div>
            <label class="desk-check"><input type="checkbox" data-contenu-field="video${i}.actif" ${vd.actif !== false ? "checked" : ""}><span>Publié sur le site</span></label>
            <div class="record-actions"><button class="desk-button desk-button--danger desk-button--small" type="button" data-action="contenu-del-video" data-idx="${i}">Supprimer</button></div>
          </article>`).join("");
        return `
          <div class="desk-alert desk-alert--info">Ce contenu est injecté sur le site public par <code>js/site.js</code> via <code>api/contenu.php</code>. ${contenuSiteSauvegarde ? "<strong>Dernier enregistrement : OK.</strong>" : ""}</div>
          <section class="desk-section"><h2>Témoignages (${t.length})</h2>
            <div class="desk-list">${temHtml || `<p class="desk-note">Aucun témoignage — la section reste telle quelle dans le HTML.</p>`}</div>
            <div class="record-actions"><button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="contenu-add-temoignage">+ Ajouter un témoignage</button></div>
          </section>
          <section class="desk-section"><h2>Photos (${p.length})</h2>
            <div class="desk-list">${photoHtml || `<p class="desk-note">Aucune photo personnalisée.</p>`}</div>
            <div class="record-actions"><button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="contenu-add-photo">+ Ajouter une photo</button></div>
          </section>
          <section class="desk-section"><h2>Vidéos (${v.length})</h2>
            <p class="desk-note">Les vidéos publiées apparaissent dans une section « Ils en parlent en vidéo » insérée après les témoignages.</p>
            <div class="desk-list">${videoHtml || `<p class="desk-note">Aucune vidéo.</p>`}</div>
            <div class="record-actions"><button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="contenu-add-video">+ Ajouter une vidéo</button></div>
          </section>
          <section class="desk-section"><h2>Bandeau d'information</h2>
            <div class="desk-form__grid">
              ${champContenu("bandeau.titre", b.titre, "Titre")}
              ${champContenu("bandeau.texte", b.texte, "Texte")}
              ${champContenu("bandeau.lien_libelle", b.lien_libelle, "Libellé du lien")}
              ${champContenu("bandeau.lien_url", b.lien_url, "URL du lien")}
            </div>
          </section>
          <div class="record-actions"><button class="desk-button desk-button--teal" type="button" data-action="contenu-save">Enregistrer le contenu du site</button></div>`;
      }

      function collecterContenuSite() {
        const out = { temoignages: [], photos: [], videos: [], bandeau: {} };
        const lire = (name) => {
          const el = document.querySelector(`[data-contenu-field="${CSS.escape(name)}"]`);
          return el ? el.value : "";
        };
        const coche = (name) => {
          const el = document.querySelector(`[data-contenu-field="${CSS.escape(name)}"]`);
          return el ? Boolean(el.checked) : true;
        };
        (contenuSite.temoignages || []).forEach((tem, i) => {
          const citations = lire(`tem${i}.citations`).split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
            const parts = l.split("|").map((s) => s.trim());
            return { auteur: parts[0] || "", role: parts[1] || "", surligne: /^(oui|yes|1)$/i.test(parts[2] || ""), texte: parts.slice(3).join("|").trim() || parts[2] || "" };
          }).filter((c) => c.texte);
          out.temoignages.push({
            id: tem.id || `tem-${i + 1}`,
            titre: lire(`tem${i}.titre`), meta: lire(`tem${i}.meta`),
            actif: coche(`tem${i}.actif`), citations
          });
        });
        (contenuSite.photos || []).forEach((ph, i) => {
          out.photos.push({ cle: lire(`photo${i}.cle`), src: lire(`photo${i}.src`), alt: lire(`photo${i}.alt`), legende: ph.legende || "" });
        });
        (contenuSite.videos || []).forEach((vd, i) => {
          out.videos.push({ id: vd.id || `vid-${i + 1}`, titre: lire(`video${i}.titre`), url: lire(`video${i}.url`), actif: coche(`video${i}.actif`) });
        });
        out.bandeau = {
          titre: lire("bandeau.titre"), texte: lire("bandeau.texte"),
          lien_libelle: lire("bandeau.lien_libelle"), lien_url: lire("bandeau.lien_url")
        };
        return out;
      }

      function renderReponsesDetails(reponses) {
        if (!reponses || typeof reponses !== "object") return `<p class="desk-note">Aucun champ renseigné.</p>`;
        const trameByCle = new Map(state.trames_formulaires.map((t) => [t.cle_champ, t]));
        const personLabel = (id) => {
          const p = state.personnes.find((x) => x.id === id);
          return p ? `${p.prenom} ${p.nom}`.trim() : String(id || "");
        };
        const valueHtml = (k, v) => {
          // Double saisie senior / jeune : { senior: "…", jeune: "…" }
          if (v && typeof v === "object" && !Array.isArray(v)) {
            const parts = [v.senior, v.jeune].filter((x) => x !== "" && x != null);
            return parts.length ? escapeHtml(parts.join(" · ")) : "";
          }
          if (trameByCle.get(k) && trameByCle.get(k).type_champ === "person_ref") return escapeHtml(personLabel(v));
          if (Array.isArray(v)) return escapeHtml(v.join(", "));
          return escapeHtml(String(v));
        };
        const entries = Object.entries(reponses).filter(([, v]) => {
          if (v === "" || v == null) return false;
          if (Array.isArray(v) && v.length === 0) return false;
          if (v && typeof v === "object" && !Array.isArray(v)) return [v.senior, v.jeune].some((x) => x !== "" && x != null);
          return true;
        });
        if (!entries.length) return `<p class="desk-note">Aucun champ renseigné.</p>`;
        return `<dl class="record-details" style="margin-top:.45rem;">${entries.map(([k, v]) => `<div><dt>${escapeHtml(trameLabelFor(k))}</dt><dd>${valueHtml(k, v)}</dd></div>`).join("")}</dl>`;
      }

      // Génère le contrôle HTML d'un champ de trame (hors libellé).
      function trameControlHtml(f, fieldName, required) {
        const req = required ? " required" : "";
        if (f.type_champ === "checks" && Array.isArray(f.options_json)) {
          return `<div class="desk-checks">${f.options_json.map((opt) => `<label class="desk-check"><input type="checkbox" name="${escapeHtml(fieldName)}" value="${escapeHtml(opt)}"><span>${escapeHtml(opt)}</span></label>`).join("")}</div>`;
        }
        if ((f.type_champ === "select" || f.type_champ === "person_ref") && Array.isArray(f.options_json)) {
          return `<select name="${escapeHtml(fieldName)}"${req}><option value="">Choisir…</option>${f.options_json.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join("")}</select>`;
        }
        if (f.type_champ === "rating") {
          return `<select name="${escapeHtml(fieldName)}"${req}><option value="">Choisir…</option>${[1, 2, 3, 4, 5].map((n) => `<option value="${n}">${n} / 5</option>`).join("")}</select>`;
        }
        if (f.type_champ === "textarea") {
          return `<textarea name="${escapeHtml(fieldName)}"${req}></textarea>`;
        }
        const inputType = f.type_champ === "date" ? "date" : f.type_champ === "number" ? "number" : f.type_champ === "email" ? "email" : f.type_champ === "tel" ? "tel" : "text";
        return `<input name="${escapeHtml(fieldName)}" type="${inputType}"${req}>`;
      }

      function renderDynamicFieldsForForm(codeFormulaire, prefix = "tr_") {
        const fields = state.trames_formulaires
          .filter((f) => f.code_formulaire === codeFormulaire && f.actif)
          .sort((a, b) => a.ordre_affichage - b.ordre_affichage);
        if (!fields.length) return `<p class="desk-note">Aucun champ actif configuré pour ${escapeHtml(codeFormulaire)}.</p>`;

        const personneOptionsFor = (f) => {
          const isSeniorField = /senior/i.test(f.cle_champ) && !/jeune/i.test(f.cle_champ);
          const isJeuneField = /jeune/i.test(f.cle_champ);
          const list = state.personnes.filter((p) =>
            isSeniorField ? p.categorie_personne === "senior"
              : isJeuneField ? p.categorie_personne !== "senior"
              : true
          );
          return list.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(`${p.prenom} ${p.nom}`.trim())}${p.commune ? ` — ${escapeHtml(p.commune)}` : ""}</option>`).join("");
        };

        return `<div class="desk-form__grid">${fields.map((f) => {
          const star = f.obligatoire ? " *" : "";
          const req = f.obligatoire;

          // Référence à une fiche personne (Senior / Jeune)
          if (f.type_champ === "person_ref") {
            return `<div class="desk-field"><label>${escapeHtml(f.libelle)}${star}</label>
              <select name="${escapeHtml(prefix + f.cle_champ)}"${req ? " required" : ""}><option value="">Choisir…</option>${personneOptionsFor(f)}</select></div>`;
          }

          // Question posée séparément au senior et au jeune
          if (f.double_saisie) {
            return `<fieldset class="desk-field desk-field--wide"><legend>${escapeHtml(f.libelle)}${star}${f.aide ? ` — <span class="desk-meta">${escapeHtml(f.aide)}</span>` : ""}</legend>
              <div class="desk-form__grid">
                <div class="desk-field"><label>Réponse du senior</label>${trameControlHtml(f, `${prefix}${f.cle_champ}__senior`, false)}</div>
                <div class="desk-field"><label>Réponse du jeune</label>${trameControlHtml(f, `${prefix}${f.cle_champ}__jeune`, false)}</div>
              </div></fieldset>`;
          }

          if (f.type_champ === "checks" && Array.isArray(f.options_json)) {
            return `<fieldset class="desk-field desk-field--wide"><legend>${escapeHtml(f.libelle)}${star}${f.aide ? ` — <span class="desk-meta">${escapeHtml(f.aide)}</span>` : ""}</legend>${trameControlHtml(f, prefix + f.cle_champ, false)}</fieldset>`;
          }
          return `<div class="desk-field${f.type_champ === "textarea" ? " desk-field--wide" : ""}"><label>${escapeHtml(f.libelle)}${star}${f.aide ? ` — <span class="desk-meta">${escapeHtml(f.aide)}</span>` : ""}</label>${trameControlHtml(f, prefix + f.cle_champ, req)}</div>`;
        }).join("")}</div>`;
      }

      function renderSuivis() {
        const perm = getModulePermission("suivis");
        const tab = activeTab.suivis || "binomes";
        const binomes = visibleBinomes();
        const seniors = state.personnes.filter((p) => p.categorie_personne === "senior");
        const jeunes = state.personnes.filter((p) => p.categorie_personne !== "senior");
        const referents = state.utilisateurs.filter((u) => u.role !== "prescripteur" && u.actif);

        const tabs = renderTabs("suivis", [
          { id: "binomes", label: `Binômes (${binomes.length})` },
          ...(perm.peut_ecrire ? [{ id: "etape", label: "+ Saisir un rendez-vous" }] : []),
          ...(perm.peut_ecrire ? [{ id: "create_binome", label: "+ Créer un binôme" }] : []),
          { id: "documents", label: `Documents & Signatures (${state.documents_signature.length})` }
        ], "binomes");

        let body = "";
        if (tab === "create_binome" && perm.peut_ecrire) {
          body = `<form class="desk-form" data-form="binome-create">
            <div class="desk-form__grid">
              <div class="desk-field"><label for="bin-sen">Senior (hébergeur) *</label><select id="bin-sen" name="senior_id" required><option value="">Choisir…</option>${seniors.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.prenom)} ${escapeHtml(s.nom)} — ${escapeHtml(s.commune)}</option>`).join("")}</select></div>
              <div class="desk-field"><label for="bin-jeu">Jeune / CTS (hébergé) *</label><select id="bin-jeu" name="jeune_id" required><option value="">Choisir…</option>${jeunes.map((j) => `<option value="${escapeHtml(j.id)}">${escapeHtml(j.prenom)} ${escapeHtml(j.nom)} — ${escapeHtml(j.commune)}</option>`).join("")}</select></div>
              <div class="desk-field"><label for="bin-ref">Référent COAB *</label><select id="bin-ref" name="referent_utilisateur_id" required>${referents.map((u) => `<option value="${escapeHtml(u.id)}">${escapeHtml(u.nom_complet)}</option>`).join("")}</select></div>
              <div class="desk-field"><label for="bin-part">Orienté par (partenaire)</label><select id="bin-part" name="partenaire_id"><option value="">Aucun</option>${state.partenaires.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.nom_structure)}</option>`).join("")}</select></div>
              <div class="desk-field"><label for="bin-com">Commune *</label><input id="bin-com" name="commune" required placeholder="Foix"></div>
              <div class="desk-field"><label for="bin-form">Formule *</label><select id="bin-form" name="formule" required><option>Solidaire</option><option>Conviviale</option><option>HTH</option><option>CTS</option></select></div>
              <div class="desk-field"><label for="bin-sig">Date de signature</label><input id="bin-sig" name="date_signature" type="date"></div>
              <div class="desk-field"><label for="bin-deb">Date de début *</label><input id="bin-deb" name="date_debut" type="date" required></div>
              <div class="desk-field"><label for="bin-fin">Date de fin prévue *</label><input id="bin-fin" name="date_fin_prevue" type="date" required></div>
              <div class="desk-field"><label for="bin-vis">Prochaine visite</label><input id="bin-vis" name="prochaine_visite" type="date"></div>
              <div class="desk-field"><label for="bin-cont">Contrepartie mensuelle (€) *</label><input id="bin-cont" name="contrepartie_mensuelle" type="number" step="0.01" min="0" value="100" required></div>
              <div class="desk-field"><label for="bin-char">Charges mensuelles (€) *</label><input id="bin-char" name="charges_mensuelles" type="number" step="0.01" min="0" value="25" required></div>
              <div class="desk-field"><label for="bin-frais">Frais de suivi (€ / mois)</label><input id="bin-frais" name="frais_suivi_mensuels" type="number" step="0.01" min="0" value="10"></div>
              <div class="desk-field"><label for="bin-dep">Dépôt de garantie (€)</label><input id="bin-dep" name="depot_garantie" type="number" step="0.01" min="0" value="100"></div>
            </div>
            <div><button class="desk-button" type="submit">Créer le binôme</button></div>
          </form>`;
        } else if (tab === "etape" && perm.peut_ecrire) {
          const selectedRdv = searchFilters.suivi_rdv || "SUIVI_MENSUEL";
          const allPersons = [...seniors.map((p) => ({ ...p, _role: "Senior" })), ...jeunes.map((p) => ({ ...p, _role: "Jeune" }))];
          body = `<form class="desk-form" data-form="etape-suivi-create">
            <div class="desk-form__grid">
              <div class="desk-field"><label for="et-rdv">Type de rendez-vous *</label><select id="et-rdv" name="rdv_code" data-rdv-select>${RDV_TYPES.map(([code, label]) => `<option value="${code}"${code === selectedRdv ? " selected" : ""}>${escapeHtml(label)}</option>`).join("")}</select></div>
              <div class="desk-field"><label for="et-bin">Binôme (si suivi de binôme)</label><select id="et-bin" name="binome_id"><option value="">— Hors binôme —</option>${binomes.map((b) => `<option value="${escapeHtml(b.id)}">${escapeHtml(binomeLabel(b.id))}</option>`).join("")}</select></div>
              <div class="desk-field"><label for="et-pers">Personne (si hors binôme)</label><select id="et-pers" name="personne_id"><option value="">— Aucune —</option>${allPersons.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(`${p.prenom} ${p.nom}`.trim())} (${escapeHtml(p._role)}${p.commune ? ` · ${escapeHtml(p.commune)}` : ""})</option>`).join("")}</select></div>
              <div class="desk-field"><label for="et-date">Date *</label><input id="et-date" name="date_rendez_vous" type="date" required value="${new Date().toISOString().slice(0, 10)}"></div>
              <div class="desk-field"><label for="et-ns">Note ressentie senior (1–5)</label><select id="et-ns" name="note_senior"><option value="">—</option><option value="5">5 / 5</option><option value="4">4 / 5</option><option value="3">3 / 5</option><option value="2">2 / 5</option><option value="1">1 / 5</option></select></div>
              <div class="desk-field"><label for="et-nj">Note ressentie jeune (1–5)</label><select id="et-nj" name="note_jeune"><option value="">—</option><option value="5">5 / 5</option><option value="4">4 / 5</option><option value="3">3 / 5</option><option value="2">2 / 5</option><option value="1">1 / 5</option></select></div>
              <div class="desk-field"><label for="et-frais">Frais de suivi à jour ?</label><select id="et-frais" name="frais_suivi_a_jour"><option value="true">Oui</option><option value="false">Non (à régulariser)</option></select></div>
              <div class="desk-field"><label for="et-next">Prochaine visite</label><input id="et-next" name="prochaine_visite" type="date"></div>
            </div>
            <fieldset class="desk-form__section"><legend>Questions du rendez-vous « ${escapeHtml(RDV_LABELS[selectedRdv] || selectedRdv)} » (trame configurable dans Paramètres)</legend>
              ${renderDynamicFieldsForForm(selectedRdv, "tr_")}
            </fieldset>
            <div class="record-actions">
              <button class="desk-button desk-button--teal" type="submit">Enregistrer le rendez-vous</button>
              <button class="desk-button desk-button--secondary" type="button" data-action="go-satisfaction-from-suivi">Ouvrir Questionnaire Satisfaction →</button>
            </div>
          </form>`;
        } else if (tab === "documents") {
          body = `<section class="desk-section">
            <h2>Générer un document depuis un modèle {{ }}</h2>
            ${perm.peut_ecrire && binomes.length ? `<form class="desk-form" data-form="doc-generate">
              <div class="desk-form__grid">
                <div class="desk-field"><label for="doc-bin">Binôme *</label><select id="doc-bin" name="binome_id" required>${binomes.map((b) => `<option value="${escapeHtml(b.id)}">${escapeHtml(binomeLabel(b.id))}</option>`).join("")}</select></div>
                <div class="desk-field"><label for="doc-mod">Modèle de document *</label><select id="doc-mod" name="modele_code" required>${state.modeles_documents.map((m) => `<option value="${escapeHtml(m.code_modele)}">${escapeHtml(m.titre)}</option>`).join("")}</select></div>
              </div>
              <div><button class="desk-button" type="submit">Générer et préparer pour signature</button></div>
            </form>` : ""}
            ${previewDocHtml ? `<div class="doc-preview-box">${escapeHtml(previewDocHtml)}</div>` : ""}
          </section>
          <section class="desk-section"><h2>Suivi des signatures</h2>
            <div class="desk-list">${state.documents_signature.map((d) => `<article class="desk-list-item">
              <div class="desk-list-item__top"><strong>${escapeHtml(d.intitule)}</strong><span class="desk-pill ${d.statut_signature === "SIGNE" ? "desk-pill--teal" : "desk-pill--coral"}">${escapeHtml(d.statut_signature)}</span></div>
              <p class="desk-meta">Binôme : ${escapeHtml(binomeLabel(d.binome_id))} · Jeton : <code>${escapeHtml(d.jeton_signature)}</code></p>
              <div class="record-actions">
                <button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="doc-preview" data-id="${escapeHtml(d.id)}">Aperçu texte</button>
                <button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="doc-print" data-id="${escapeHtml(d.id)}">Imprimer / PDF navigateur</button>
                ${perm.peut_ecrire && d.statut_signature !== "SIGNE" ? `<button class="desk-button desk-button--teal desk-button--small" type="button" data-action="doc-mark-signed" data-id="${escapeHtml(d.id)}">✓ Marquer signé</button>` : ""}
              </div>
            </article>`).join("")}</div>
          </section>`;
        } else {
          body = `<div class="desk-list">${binomes.map((b) => {
            const steps = state.etapes_suivi.filter((e) => e.binome_id === b.id);
            return `<article class="desk-list-item">
              <div class="desk-list-item__top">
                <strong>${escapeHtml(binomeLabel(b.id))}</strong>
                <span class="desk-pill desk-pill--teal">${escapeHtml(b.statut)}</span>
              </div>
              <p class="desk-meta">Formule : ${escapeHtml(b.formule)} · Référent : ${escapeHtml(userFullName(b.referent_utilisateur_id))} · Contrepartie : ${b.contrepartie_mensuelle} € + ${b.charges_mensuelles} € · Prochaine visite : ${displayDate(b.prochaine_visite)}</p>
              ${perm.peut_ecrire ? `<div class="record-actions"><label class="desk-meta">Statut du binôme : <select data-binome-status data-id="${escapeHtml(b.id)}">${["EN_COURS", "MEDIATION", "TERMINE", "RUPTURE"].map((st) => `<option value="${st}"${b.statut === st ? " selected" : ""}>${st}</option>`).join("")}</select></label></div>` : ""}
              <details class="record-view"><summary>Historique des étapes (${steps.length})</summary>
                <div class="desk-list" style="margin-top:.5rem;">${steps.map((st) => `<div class="desk-list-item">
                  <strong>${escapeHtml(RDV_LABELS[st.rdv_code] || st.type_rendez_vous || `RDV ${st.etape_numero}`)}</strong> (${displayDate(st.date_rendez_vous)})
                  <p class="desk-meta">Notes : Senior ${st.note_senior || "—"}/5 · Jeune ${st.note_jeune || "—"}/5 · Frais à jour : ${st.frais_suivi_a_jour ? "Oui" : "Non"}</p>
                  ${renderReponsesDetails(st.reponses)}
                </div>`).join("") || "<p class='desk-note'>Aucune étape enregistrée.</p>"}</div>
              </details>
            </article>`;
          }).join("")}</div>`;
        }

        return `${heading("Suivis & Rendez-vous", "Les 10 types de rendez-vous du parcours (trames configurables), génération de documents {{variables}} et suivi de signature.")}${tabs}${body}`;
      }

      /* ----------------------------------------------------------------------
         APP 5 : SATISFACTION & CAMPAGNES (FORMULAIRE E)
         ---------------------------------------------------------------------- */
      function renderSatisfaction() {
        const perm = getModulePermission("satisfaction");
        const tab = activeTab.satisfaction || "reponses";
        const binomes = visibleBinomes();

        const tabs = renderTabs("satisfaction", [
          { id: "reponses", label: `Réponses (${state.reponses_satisfaction.length})` },
          ...(perm.peut_ecrire ? [{ id: "saisir", label: "+ Saisir réponse (Hébergeur / Hébergé)" }] : []),
          { id: "campagnes", label: `Campagnes semestrielles (${state.campagnes_satisfaction.length})` }
        ], "reponses");

        let body = "";
        if (tab === "saisir" && perm.peut_ecrire) {
          body = `<form class="desk-form" data-form="satisfaction-create">
            <div class="desk-form__grid">
              <div class="desk-field"><label for="sat-camp">Campagne *</label><select id="sat-camp" name="campagne_id" required>${state.campagnes_satisfaction.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.libelle)}</option>`).join("")}</select></div>
              <div class="desk-field"><label for="sat-bin">Binôme *</label><select id="sat-bin" name="binome_id" required>${binomes.map((b) => `<option value="${escapeHtml(b.id)}"${b.id === prefillSatisfactionBinomeId ? " selected" : ""}>${escapeHtml(binomeLabel(b.id))}</option>`).join("")}</select></div>
              <div class="desk-field"><label for="sat-role">Rôle du répondant *</label><select id="sat-role" name="role_repondant" required><option value="HEBERGEUR">Hébergeur (senior)</option><option value="HEBERGE">Hébergé (jeune)</option></select></div>
              <div class="desk-field"><label for="sat-date">Date réponse *</label><input id="sat-date" name="date_reponse" type="date" required value="${new Date().toISOString().slice(0, 10)}"></div>
              <div class="desk-field"><label for="sat-glob">Satisfaction globale (1–5) *</label><select id="sat-glob" name="satisfaction_globale" required><option value="5">5 — Très satisfait</option><option value="4">4 — Satisfait</option><option value="3">3 — Neutre</option><option value="2">2 — Insatisfait</option><option value="1">1 — Très insatisfait</option></select></div>
              <div class="desk-field"><label for="sat-rel">Qualité relation (1–5)</label><select id="sat-rel" name="relation_note"><option value="5">5</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option></select></div>
              <div class="desk-field"><label for="sat-cha">Respect charte (1–5)</label><select id="sat-cha" name="charte_note"><option value="5">5</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option></select></div>
              <div class="desk-field"><label for="sat-acc">Accompagnement COAB (1–5)</label><select id="sat-acc" name="accompagnement_note"><option value="5">5</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option></select></div>
              <div class="desk-field"><label for="sat-iso">Isolement (hébergeur)</label><select id="sat-iso" name="isolement"><option value="Moins seul·e">Moins seul·e</option><option value="Pareil">Pareil</option><option value="Plus seul·e">Plus seul·e</option></select></div>
              <div class="desk-field"><label for="sat-sec">Sécurité à domicile (hébergeur 1–5)</label><select id="sat-sec" name="securite"><option value="5">5</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option></select></div>
              <div class="desk-field"><label for="sat-etu">Aide études/emploi (hébergé 1–5)</label><select id="sat-etu" name="aide_etudes"><option value="5">5</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option></select></div>
              <div class="desk-field"><label for="sat-rec">Recommande COAB ?</label><select id="sat-rec" name="recommande"><option value="true">Oui</option><option value="false">Non</option></select></div>
              <div class="desk-field desk-field--wide"><label for="sat-com">Commentaire libre</label><textarea id="sat-com" name="commentaire"></textarea></div>
            </div>
            <div><button class="desk-button desk-button--teal" type="submit">Enregistrer le questionnaire E</button></div>
          </form>`;
        } else if (tab === "campagnes") {
          body = `${perm.peut_ecrire ? `<form class="desk-form" data-form="campagne-create" style="margin-bottom:1rem;">
            <div class="desk-form__grid">
              <div class="desk-field"><label for="cmp-lib">Libellé campagne *</label><input id="cmp-lib" name="libelle" required placeholder="Ex. S1 2027"></div>
              <div class="desk-field"><label for="cmp-st">Statut</label><select id="cmp-st" name="statut"><option value="PLANIFIEE">Planifiée</option><option value="DIFFUSEE">Diffusée</option><option value="CLOTUREE">Clôturée</option></select></div>
              <div class="desk-field"><label for="cmp-deb">Début *</label><input id="cmp-deb" name="date_debut" type="date" required></div>
              <div class="desk-field"><label for="cmp-fin">Fin *</label><input id="cmp-fin" name="date_fin" type="date" required></div>
            </div>
            <div><button class="desk-button" type="submit">Créer la campagne</button></div>
          </form>` : ""}
          <div class="desk-list">${state.campagnes_satisfaction.map((c) => `<article class="desk-list-item">
            <div class="desk-list-item__top"><strong>${escapeHtml(c.libelle)}</strong><span class="desk-pill desk-pill--teal">${escapeHtml(c.statut)}</span></div>
            <p class="desk-meta">Du ${displayDate(c.date_debut)} au ${displayDate(c.date_fin)}</p>
          </article>`).join("")}</div>`;
        } else {
          const hList = state.reponses_satisfaction.filter((r) => r.role_repondant === "HEBERGEUR");
          const jList = state.reponses_satisfaction.filter((r) => r.role_repondant === "HEBERGE");
          body = `<div class="desk-grid" style="margin-bottom:1rem;">
            <article class="desk-card desk-card--teal"><div><h3>Hébergeurs (Seniors)</h3><p class="desk-stat">${hList.length}</p><p>Satisfaits (≥4) : ${hList.filter((r) => r.satisfaction_globale >= 4).length}</p></div></article>
            <article class="desk-card desk-card--coral"><div><h3>Hébergés (Jeunes)</h3><p class="desk-stat">${jList.length}</p><p>Satisfaits (≥4) : ${jList.filter((r) => r.satisfaction_globale >= 4).length}</p></div></article>
          </div>
          <div class="desk-list">${state.reponses_satisfaction.map((r) => `<article class="desk-list-item">
            <div class="desk-list-item__top"><strong>${escapeHtml(binomeLabel(r.binome_id))}</strong><span class="desk-pill">${escapeHtml(r.role_repondant)} · ${r.satisfaction_globale}/5</span></div>
            <p class="desk-meta">${displayDate(r.date_reponse)} · Recommande : ${r.recommande ? "Oui" : "Non"}</p>
          </article>`).join("")}</div>`;
        }

        return `${heading("Satisfaction & Campagnes (Formulaire E)", "Campagnes semestrielles (2/an) avec saisie séparée Hébergeur / Hébergé.")}${tabs}${body}`;
      }

      /* ----------------------------------------------------------------------
         APP 6 : ÉVÉNEMENTS, LIEN PUBLIC, MODE TABLETTE & RECONTACT CRM
         ---------------------------------------------------------------------- */
      function renderEvenements() {
        const perm = getModulePermission("evenements");
        if (tabletEventId) {
          const ev = state.evenements.find((e) => e.id === tabletEventId);
          if (!ev) { tabletEventId = ""; }
          else {
            return `${heading("Mode Tablette à l'accueil (Formulaire B)", `Événement : ${ev.titre} (${displayDate(ev.date_evenement)} · ${ev.commune}). Réinitialisation automatique après chaque personne.`, `<button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="exit-tablet">Quitter le mode tablette</button>`)}
              <div class="tablet-kiosk">
                <form class="desk-form" data-form="participant-tablet" style="border:0;padding:0;background:transparent;">
                  <input type="hidden" name="evenement_id" value="${escapeHtml(ev.id)}">
                  <div class="desk-form__grid">
                    <div class="desk-field"><label for="tab-nom">Nom et prénom *</label><input id="tab-nom" name="nom_prenom" required></div>
                    <div class="desk-field"><label for="tab-cat">Vous êtes… *</label><select id="tab-cat" name="categorie_public" required><option value="SENIOR">Senior (60 ans et +)</option><option value="JEUNE">Jeune (&lt; 30 ans)</option><option value="PROFESSIONNEL">Professionnel·le</option><option value="PROCHE">Proche</option><option value="AUTRE">Autre</option></select></div>
                    <div class="desk-field"><label for="tab-age">Tranche d'âge</label><select id="tab-age" name="tranche_age"><option>60–74</option><option>75 et +</option><option>Moins de 30</option><option>30–59</option></select></div>
                    <div class="desk-field"><label for="tab-com">Commune *</label><input id="tab-com" name="commune" required></div>
                    <div class="desk-field"><label for="tab-tel">Téléphone (fictif)</label><input id="tab-tel" name="telephone" type="tel"></div>
                    <div class="desk-field"><label for="tab-mail">E-mail (fictif)</label><input id="tab-mail" name="email" type="email"></div>
                    <div class="desk-field"><label for="tab-src">Comment avez-vous connu COAB ?</label><select id="tab-src" name="source_connaissance"><option>CCAS</option><option>CLIC</option><option>Bouche-à-oreille</option><option>Presse</option><option>Réseaux sociaux</option><option>Autre</option></select></div>
                    <div class="desk-field"><label for="tab-rec">Souhaite être recontacté pour la cohabitation ?</label><select id="tab-rec" name="souhaite_recontact"><option value="false">Non</option><option value="true">Oui — créer un contact vers le CRM</option></select></div>
                    <div class="desk-field"><label for="tab-role">Si oui, en tant que</label><select id="tab-role" name="role_recontact"><option>Hébergeur·se</option><option>Hébergé·e</option></select></div>
                    <div class="desk-field desk-field--wide"><label class="desk-check"><input type="checkbox" name="rgpd_consentement" value="true" required><span>J'accepte que mes coordonnées soient utilisées par COAB dans le cadre d'un contact lié à la cohabitation *</span></label></div>
                  </div>
                  <div><button class="desk-button desk-button--teal" type="submit">Valider l'inscription &amp; passer à la personne suivante →</button></div>
                </form>
              </div>`;
          }
        }

        const tab = activeTab.evenements || "events";
        const tabs = renderTabs("evenements", [
          { id: "events", label: `Événements A (${state.evenements.length})` },
          { id: "participants", label: `Participants B (${state.participants_evenement.length})` },
          ...(perm.peut_ecrire ? [{ id: "create_event", label: "+ Nouvel événement" }] : [])
        ], "events");

        let body = "";
        if (tab === "create_event" && perm.peut_ecrire) {
          body = `<form class="desk-form" data-form="event-create">
            <div class="desk-form__grid">
              <div class="desk-field"><label for="ev-tit">Titre *</label><input id="ev-tit" name="titre" required placeholder="Atelier mémoire au Léo de Foix"></div>
              <div class="desk-field"><label for="ev-typ">Type *</label><select id="ev-typ" name="type_evenement" required><option>Atelier intergénérationnel</option><option>Action collective</option><option>Réunion d'information</option><option>Stand</option><option>Théâtre</option><option>Ciné-débat</option><option>Permanence</option><option>Autre</option></select></div>
              <div class="desk-field"><label for="ev-dat">Date *</label><input id="ev-dat" name="date_evenement" type="date" required></div>
              <div class="desk-field"><label for="ev-hd">Heure début</label><input id="ev-hd" name="heure_debut" type="time"></div>
              <div class="desk-field"><label for="ev-hf">Heure fin</label><input id="ev-hf" name="heure_fin" type="time"></div>
              <div class="desk-field"><label for="ev-lieu">Lieu</label><input id="ev-lieu" name="lieu"></div>
              <div class="desk-field"><label for="ev-com">Commune *</label><input id="ev-com" name="commune" required></div>
              <div class="desk-field"><label for="ev-pl">Places prévues</label><input id="ev-pl" name="places_prevues" type="number" min="0"></div>
              <div class="desk-field"><label for="ev-anim">Animateur·rice(s)</label><input id="ev-anim" name="animateurs"></div>
              <fieldset class="desk-field desk-field--wide"><legend>Partenaires associés</legend><div class="desk-checks">
                ${state.partenaires.map((p) => `<label class="desk-check"><input type="checkbox" name="partenaire_ids" value="${escapeHtml(p.id)}"><span>${escapeHtml(p.nom_structure)}</span></label>`).join("")}
              </div></fieldset>
              <div class="desk-field desk-field--wide"><label for="ev-comt">Commentaires / notes</label><textarea id="ev-comt" name="commentaires"></textarea></div>
            </div>
            <div><button class="desk-button" type="submit">Créer l'événement</button></div>
          </form>`;
        } else if (tab === "participants") {
          body = `<div class="desk-table-wrap"><table class="desk-table">
            <thead><tr><th>Participant</th><th>Événement</th><th>Public &amp; Commune</th><th>Recontact CRM</th></tr></thead>
            <tbody>${state.participants_evenement.map((p) => {
              const ev = state.evenements.find((e) => e.id === p.evenement_id);
              return `<tr>
                <td><strong>${escapeHtml(p.nom_prenom)}</strong><br><span class="desk-meta">${displayDate(p.date_inscription)}</span></td>
                <td>${escapeHtml(ev ? ev.titre : p.evenement_id)}</td>
                <td><span class="desk-pill">${escapeHtml(p.categorie_public)}</span> ${escapeHtml(p.commune || "")}</td>
                <td>${p.souhaite_recontact ? (p.personne_id ? `<span class="desk-pill desk-pill--teal">Transféré CRM (${escapeHtml(p.personne_id)})</span>` : `<button class="desk-button desk-button--coral desk-button--small" type="button" data-action="part-to-crm" data-id="${escapeHtml(p.id)}">+ Créer fiche CRM (${escapeHtml(p.role_recontact || "Contact")})</button>`) : "Non"}</td>
              </tr>`;
            }).join("")}</tbody>
          </table></div>`;
        } else {
          body = `<div class="desk-list">${state.evenements.map((ev) => {
            const count = state.participants_evenement.filter((p) => p.evenement_id === ev.id).length;
            const rate = ev.places_prevues ? `${Math.round((count / ev.places_prevues) * 100)} % (${count}/${ev.places_prevues})` : `${count} inscrit(s)`;
            return `<article class="desk-list-item">
              <div class="desk-list-item__top"><strong>${escapeHtml(ev.titre)}</strong><span class="desk-pill desk-pill--teal">${displayDate(ev.date_evenement)} · ${escapeHtml(rate)}</span></div>
              <p class="desk-meta">${escapeHtml(ev.type_evenement)} · ${escapeHtml(ev.lieu || "")} (${escapeHtml(ev.commune)}) · Animateurs : ${escapeHtml(ev.animateurs || "—")}</p>
              <div class="desk-link-box">
                <span>Lien public (simulation, QR code à générer en prod avec lib dédiée) : <code>https://coab-ariege.fr/evenement/${escapeHtml(ev.jeton_public)}</code></span>
                ${perm.peut_ecrire ? `<button class="desk-button desk-button--teal desk-button--small" type="button" data-action="enter-tablet" data-id="${escapeHtml(ev.id)}">Mode Tablette accueil</button>` : ""}
              </div>
            </article>`;
          }).join("")}</div>`;
        }

        return `${heading("Événements & Inscriptions (Formulaires A & B)", "Planification des ateliers, Mode Tablette à l'accueil et transformation des demandes de recontact vers le CRM.")}${tabs}${body}`;
      }

      /* ----------------------------------------------------------------------
         APP 7 : PARTENAIRES & PRESCRIPTEURS (FORMULAIRE G + RELANCES)
         ---------------------------------------------------------------------- */
      function renderPartenaires() {
        const perm = getModulePermission("partenaires");
        const tab = activeTab.partenaires || "liste";
        const today = new Date().toISOString().slice(0, 10);
        const tabs = renderTabs("partenaires", [
          { id: "liste", label: `Annuaire & Relances (${state.partenaires.length})` },
          ...(perm.peut_ecrire ? [{ id: "create", label: "+ Nouveau partenaire" }] : [])
        ], "liste");

        if (tab === "create" && perm.peut_ecrire) {
          return `${heading("Partenaires & Prescripteurs (Formulaire G)", "Structures du territoire, formalisation et suivi des actions.")}${tabs}
            <form class="desk-form" data-form="partenaire-create">
              <div class="desk-form__grid">
                <div class="desk-field"><label for="par-nom">Nom de la structure *</label><input id="par-nom" name="nom_structure" required></div>
                <div class="desk-field"><label for="par-cat">Catégorie *</label><select id="par-cat" name="categorie" required><option>Collectivité</option><option>Bailleur social</option><option>Santé</option><option>Insertion</option><option>Jeunesse</option><option>Réseau</option><option>Financeur</option></select></div>
                <div class="desk-field"><label for="par-cn">Nom du contact</label><input id="par-cn" name="contact_nom"></div>
                <div class="desk-field"><label for="par-cf">Fonction</label><input id="par-cf" name="contact_fonction"></div>
                <div class="desk-field"><label for="par-em">E-mail (fictif)</label><input id="par-em" name="email" type="email"></div>
                <div class="desk-field"><label for="par-tel">Téléphone (fictif)</label><input id="par-tel" name="telephone" type="tel"></div>
                <fieldset class="desk-field desk-field--wide"><legend>Rôles</legend><div class="desk-checks">
                  <label class="desk-check"><input type="checkbox" name="est_prescripteur" value="true"><span>Prescripteur (oriente des publics)</span></label>
                  <label class="desk-check"><input type="checkbox" name="est_partenaire_operationnel" value="true" checked><span>Partenaire opérationnel</span></label>
                  <label class="desk-check"><input type="checkbox" name="est_financeur" value="true"><span>Financeur</span></label>
                  <label class="desk-check"><input type="checkbox" name="formalise" value="true"><span>Partenariat formalisé (convention/lettre)</span></label>
                </div></fieldset>
                <div class="desk-field"><label for="par-df">Date formalisation</label><input id="par-df" name="date_formalisation" type="date"></div>
                <div class="desk-field"><label for="par-ech">Échéance prochaine relance</label><input id="par-ech" name="echeance_action" type="date"></div>
                <div class="desk-field desk-field--wide"><label for="par-act">Prochaine action</label><input id="par-act" name="prochaine_action"></div>
                <div class="desk-field desk-field--wide"><label for="par-his">Historique d'échanges</label><textarea id="par-his" name="historique_notes"></textarea></div>
              </div>
              <div><button class="desk-button" type="submit">Enregistrer le partenaire</button></div>
            </form>`;
        }

        // Vue Maître / Détail : annuaire à gauche, fiche & relance à droite
        const partners = state.partenaires;
        const sel = partners.find((p) => p.id === selectedPartenaireId) || partners[0] || null;
        const selLate = sel && sel.echeance_action && sel.echeance_action < today;

        return `${heading("Partenaires & Prescripteurs (Formulaire G)", "Suivi des conventions, actions réalisées et relances.", perm.peut_ecrire ? `<button class="desk-button desk-button--small" type="button" data-tab-app="partenaires" data-tab-id="create">+ Nouveau partenaire</button>` : "")}${tabs}
          <div class="desk-split">
            <div class="desk-split__list" role="list" aria-label="Annuaire des partenaires">
              ${partners.map((p) => {
                const late = p.echeance_action && p.echeance_action < today;
                return `<button type="button" class="desk-split__item${sel && p.id === sel.id ? " is-active" : ""}" data-select-partenaire="${escapeHtml(p.id)}" role="listitem">
                  <span class="desk-split__item-top"><strong>${escapeHtml(p.nom_structure)}</strong>${late ? `<span class="desk-pill desk-pill--coral">Relance due</span>` : `<span class="desk-pill ${p.formalise ? "desk-pill--teal" : "desk-pill--warn"}">${p.formalise ? "Formalisé" : "—"}</span>`}</span>
                  <span class="desk-meta">${escapeHtml(p.categorie)} · ${escapeHtml(p.contact_nom || "Sans contact")}</span>
                </button>`;
              }).join("") || `<div class="desk-empty">Aucun partenaire enregistré.</div>`}
            </div>
            <div class="desk-split__detail">
              ${sel ? `
                <div class="desk-split__detail-head">
                  <div>
                    <h3>${escapeHtml(sel.nom_structure)}</h3>
                    <p class="desk-meta">${escapeHtml(sel.categorie)}</p>
                  </div>
                  <div class="desk-split__chips">
                    <span class="desk-pill ${sel.formalise ? "desk-pill--teal" : "desk-pill--warn"}">${sel.formalise ? "Partenariat formalisé" : "Non formalisé"}</span>
                    ${selLate ? `<span class="desk-pill desk-pill--coral">Relance échue</span>` : ""}
                  </div>
                </div>
                <dl class="record-details">
                  <div><dt>Contact</dt><dd>${escapeHtml([sel.contact_nom, sel.contact_fonction].filter(Boolean).join(" — ") || "—")}</dd></div>
                  <div><dt>E-mail</dt><dd>${escapeHtml(sel.email || "—")}</dd></div>
                  <div><dt>Téléphone</dt><dd>${escapeHtml(sel.telephone || "—")}</dd></div>
                  <div><dt>Rôles</dt><dd>${[sel.est_prescripteur && "Prescripteur", sel.est_partenaire_operationnel && "Opérationnel", sel.est_financeur && "Financeur"].filter(Boolean).join(", ") || "—"}</dd></div>
                  <div><dt>Formalisation</dt><dd>${displayDate(sel.date_formalisation)}</dd></div>
                  <div><dt>Dernier échange</dt><dd>${displayDate(sel.dernier_echange)}</dd></div>
                  <div><dt>Prochaine action</dt><dd><strong>${escapeHtml(sel.prochaine_action || "Aucune")}</strong> · Échéance : ${displayDate(sel.echeance_action)}</dd></div>
                </dl>
                ${sel.historique_notes ? `<p class="desk-note" style="margin-top:.6rem;"><strong>Historique :</strong> ${escapeHtml(sel.historique_notes)}</p>` : ""}
                ${perm.peut_ecrire ? `<form class="desk-form" data-form="partenaire-relance" data-id="${escapeHtml(sel.id)}" style="margin-top:.7rem;">
                  <div class="desk-form__grid">
                    <div class="desk-field"><label>Prochaine action</label><input name="prochaine_action" value="${escapeHtml(sel.prochaine_action || "")}"></div>
                    <div class="desk-field"><label>Échéance</label><input name="echeance_action" type="date" value="${escapeHtml(sel.echeance_action || "")}"></div>
                    <div class="desk-field desk-field--wide"><label>Notes d'échange</label><textarea name="historique_notes">${escapeHtml(sel.historique_notes || "")}</textarea></div>
                  </div>
                  <div><button class="desk-button desk-button--small" type="submit">Mettre à jour la relance</button></div>
                </form>` : ""}
              ` : `<div class="desk-empty">Sélectionnez un partenaire dans la liste de gauche.</div>`}
            </div>
          </div>`;
      }

      /* ----------------------------------------------------------------------
         APP 8 : FINANCEURS & BILANS (FORMULAIRE H + K01–K19)
         ---------------------------------------------------------------------- */
      function renderFinanceurs() {
        const perm = getModulePermission("financeurs");
        const selected = state.conventions_financeurs.find((f) => f.id === selectedFundingId);
        const start = selected ? selected.periode_debut : periodStart;
        const end = selected ? selected.periode_fin : periodEnd;
        const kpi = computeIndicators(start, end);
        const targetYear = Number((end || "2026").slice(0, 4));

        const visibleK = selected && Array.isArray(selected.indicateurs_demandes) && selected.indicateurs_demandes.length
          ? INDICATORS_K.filter((k) => selected.indicateurs_demandes.includes(k.code))
          : INDICATORS_K;

        const exportBtns = `<button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="export-bilan-csv">Exporter Bilan CSV</button>
          <button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="export-bilan-xls">Exporter Bilan Excel (.xls)</button>
          <button class="desk-button desk-button--small" type="button" data-action="print-bilan">Imprimer / PDF</button>`;

        // Référentiel des financeurs (onglet « Financements » du classeur
        // Suivi terrain) + partenaires marqués « financeur » : permet à
        // l'administrateur de créer les conventions de l'exercice en un clic.
        const currentYear = new Date().getFullYear();
        const exerciceDefaut = { debut: `${currentYear}-01-01`, fin: `${currentYear}-12-31` };
        const conventionExiste = (nom, debut, fin) => state.conventions_financeurs.some((c) =>
          String(c.nom_financeur || "").trim().toLowerCase() === String(nom || "").trim().toLowerCase()
          && c.periode_debut === debut && c.periode_fin === fin
        );
        const ligneConvention = (nom, debut, fin, opts) => {
          const existe = conventionExiste(nom, debut, fin);
          return `<div class="desk-list-item">
            <div class="desk-list-item__top"><strong>${escapeHtml(nom)}</strong>
              ${opts.statut ? `<span class="desk-pill ${opts.statut === "Obtenu" ? "desk-pill--teal" : ""}">${escapeHtml(opts.statut)}</span>` : ""}
              ${existe ? `<span class="desk-pill desk-pill--teal">Convention créée</span>` : ""}</div>
            <p class="desk-meta">${opts.objet ? `${escapeHtml(opts.objet)} · ` : ""}${opts.montant ? `${Number(opts.montant).toLocaleString("fr-FR")} € · ` : ""}${displayDate(debut)} → ${displayDate(fin)}${opts.detail ? ` · ${escapeHtml(opts.detail)}` : ""}</p>
            ${perm.peut_ecrire && currentRole === "admin" && !existe ? `<div class="record-actions"><button class="desk-button desk-button--teal desk-button--small" type="button" data-action="${opts.action}" ${opts.dataAttr}>+ Créer la convention ${displayDate(debut)} → ${displayDate(fin)}</button></div>` : ""}
          </div>`;
        };
        const STATUTS_CONVENTION = ["Obtenu", "En attente", "À préparer"];
        const financementsRef = (REFERENTIELS.financements || []).filter((f) => f && f.financeur && STATUTS_CONVENTION.includes(f.statut));
        const partenairesFinanceurs = state.partenaires.filter((p) => p.est_financeur);
        const refSection = (financementsRef.length || partenairesFinanceurs.length) ? `
          <section class="desk-section"><h2>Référentiel financeurs — créer les conventions de l'exercice</h2>
            <p class="desk-note">Référentiel issu du classeur « Suivi terrain » (onglet Financements) et des partenaires marqués « Financeur ». La convention créée utilise les dates de l'exercice par défaut — ajustable ensuite via le formulaire ci-dessous.</p>
            <div class="desk-list">
              ${financementsRef.map((f, i) => ligneConvention(f.financeur,
                f.debut_periode || exerciceDefaut.debut,
                f.date_bilan || exerciceDefaut.fin,
                {
                  statut: f.statut, objet: f.objet, montant: f.montant,
                  detail: [f.reponse, f.prochaine_etape ? `Prochaine étape : ${f.prochaine_etape}` : ""].filter(Boolean).join(" — "),
                  action: "funding-from-ref", dataAttr: `data-ref-idx="${i}"`
                }))}
              ${partenairesFinanceurs.map((p) => ligneConvention(p.nom_structure,
                exerciceDefaut.debut, exerciceDefaut.fin,
                {
                  statut: "Partenaire", objet: "Convention à définir",
                  detail: p.contact_nom ? `Contact : ${p.contact_nom}` : "",
                  action: "funding-from-partner", dataAttr: `data-partner-id="${escapeHtml(p.id)}"`
                }))}
            </div>
          </section>` : "";

        return `${heading("Financeurs & Bilans (Formulaire H · K01–K19)", "Calcul automatique des indicateurs sur la période glissante propre à chaque financeur ou sur dates libres.", exportBtns)}
          <section class="desk-section">
            <div class="desk-form">
              <div class="desk-form__grid">
                <div class="desk-field"><label for="fin-select">Convention financeur</label><select id="fin-select" data-funding-select><option value="">Période libre (tous les K01–K19)</option>${state.conventions_financeurs.map((f) => `<option value="${escapeHtml(f.id)}"${f.id === selectedFundingId ? " selected" : ""}>${escapeHtml(f.nom_financeur)} (${displayDate(f.periode_debut)} → ${displayDate(f.periode_fin)})</option>`).join("")}</select></div>
                <div class="desk-field"><label for="fin-deb">Du</label><input id="fin-deb" type="date" data-period-start value="${escapeHtml(start)}"${selected ? " disabled" : ""}></div>
                <div class="desk-field"><label for="fin-fin">Au</label><input id="fin-fin" type="date" data-period-end value="${escapeHtml(end)}"${selected ? " disabled" : ""}></div>
              </div>
              ${selected ? `<p class="desk-note">Montant accordé : <strong>${selected.montant_accorde} €</strong>${selected.dispositif_objet ? ` · ${escapeHtml(selected.dispositif_objet)}` : ""} · Réf. : ${escapeHtml(selected.reference_convention || "—")}${selected.convention_document ? ` · Doc : ${escapeHtml(selected.convention_document)}` : ""} · Indicateurs exigés : ${escapeHtml(selected.indicateurs_demandes.join(", "))}</p>${selected.actions_financees ? `<p class="desk-note"><strong>Actions financées :</strong> ${escapeHtml(selected.actions_financees)}</p>` : ""}${selected.notes ? `<p class="desk-note"><strong>Notes :</strong> ${escapeHtml(selected.notes)}</p>` : ""}` : ""}
            </div>
          </section>
          ${refSection}
          <section class="desk-section">
            <h2>Bilan du ${displayDate(start)} au ${displayDate(end)}</h2>
            <div class="desk-table-wrap"><table class="desk-table">
              <thead><tr><th>Code</th><th>Indicateur</th><th>Résultat calculé</th><th>Cible ${targetYear}</th></tr></thead>
              <tbody>${visibleK.map((k) => `<tr>
                <td><strong>${k.code}</strong></td>
                <td>${escapeHtml(k.label)}</td>
                <td><strong>${escapeHtml(kpi[k.code] || "—")}</strong></td>
                <td>${escapeHtml(k.targets[targetYear] || k.targets[2026] || "—")}</td>
              </tr>`).join("")}</tbody>
            </table></div>
          </section>
          ${perm.peut_ecrire ? `<section class="desk-section"><h2>Ajouter une convention financeur (Formulaire H)</h2>
            <form class="desk-form" data-form="funding-create">
              <div class="desk-form__grid">
                <div class="desk-field"><label for="f-nom">Financeur *</label><input id="f-nom" name="nom_financeur" required></div>
                <div class="desk-field"><label for="f-mont">Montant (€) *</label><input id="f-mont" name="montant_accorde" type="number" step="0.01" min="0" required></div>
                <div class="desk-field"><label for="f-deb">Début période *</label><input id="f-deb" name="periode_debut" type="date" required></div>
                <div class="desk-field"><label for="f-fin">Date bilan / fin *</label><input id="f-fin" name="periode_fin" type="date" required></div>
                <div class="desk-field"><label for="f-obj">Dispositif / objet financé</label><input id="f-obj" name="dispositif_objet" placeholder="Ex. Cohabitations intergénérationnelles"></div>
                <div class="desk-field"><label for="f-ref">Référence convention</label><input id="f-ref" name="reference_convention" placeholder="Ex. Convention Macif août 2026"></div>
                <div class="desk-field"><label for="f-doc">Convention (document / lien)</label><input id="f-doc" name="convention_document" placeholder="Nom du fichier ou lien…"></div>
                <div class="desk-field desk-field--wide"><label for="f-act">Actions financées</label><textarea id="f-act" name="actions_financees" placeholder="Publics et actions couverts par la convention…"></textarea></div>
                <div class="desk-field desk-field--wide"><label for="f-not">Notes</label><textarea id="f-not" name="notes"></textarea></div>
                <fieldset class="desk-field desk-field--wide"><legend>Indicateurs exigés</legend><div class="desk-checks">
                  ${INDICATORS_K.map((k) => `<label class="desk-check"><input type="checkbox" name="indicateurs_demandes" value="${k.code}"><span>${k.code} · ${escapeHtml(k.label)}</span></label>`).join("")}
                </div></fieldset>
              </div>
              <div><button class="desk-button" type="submit">Enregistrer la convention</button></div>
            </form>
          </section>` : ""}`;
      }

      /* ----------------------------------------------------------------------
         APP 9 : AGENDA, TÂCHES (REPORT AUTO) & JOURNAL HEBDO
         ---------------------------------------------------------------------- */
      function renderAgenda() {
        const perm = getModulePermission("agenda");
        const tab = activeTab.agenda || "taches";
        const currentWeek = getIsoWeekCode();

        // Report automatique hebdomadaire : toute tâche non faite d'une semaine passée remonte dans la semaine courante
        const currentAndCarried = state.taches_agenda.filter((t) =>
          t.semaine_prevue && (t.semaine_prevue === currentWeek || (t.semaine_prevue < currentWeek && t.statut !== "FAIT"))
        );
        const reserveTasks = state.taches_agenda.filter((t) => !t.semaine_prevue);
        const doneCount = currentAndCarried.filter((t) => t.statut === "FAIT").length;
        const carriedCount = currentAndCarried.filter((t) => t.semaine_prevue < currentWeek && t.statut !== "FAIT").length;
        const totalHours = currentAndCarried.reduce((s, t) => s + Number(t.temps_estime_heures || 0), 0);

        const tabs = renderTabs("agenda", [
          { id: "taches", label: `Semaine ${currentWeek} (${currentAndCarried.length} dont ${carriedCount} reportée(s))` },
          { id: "reserve", label: `Réserve (${reserveTasks.length})` },
          { id: "journal", label: `Journal hebdo (${state.journaux_hebdo.length})` }
        ], "taches");

        let body = "";
        if (tab === "reserve") {
          body = `<p class="desk-note">Les tâches sans semaine prévue restent ici en « Réserve » et ne sont pas reportées automatiquement.</p>
            <div class="desk-list">${reserveTasks.map((t) => `<article class="desk-list-item">
              <div class="desk-list-item__top"><strong>${escapeHtml(t.titre)}</strong><span class="desk-pill">${escapeHtml(t.priorite)}</span></div>
              <p class="desk-meta">${escapeHtml(t.mission || "")} · ${escapeHtml(t.prochaine_action || "")}</p>
              ${perm.peut_ecrire ? `<div class="record-actions"><button class="desk-button desk-button--small" type="button" data-action="task-plan-now" data-id="${escapeHtml(t.id)}">Planifier sur ${escapeHtml(currentWeek)}</button></div>` : ""}
            </article>`).join("") || `<div class="desk-empty">Réserve vide.</div>`}</div>`;
        } else if (tab === "journal") {
          body = `${perm.peut_ecrire ? `<form class="desk-form" data-form="journal-create" style="margin-bottom:1rem;">
            <div class="desk-form__grid">
              <div class="desk-field"><label for="jrn-sem">Semaine ISO *</label><input id="jrn-sem" name="semaine_iso" required value="${escapeHtml(currentWeek)}"></div>
              <div class="desk-field"><label for="jrn-h">Heures travaillées *</label><input id="jrn-h" name="heures_travaillees" type="number" step="0.5" min="0" required></div>
              <div class="desk-field"><label for="jrn-en">Énergie (1–5)</label><select id="jrn-en" name="energie_note"><option>5</option><option>4</option><option selected>3</option><option>2</option><option>1</option></select></div>
              <div class="desk-field"><label for="jrn-ch">Charge (1–5)</label><select id="jrn-ch" name="charge_note"><option>5</option><option>4</option><option selected>3</option><option>2</option><option>1</option></select></div>
              <div class="desk-field desk-field--wide"><label for="jrn-ok">Ce qui a marché *</label><textarea id="jrn-ok" name="ce_qui_a_marche" required></textarea></div>
              <div class="desk-field desk-field--wide"><label for="jrn-ko">Ce qui a bloqué</label><textarea id="jrn-ko" name="ce_qui_a_bloque"></textarea></div>
              <div class="desk-field desk-field--wide"><label for="jrn-pr">Priorités semaine suivante</label><textarea id="jrn-pr" name="priorites_semaine_suivante"></textarea></div>
            </div>
            <div><button class="desk-button desk-button--teal" type="submit">Enregistrer mon Journal hebdo</button></div>
          </form>` : ""}
          <div class="desk-list">${state.journaux_hebdo.map((j) => `<article class="desk-list-item">
            <div class="desk-list-item__top"><strong>Semaine ${escapeHtml(j.semaine_iso)} — ${escapeHtml(userFullName(j.auteur_utilisateur_id))}</strong><span class="desk-pill desk-pill--teal">${j.heures_travaillees || 0} h · Énergie ${j.energie_note}/5 · Charge ${j.charge_note}/5</span></div>
            <p class="desk-meta"><strong>Réussi :</strong> ${escapeHtml(j.ce_qui_a_marche)}</p>
            ${j.ce_qui_a_bloque ? `<p class="desk-meta"><strong>Blocages :</strong> ${escapeHtml(j.ce_qui_a_bloque)}</p>` : ""}
            ${j.retour_president ? `<p class="desk-alert desk-alert--info" style="margin:.55rem 0 0;"><strong>Retour encadrement président :</strong> ${escapeHtml(j.retour_president)} ${j.decisions_engagements ? `— Décisions : ${escapeHtml(j.decisions_engagements)}` : ""}</p>` : ""}
            ${currentRole === "admin" ? `<details class="record-editor"><summary>Saisir retour encadrement président</summary>
              <form class="desk-form" data-form="journal-retour" data-id="${escapeHtml(j.id)}">
                <div class="desk-field"><label>Retour président</label><textarea name="retour_president">${escapeHtml(j.retour_president || "")}</textarea></div>
                <div class="desk-field"><label>Décisions / engagements</label><textarea name="decisions_engagements">${escapeHtml(j.decisions_engagements || "")}</textarea></div>
                <div><button class="desk-button desk-button--small" type="submit">Enregistrer le retour</button></div>
              </form>
            </details>` : ""}
          </article>`).join("")}</div>`;
        } else {
          body = `<div class="desk-grid" style="margin-bottom:1rem;">
            <article class="desk-card desk-card--accent"><div><h3>Point hebdo auto (${escapeHtml(currentWeek)})</h3><p class="desk-stat">${doneCount}/${currentAndCarried.length}</p><p>Tâches faites · Charge estimée : ${totalHours.toFixed(1)} h</p></div></article>
            <article class="desk-card desk-card--coral"><div><h3>Reports automatiques</h3><p class="desk-stat">${carriedCount}</p><p>Tâches passées non faites remontées automatiquement</p></div></article>
          </div>
          ${perm.peut_ecrire ? `<form class="desk-form" data-form="task-create" style="margin-bottom:1rem;">
            <div class="desk-form__grid">
              <div class="desk-field"><label for="tac-tit">Nouvelle tâche *</label><input id="tac-tit" name="titre" required></div>
              <div class="desk-field"><label for="tac-sem">Semaine prévue (vide = Réserve)</label><input id="tac-sem" name="semaine_prevue" value="${escapeHtml(currentWeek)}" placeholder="YYYY-Sww ou vide"></div>
              <div class="desk-field"><label for="tac-pri">Priorité</label><select id="tac-pri" name="priorite"><option>Haute</option><option selected>Moyenne</option><option>Basse</option></select></div>
              <div class="desk-field"><label for="tac-tmp">Temps estimé (h)</label><input id="tac-tmp" name="temps_estime_heures" type="number" step="0.5" min="0" value="1"></div>
            </div>
            <div><button class="desk-button" type="submit">Ajouter la tâche</button></div>
          </form>` : ""}
          <div class="desk-list">${currentAndCarried.map((t) => {
            const delay = t.semaine_prevue < currentWeek && t.statut !== "FAIT" ? weekDiff(t.semaine_prevue, currentWeek) : 0;
            return `<article class="desk-list-item${delay > 0 ? " desk-list-item--late" : ""}">
              <div class="desk-list-item__top">
                <strong>${escapeHtml(t.titre)}</strong>
                <span>
                  ${delay > 0 ? `<span class="desk-pill desk-pill--warn">Reportée +${delay} sem. (${escapeHtml(t.semaine_prevue)})</span> ` : ""}
                  <span class="desk-pill ${t.statut === "FAIT" ? "desk-pill--teal" : "desk-pill--coral"}">${escapeHtml(t.statut)}</span>
                </span>
              </div>
              <p class="desk-meta">Priorité : ${escapeHtml(t.priorite)} · Estimé : ${t.temps_estime_heures || 0} h</p>
              ${perm.peut_ecrire && t.statut !== "FAIT" ? `<div class="record-actions"><button class="desk-button desk-button--teal desk-button--small" type="button" data-action="task-done" data-id="${escapeHtml(t.id)}">✓ Marquer FAIT</button></div>` : ""}
            </article>`;
          }).join("")}</div>`;
        }

        return `${heading("Agenda, Tâches & Journal hebdomadaire", "Suivi des tâches avec report automatique des semaines passées, Point hebdo et Journal encadré.")}${tabs}${body}`;
      }

      /* ----------------------------------------------------------------------
         APP 10 : PARAMÈTRES, HABILITATIONS, TRAMES, MODÈLES {{ }} & RGPD
         ---------------------------------------------------------------------- */
      function renderParametres() {
        const tab = activeTab.parametres || "habilitations";
        const tabs = renderTabs("parametres", [
          { id: "habilitations", label: "Comptes & Habilitations" },
          { id: "trames", label: "Trames de formulaires" },
          { id: "modeles", label: "Modèles {{variables}}" },
          { id: "contenu", label: "Contenu du site" },
          { id: "rgpd", label: `RGPD, Exports & Audit (${state.journal_audit_rgpd.length})` }
        ], "habilitations");

        let body = "";
        if (tab === "trames") {
          const formCodes = Array.from(new Set(state.trames_formulaires.map((t) => t.code_formulaire)));
          const fields = state.trames_formulaires.filter((t) => t.code_formulaire === selectedTrameCode).sort((a, b) => a.ordre_affichage - b.ordre_affichage);
          body = `<div class="desk-form" style="margin-bottom:1rem;">
            <div class="desk-field"><label for="trame-code-select">Choisir la trame à personnaliser</label>
              <select id="trame-code-select" data-trame-select>${formCodes.map((c) => `<option value="${escapeHtml(c)}"${c === selectedTrameCode ? " selected" : ""}>${escapeHtml(c)}</option>`).join("")}</select>
            </div>
            <div class="desk-list">${fields.map((f) => `<div class="desk-list-item">
              <div class="desk-list-item__top"><strong>${escapeHtml(f.libelle)}</strong><span class="desk-pill">${escapeHtml(f.type_champ)} · ${f.obligatoire ? "Obligatoire" : "Optionnel"}</span></div>
              <p class="desk-meta">Clé : <code>${escapeHtml(f.cle_champ)}</code> · Section : ${escapeHtml(f.section)} · Statut : <strong>${f.actif ? "Actif" : "Masqué"}</strong></p>
              <div class="record-actions">
                <button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="trame-toggle" data-id="${escapeHtml(f.id)}">${f.actif ? "Masquer" : "Activer"}</button>
                <button class="desk-button desk-button--secondary desk-button--small" type="button" data-action="trame-req" data-id="${escapeHtml(f.id)}">${f.obligatoire ? "Rendre optionnel" : "Rendre obligatoire"}</button>
              </div>
            </div>`).join("")}</div>
          </div>
          <form class="desk-form" data-form="trame-add">
            <h3>Ajouter un champ personnalisé à ${escapeHtml(selectedTrameCode)}</h3>
            <input type="hidden" name="code_formulaire" value="${escapeHtml(selectedTrameCode)}">
            <div class="desk-form__grid">
              <div class="desk-field"><label>Libellé *</label><input name="libelle" required></div>
              <div class="desk-field"><label>Clé technique *</label><input name="cle_champ" required placeholder="ex. remarque_complementaire"></div>
              <div class="desk-field"><label>Type</label><select name="type_champ"><option value="text">Texte court</option><option value="textarea">Texte long</option><option value="number">Nombre</option><option value="date">Date</option><option value="email">Email</option><option value="tel">Téléphone</option><option value="select">Liste déroulante</option><option value="checks">Cases à cocher</option><option value="checkbox">Case unique</option><option value="rating">Note 1 à 5</option><option value="person_ref">Fiche personne (CRM)</option></select></div>
              <div class="desk-field"><label>Options (select / checks — séparées par des virgules)</label><input name="options_csv" placeholder="Ex. Oui, Non, Peut-être"></div>
              <div class="desk-field"><label>Section</label><input name="section" value="Complément"></div>
              <div class="desk-field"><label>Aide / précision</label><input name="aide" placeholder="Texte d'aide affiché sous le libellé"></div>
            </div>
            <label class="desk-check"><input type="checkbox" name="double_saisie" value="true"><span>Question posée séparément au senior et au jeune</span></label>
            <label class="desk-check"><input type="checkbox" name="obligatoire" value="true"><span>Obligatoire</span></label>
            <div><button class="desk-button" type="submit">Ajouter à la trame</button></div>
          </form>`;
        } else if (tab === "modeles") {
          body = `<div class="desk-list">${state.modeles_documents.map((m) => `<article class="desk-list-item">
            <div class="desk-list-item__top"><strong>${escapeHtml(m.titre)}</strong><span class="desk-pill desk-pill--teal">${escapeHtml(m.code_modele)} · ${escapeHtml(m.canal)}</span></div>
            <form class="desk-form" data-form="modele-edit" data-id="${escapeHtml(m.id)}" style="margin-top:.65rem;">
              <div class="desk-field"><label>Contenu du modèle (variables {{senior_nom}}, {{jeune_nom}}, {{commune}}, {{formule}}, {{contrepartie}}, {{charges}}, {{depot_garantie}}…)</label>
                <textarea name="contenu_template" rows="6">${escapeHtml(m.contenu_template)}</textarea>
              </div>
              <div><button class="desk-button desk-button--small" type="submit">Enregistrer le modèle</button></div>
            </form>
          </article>`).join("")}</div>`;
        } else if (tab === "contenu") {
          if (!contenuSiteCharge) chargerContenuSite();
          body = renderContenuSiteEditor();
        } else if (tab === "rgpd") {
          body = `<div class="desk-alert desk-alert--info"><strong>Sécurité &amp; RGPD :</strong> ce prototype local n'est pas relié à un serveur sécurisé. Pour la production associative, branchez les tables sur une API PHP authentifiée et tracée.</div>
          <div class="desk-grid" style="margin-bottom:1rem;">
            <article class="desk-card desk-card--accent"><div><h3>Export complet JSON</h3><p>Sauvegarder toutes les tables locales.</p></div><button class="desk-button" type="button" data-action="export-json">Exporter JSON</button></article>
            <article class="desk-card desk-card--coral"><div><h3>Purge RGPD (données expirées)</h3><p>Supprimer les fiches dont la date de conservation est dépassée (tracé dans l'audit).</p></div><button class="desk-button desk-button--danger" type="button" data-action="rgpd-purge">Exécuter purge tracée</button></article>
            <article class="desk-card desk-card--teal"><div><h3>Réinitialiser les données</h3><p>${DEMO_MODE ? "Recharger le jeu de données fictives de démonstration." : "Vider l'état local et repartir sur les référentiels par défaut."}</p></div><button class="desk-button desk-button--secondary" type="button" data-action="reset-demo-confirm">${DEMO_MODE ? "Réinitialiser le jeu démo" : "Réinitialiser les données"}</button></article>
          </div>
          <h3>Journal d'audit RGPD (${state.journal_audit_rgpd.length})</h3>
          <div class="desk-table-wrap"><table class="desk-table">
            <thead><tr><th>Horodatage</th><th>Utilisateur</th><th>Action</th><th>Entité</th></tr></thead>
            <tbody>${state.journal_audit_rgpd.slice(0, 30).map((a) => `<tr>
              <td>${escapeHtml(a.created_at.slice(0, 19).replace("T", " "))}</td>
              <td>${escapeHtml(userFullName(a.utilisateur_id))}</td>
              <td><span class="desk-pill">${escapeHtml(a.action_type)}</span></td>
              <td>${escapeHtml(a.entite)} ${escapeHtml(a.entite_id)}</td>
            </tr>`).join("")}</tbody>
          </table></div>`;
        } else {
          const team = state.utilisateurs.filter((u) => u.role === "membre_habilite");
          const modulesList = APPS_CATALOG.filter((a) => !["accueil", "parametres", "financeurs"].includes(a.id));
          body = `<form class="desk-form" data-form="user-create" style="margin-bottom:1rem;">
            <h3>Créer un compte utilisateur de démonstration</h3>
            <div class="desk-form__grid">
              <div class="desk-field"><label>Nom complet *</label><input name="nom_complet" required></div>
              <div class="desk-field"><label>E-mail *</label><input name="email" type="email" required></div>
              <div class="desk-field"><label>Rôle *</label><select name="role"><option value="membre_habilite">Bénévole / Salarié·e habilité·e</option><option value="prescripteur">Prescripteur</option></select></div>
              <div class="desk-field"><label>Structure partenaire (si prescripteur)</label><select name="partenaire_id"><option value="">Aucune</option>${state.partenaires.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.nom_structure)}</option>`).join("")}</select></div>
            </div>
            <div><button class="desk-button" type="submit">Ajouter l'utilisateur</button></div>
          </form>
          <h3>Habilitations fines par module / action (Bénévoles &amp; Salarié·e·s)</h3>
          <div class="desk-list">${team.map((u) => `<article class="desk-list-item">
            <div class="desk-list-item__top"><strong>${escapeHtml(u.nom_complet)}</strong><span class="desk-pill desk-pill--teal">${escapeHtml(u.email)}</span></div>
            <div class="desk-table-wrap" style="margin-top:.6rem;"><table class="desk-table">
              <thead><tr><th>Module</th><th>Lire</th><th>Écrire</th><th>Valider</th><th>Périmètre</th></tr></thead>
              <tbody>${modulesList.map((m) => {
                const h = state.habilitations_utilisateur.find((x) => x.utilisateur_id === u.id && x.module_code === m.id) || { peut_lire: false, peut_ecrire: false, peut_valider: false, perimetre: "affecte" };
                return `<tr>
                  <td><strong>${escapeHtml(m.short)}</strong></td>
                  <td><input type="checkbox" data-hab-toggle="peut_lire" data-uid="${escapeHtml(u.id)}" data-mod="${m.id}"${h.peut_lire ? " checked" : ""}></td>
                  <td><input type="checkbox" data-hab-toggle="peut_ecrire" data-uid="${escapeHtml(u.id)}" data-mod="${m.id}"${h.peut_ecrire ? " checked" : ""}></td>
                  <td><input type="checkbox" data-hab-toggle="peut_valider" data-uid="${escapeHtml(u.id)}" data-mod="${m.id}"${h.peut_valider ? " checked" : ""}></td>
                  <td><select data-hab-scope data-uid="${escapeHtml(u.id)}" data-mod="${m.id}"><option value="affecte"${h.perimetre === "affecte" ? " selected" : ""}>Affecté</option><option value="tout"${h.perimetre === "tout" ? " selected" : ""}>Tout</option></select></td>
                </tr>`;
              }).join("")}</tbody>
            </table></div>
          </article>`).join("")}</div>`;
        }

        return `${heading("Paramètres, Habilitations & RGPD", "Droits RBAC + ABAC fin, éditeur de trames de formulaires, modèles {{variable}} et journal d'audit RGPD.")}${tabs}${body}`;
      }

      /* ======================================================================
         12. GESTION DU DOCK, DE LA FENÊTRE & DU RENDU PRINCIPAL
         ====================================================================== */
      function currentDockOrder() {
        const allowed = availableApps();
        const saved = dockOrders.get(currentRole) || [];
        const ordered = saved.filter((id) => allowed.includes(id));
        allowed.forEach((id) => { if (!ordered.includes(id)) ordered.push(id); });
        dockOrders.set(currentRole, ordered);
        return ordered;
      }

      // Compteurs temps réel affichés en badge sur les icônes du dock.
      function dockBadges() {
        const badges = {};
        if (!state) return badges;
        const today = new Date().toISOString().slice(0, 10);
        const currentWeek = getIsoWeekCode();
        const pendingOri = state.orientations.filter((o) => o.statut_validation === "EN_ATTENTE").length;
        if (pendingOri && getModulePermission("crm").peut_lire) badges.crm = pendingOri;
        const lateVisits = visibleBinomes().filter((b) => b.statut === "EN_COURS" && b.prochaine_visite && b.prochaine_visite < today).length;
        if (lateVisits) badges.suivis = lateVisits;
        const lateTasks = state.taches_agenda.filter((t) => t.statut !== "FAIT" && t.semaine_prevue && t.semaine_prevue < currentWeek).length;
        if (lateTasks && getModulePermission("agenda").peut_lire) badges.agenda = lateTasks;
        const latePartners = state.partenaires.filter((p) => p.echeance_action && p.echeance_action < today).length;
        if (latePartners && getModulePermission("partenaires").peut_lire) badges.partenaires = latePartners;
        // Nouvelles demandes reçues via les formulaires publics (api/demandes.php)
        if (demandesNonVues && getModulePermission("crm").peut_lire) {
          badges.crm = (badges.crm || 0) + demandesNonVues;
        }
        return badges;
      }

      function renderNav() {
        const badges = dockBadges();
        let prevPole = "";
        nav.innerHTML = currentDockOrder().map((id, idx) => {
          const fullLabel = escapeHtml(getAppTitle(id));
          const pole = DOCK_POLES[id] || "";
          const poleLabel = DOCK_POLE_LABELS[pole] || "";
          const sep = idx > 0 && pole && pole !== prevPole
            ? `<span class="desk-nav__sep" role="separator" aria-label="Pôle ${poleLabel}"></span>`
            : "";
          prevPole = pole || prevPole;
          const count = badges[id] || 0;
          const badge = count ? `<span class="desk-nav__badge" aria-hidden="true">${count > 9 ? "9+" : count}</span>` : "";
          const aria = count ? `${fullLabel}, ${count} action(s) en attente` : fullLabel;
          // Libellé court du dock ; le prescripteur voit « Orient. » pour son guichet CRM.
          const dockLabel = escapeHtml(currentRole === "prescripteur" && id === "crm" ? "Orient." : (DOCK_LABELS[id] || getAppTitle(id)));
          const tip = poleLabel ? `${fullLabel} — ${poleLabel}` : fullLabel;
          return `${sep}<div class="desk-nav__slot" data-app-slot="${id}">
            <button type="button" data-app="${id}" aria-label="${aria}" aria-current="${currentApp === id ? "page" : "false"}" title="${tip}" draggable="true">
              ${badge}
              <span class="desk-nav__tile" style="--tile:${DOCK_COLORS[id] || "#5f40b9"}" aria-hidden="true">${appIcons[id]}</span>
              <span class="desk-nav__label">${dockLabel}</span>
            </button>
          </div>`;
        }).join("");
      }

      function renderOverview(query) {
        const q = String(query || "").trim().toLocaleLowerCase("fr");
        const list = availableApps().filter((id) => getAppTitle(id).toLocaleLowerCase("fr").includes(q));
        appOverviewGrid.innerHTML = list.map((id, idx) => `
          <button class="app-overview__item" type="button" data-overview-app="${id}" aria-current="${currentApp === id ? "page" : "false"}" style="--item-index:${idx}">
            <span class="desk-nav__icon" aria-hidden="true">${appIcons[id]}</span>
            <span>${escapeHtml(getAppTitle(id))}</span>
            <span class="app-overview__item-desc">${escapeHtml(APP_BLURBS[id] || "")}</span>
          </button>`).join("");
        appOverviewEmpty.hidden = list.length > 0;
      }

      function openAppOverview() {
        if (!currentUser) return;
        if (overviewCloseTimer) window.clearTimeout(overviewCloseTimer);
        appOverviewSearch.value = "";
        renderOverview("");
        appOverview.hidden = false;
        overviewOpen = true;
        window.requestAnimationFrame(() => appOverview.classList.add("is-open"));
        appOverviewSearch.focus();
      }

      function toggleAppOverview() {
        if (overviewOpen) closeAppOverview(true);
        else openAppOverview();
      }

      function closeAppOverview(returnFocus, afterClose) {
        if (!overviewOpen) { if (afterClose) afterClose(); return; }
        appOverview.classList.remove("is-open");
        const reduceMotion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
        const delay = reduceMotion ? 0 : 200;
        overviewCloseTimer = window.setTimeout(() => {
          overviewOpen = false;
          appOverview.hidden = true;
          if (afterClose) afterClose();
          else if (returnFocus) activitiesButton.focus();
          // Le lanceur se ferme sans choix : ouvrir le bureau d'accueil du rôle.
          if (appWindow.hidden && currentUser) renderApp(currentApp || "accueil", false);
        }, delay);
      }

      function renderApp(app, focusHeading) {
        if (!state || !currentUser || !availableApps().includes(app)) return;
        currentApp = app;
        // Ouvrir le CRM marque les demandes du site comme consultées → badge à zéro
        if (app === "crm" && demandesNonVues) marquerDemandesVues();
        const title = getAppTitle(app);
        panelCurrentApp.textContent = title;
        appWindow.setAttribute("aria-label", `Fenêtre ${title} — COAB`);
        appWindow.hidden = false;
        renderNav();

        const renderers = {
          accueil: renderAccueil,
          crm: renderCrm,
          erp: renderErp,
          suivis: renderSuivis,
          satisfaction: renderSatisfaction,
          evenements: renderEvenements,
          partenaires: renderPartenaires,
          financeurs: renderFinanceurs,
          agenda: renderAgenda,
          parametres: renderParametres
        };
        appView.innerHTML = renderers[app]();
        if (focusHeading) {
          const h = document.getElementById("app-title");
          if (h) h.focus();
        }
      }

      function openApp(app, focusHeading) {
        if (!availableApps().includes(app)) return;
        renderApp(app, focusHeading);
        announceDesktop(`${getAppTitle(app)} ouvert.`);
      }

      function applyActiveUserHeader(user) {
        const roleLabel = user.role === "admin" ? "Administrateur" : user.role === "membre_habilite" ? "Équipe habilitée" : "Prescripteur";
        profileNameEl.textContent = `${user.nom_complet} (${roleLabel})`;
        activeScopePill.textContent = user.role === "admin" ? "Périmètre : Tout" : user.role === "prescripteur" ? "Périmètre : Ma structure" : "Périmètre : Selon habilitations";
      }

      function startSession(roleKey) {
        if (storageIssue) return;
        const user = state.utilisateurs.find((u) => u.role === roleKey && u.actif);
        if (!user) return;
        currentRole = roleKey;
        currentUser = user;
        currentApp = "";
        tabletEventId = "";
        previewDocHtml = "";

        applyActiveUserHeader(user);

        profileScreen.hidden = true;
        workspace.hidden = false;
        switchButton.hidden = false;
        panelUser.hidden = false;
        panelCurrentApp.textContent = "Bureau";
        announce("", "");
        // Bureau vierge (dock + badges) puis lanceur d'applications immédiat :
        // aucun tableau de bord ne s'affiche entre la connexion et le panneau.
        appView.innerHTML = "";
        appWindow.hidden = true;
        renderNav();
        window.setTimeout(openAppOverview, 350);
      }

      function endSession() {
        currentRole = null;
        currentUser = null;
        workspace.hidden = true;
        profileScreen.hidden = false;
        switchButton.hidden = true;
        panelUser.hidden = true;
        panelCurrentApp.textContent = "Choix du profil";
        document.getElementById("profile-title").focus();
      }

      /* ======================================================================
         13. TRAITEMENT DES FORMULAIRES ET ACTIONS UTILISATEUR
         ====================================================================== */
      function val(form, name) {
        return String(new FormData(form).get(name) || "").trim();
      }

      function hasWriteAccess(appKey) {
        return Boolean(currentUser && getModulePermission(appKey).peut_ecrire);
      }

      function handleFormSubmit(form) {
        if (!currentUser) return;
        const kind = form.dataset.form;

        if (kind === "orientation-create") {
          if (!hasWriteAccess("crm")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const data = new FormData(form);
          if (data.get("consentement_recueilli") !== "true") {
            announce("Le consentement explicite est obligatoire.", "error");
            return;
          }
          const ori = {
            id: newId("ORI"),
            prescripteur_utilisateur_id: currentUser.id,
            partenaire_id: val(form, "partenaire_id"),
            categorie_personne: val(form, "categorie_personne"),
            dispositif: val(form, "dispositif"),
            urgence: val(form, "urgence") || "Normale",
            identite_resume: val(form, "identite_resume"),
            commune: val(form, "commune"),
            motif_orientation: val(form, "motif_orientation"),
            consentement_recueilli: true,
            statut_validation: "EN_ATTENTE",
            commentaire_admin: "",
            personne_id: "",
            date_orientation: new Date().toISOString().slice(0, 10)
          };
          activeTab.crm = "orientations";
          persist((next) => next.orientations.unshift(ori), "Orientation transmise à l'administrateur pour validation.", {
            action: "CREATE_ORIENTATION", entite: "orientations", entite_id: ori.id
          });
          return;
        }

        if (kind === "personne-create") {
          if (!hasWriteAccess("crm") || currentRole === "prescripteur") { announce("Action non autorisée pour ce profil.", "error"); return; }
          const data = new FormData(form);
          if (data.get("rgpd_consentement") !== "true") {
            announce("Le consentement RGPD est obligatoire.", "error");
            return;
          }
          const today = new Date();
          const exp = new Date(today.getFullYear() + 3, today.getMonth(), today.getDate()).toISOString().slice(0, 10);
          const p = {
            id: newId("PER"),
            reference_externe_crm: val(form, "reference_externe_crm"),
            categorie_personne: val(form, "categorie_personne"),
            dispositif: val(form, "dispositif"),
            prenom: val(form, "prenom"),
            nom: val(form, "nom"),
            date_naissance: val(form, "date_naissance"),
            genre: "",
            adresse: "",
            code_postal: val(form, "code_postal"),
            commune: val(form, "commune"),
            telephone: val(form, "telephone"),
            email: val(form, "email"),
            statut_dossier: "A_QUALIFIER",
            foyer_type: val(form, "foyer_type"),
            gir: val(form, "gir"),
            niveau_isolement: Number(val(form, "niveau_isolement") || 3),
            logement_conformite: val(form, "logement_conformite"),
            budget_max_mensuel: Number(val(form, "budget_max_mensuel") || 0),
            mobilite: val(form, "mobilite"),
            projet_resume: val(form, "projet_resume"),
            donnees_specifiques: {},
            rgpd_consentement: true,
            rgpd_consentement_date: today.toISOString().slice(0, 10),
            date_conservation_limite: exp
          };
          activeTab.crm = "personnes";
          persist((next) => next.personnes.unshift(p), "Fiche CRM créée.", { action: "CREATE_PERSONNE", entite: "personnes", entite_id: p.id });
          return;
        }

        if (kind === "candidature-jeune-create") {
          // Ancien formulaire de saisie manuelle supprimé : les candidatures
          // proviennent désormais des formulaires publics (api/demandes.php).
          announce("Utilisez les demandes reçues via le site public (bouton « + Créer la fiche CRM »).", "info");
          return;
        }

        if (kind === "erp-create" || kind === "erp-km") {
          if (!hasWriteAccess("erp")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const isKm = kind === "erp-km";
          const km = Number(val(form, "km_parcourus") || 0);
          const bareme = Number(val(form, "bareme_km") || 0.46);
          const montant = isKm ? Math.round(km * bareme * 100) / 100 : Number(val(form, "montant"));
          const ecriture = {
            id: newId("CPT"),
            code_basicompta: isKm ? "625-KM" : val(form, "code_basicompta"),
            date_operation: val(form, "date_operation"),
            type_flux: isKm ? "DEPENSE" : val(form, "type_flux"),
            categorie_compta: isKm ? "NOTE_FRAIS_KM" : val(form, "categorie_compta"),
            montant,
            statut_paiement: isKm ? "EN_ATTENTE_VALIDATION" : val(form, "statut_paiement"),
            km_parcourus: isKm ? km : "",
            bareme_km: isKm ? bareme : "",
            personne_id: isKm ? "" : val(form, "personne_id"),
            binome_id: val(form, "binome_id"),
            utilisateur_id: currentUser.id,
            libelle: val(form, "libelle")
          };
          activeTab.erp = "ecritures";
          persist((next) => next.ecritures_comptables.unshift(ecriture), isKm ? "Note de frais km soumise pour validation." : "Écriture comptable enregistrée.", {
            action: "CREATE_ECRITURE", entite: "ecritures_comptables", entite_id: ecriture.id
          });
          return;
        }

        if (kind === "binome-create") {
          if (!hasWriteAccess("suivis")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const binome = {
            id: newId("BIN"),
            senior_id: val(form, "senior_id"),
            jeune_id: val(form, "jeune_id"),
            referent_utilisateur_id: val(form, "referent_utilisateur_id"),
            partenaire_id: val(form, "partenaire_id"),
            commune: val(form, "commune"),
            formule: val(form, "formule"),
            etape_courante: 1,
            statut: "EN_COURS",
            date_signature: val(form, "date_signature"),
            date_debut: val(form, "date_debut"),
            date_fin_prevue: val(form, "date_fin_prevue"),
            date_fin_reelle: "",
            contrepartie_mensuelle: Number(val(form, "contrepartie_mensuelle") || 0),
            charges_mensuelles: Number(val(form, "charges_mensuelles") || 0),
            frais_suivi_mensuels: Number(val(form, "frais_suivi_mensuels") || 10),
            depot_garantie: Number(val(form, "depot_garantie") || 0),
            prochaine_visite: val(form, "prochaine_visite"),
            commentaire: ""
          };
          activeTab.suivis = "binomes";
          persist((next) => next.binomes.unshift(binome), "Binôme créé.", { action: "CREATE_BINOME", entite: "binomes", entite_id: binome.id });
          return;
        }

        if (kind === "etape-suivi-create") {
          if (!hasWriteAccess("suivis")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const fd = new FormData(form);
          const rdvCode = val(form, "rdv_code") || RDV_TYPES[0][0];
          const binomeId = val(form, "binome_id");
          const personneId = val(form, "personne_id");
          if (!binomeId && !personneId) {
            announce("Choisissez un binôme ou une personne.", "error");
            return;
          }
          const etapeNum = RDV_TYPES.findIndex(([c]) => c === rdvCode) + 1;
          const trames = state.trames_formulaires.filter((t) => t.code_formulaire === rdvCode && t.actif);
          const collect = (f, suffix) => {
            const key = `tr_${f.cle_champ}${suffix}`;
            return f.type_champ === "checks" ? fd.getAll(key).map(String) : String(fd.get(key) || "").trim();
          };
          const reponses = {};
          trames.forEach((f) => {
            if (f.double_saisie) {
              reponses[f.cle_champ] = { senior: collect(f, "__senior"), jeune: collect(f, "__jeune") };
            } else {
              reponses[f.cle_champ] = collect(f, "");
            }
          });
          const etape = {
            id: newId("SUIVI"),
            binome_id: binomeId,
            personne_id: personneId,
            rdv_code: rdvCode,
            etape_numero: etapeNum,
            type_rendez_vous: RDV_LABELS[rdvCode] || rdvCode,
            date_rendez_vous: val(form, "date_rendez_vous"),
            intervenant_utilisateur_id: currentUser.id,
            duree_heures: 1,
            note_senior: val(form, "note_senior") === "" ? null : Number(val(form, "note_senior")),
            note_jeune: val(form, "note_jeune") === "" ? null : Number(val(form, "note_jeune")),
            mediation_requise: rdvCode === "MEDIATION",
            frais_suivi_a_jour: val(form, "frais_suivi_a_jour") === "true",
            prochaine_visite: val(form, "prochaine_visite"),
            reponses
          };
          activeTab.suivis = "binomes";
          persist((next) => {
            next.etapes_suivi.unshift(etape);
            const b = next.binomes.find((x) => x.id === etape.binome_id);
            if (b) {
              b.etape_courante = Math.max(Number(b.etape_courante || 1), etapeNum);
              if (etape.prochaine_visite) b.prochaine_visite = etape.prochaine_visite;
              if (rdvCode === "FIN_COHABITATION") b.statut = "TERMINE";
              if (rdvCode === "MEDIATION") b.statut = "MEDIATION";
            }
          }, `Rendez-vous « ${etape.type_rendez_vous} » enregistré.`);
          return;
        }

        if (kind === "doc-generate") {
          if (!hasWriteAccess("suivis")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const binomeId = val(form, "binome_id");
          const modCode = val(form, "modele_code");
          const binome = state.binomes.find((b) => b.id === binomeId);
          const modele = state.modeles_documents.find((m) => m.code_modele === modCode);
          if (!binome || !modele) return;
          const rendered = renderTemplateString(modele.contenu_template, binome);
          const doc = {
            id: newId("DOC"),
            binome_id: binomeId,
            modele_code: modCode,
            intitule: `${modele.titre} — ${binomeLabel(binomeId)}`,
            jeton_signature: newId("SIG"),
            statut_signature: "BROUILLON",
            signe_le: "",
            contenu_rendu: rendered,
            lien_fichier: ""
          };
          previewDocHtml = rendered;
          persist((next) => next.documents_signature.unshift(doc), "Document généré depuis le modèle {{variables}}.");
          return;
        }

        if (kind === "satisfaction-create") {
          if (!hasWriteAccess("satisfaction")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const rep = {
            id: newId("SAT"),
            campagne_id: val(form, "campagne_id"),
            binome_id: val(form, "binome_id"),
            role_repondant: val(form, "role_repondant"),
            date_reponse: val(form, "date_reponse"),
            satisfaction_globale: Number(val(form, "satisfaction_globale")),
            relation_note: Number(val(form, "relation_note")),
            charte_note: Number(val(form, "charte_note")),
            accompagnement_note: Number(val(form, "accompagnement_note")),
            recommande: val(form, "recommande") === "true",
            poursuivre: "Oui",
            reponses_detail: {
              isolement: val(form, "isolement"),
              securite: Number(val(form, "securite")),
              aide_etudes: Number(val(form, "aide_etudes")),
              commentaire: val(form, "commentaire")
            }
          };
          activeTab.satisfaction = "reponses";
          persist((next) => next.reponses_satisfaction.unshift(rep), "Réponse de satisfaction enregistrée.");
          return;
        }

        if (kind === "campagne-create") {
          if (!hasWriteAccess("satisfaction")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const c = { id: newId("CAMP"), libelle: val(form, "libelle"), date_debut: val(form, "date_debut"), date_fin: val(form, "date_fin"), statut: val(form, "statut") };
          persist((next) => next.campagnes_satisfaction.unshift(c), "Campagne semestrielle créée.");
          return;
        }

        if (kind === "event-create") {
          if (!hasWriteAccess("evenements")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const fd = new FormData(form);
          const ev = {
            id: newId("EVT"),
            titre: val(form, "titre"),
            type_evenement: val(form, "type_evenement"),
            date_evenement: val(form, "date_evenement"),
            heure_debut: val(form, "heure_debut"),
            heure_fin: val(form, "heure_fin"),
            lieu: val(form, "lieu"),
            commune: val(form, "commune"),
            places_prevues: Number(val(form, "places_prevues") || 0),
            animateurs: val(form, "animateurs"),
            jeton_public: newId("PUB").toLowerCase(),
            commentaires: val(form, "commentaires"),
            partenaire_ids: fd.getAll("partenaire_ids").map(String)
          };
          activeTab.evenements = "events";
          persist((next) => next.evenements.unshift(ev), "Événement créé.");
          return;
        }

        if (kind === "participant-tablet") {
          if (!hasWriteAccess("evenements")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const fd = new FormData(form);
          if (fd.get("rgpd_consentement") !== "true") {
            announce("Le consentement RGPD est obligatoire.", "error");
            return;
          }
          const part = {
            id: newId("PART"),
            evenement_id: val(form, "evenement_id"),
            personne_id: "",
            date_inscription: new Date().toISOString().slice(0, 10),
            nom_prenom: val(form, "nom_prenom"),
            categorie_public: val(form, "categorie_public"),
            tranche_age: val(form, "tranche_age"),
            commune: val(form, "commune"),
            telephone: val(form, "telephone"),
            email: val(form, "email"),
            source_connaissance: val(form, "source_connaissance"),
            souhaite_recontact: val(form, "souhaite_recontact") === "true",
            role_recontact: val(form, "role_recontact"),
            rgpd_consentement: true
          };
          persist((next) => next.participants_evenement.unshift(part), `Inscription de ${part.nom_prenom} enregistrée ! Formulaire prêt pour le participant suivant.`);
          return;
        }

        if (kind === "partenaire-create") {
          if (!hasWriteAccess("partenaires")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const fd = new FormData(form);
          const p = {
            id: newId("PAR"),
            nom_structure: val(form, "nom_structure"),
            categorie: val(form, "categorie"),
            est_prescripteur: fd.get("est_prescripteur") === "true",
            est_partenaire_operationnel: fd.get("est_partenaire_operationnel") === "true",
            est_financeur: fd.get("est_financeur") === "true",
            formalise: fd.get("formalise") === "true",
            date_formalisation: val(form, "date_formalisation"),
            contact_nom: val(form, "contact_nom"),
            contact_fonction: val(form, "contact_fonction"),
            email: val(form, "email"),
            telephone: val(form, "telephone"),
            historique_notes: val(form, "historique_notes"),
            prochaine_action: val(form, "prochaine_action"),
            echeance_action: val(form, "echeance_action"),
            dernier_echange: new Date().toISOString().slice(0, 10),
            rgpd_consentement: true
          };
          activeTab.partenaires = "liste";
          persist((next) => next.partenaires.unshift(p), "Partenaire ajouté.");
          return;
        }

        if (kind === "partenaire-relance") {
          if (!hasWriteAccess("partenaires")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const id = form.dataset.id;
          persist((next) => {
            const p = next.partenaires.find((x) => x.id === id);
            if (p) {
              p.prochaine_action = val(form, "prochaine_action");
              p.echeance_action = val(form, "echeance_action");
              p.historique_notes = val(form, "historique_notes");
              p.dernier_echange = new Date().toISOString().slice(0, 10);
            }
          }, "Relance et historique partenaire mis à jour.");
          return;
        }

        if (kind === "funding-create") {
          if (currentRole !== "admin") { announce("Seul l'administrateur peut créer une convention financeur.", "error"); return; }
          const fd = new FormData(form);
          const conv = {
            id: newId("FIN"),
            partenaire_id: "",
            nom_financeur: val(form, "nom_financeur"),
            dispositif_objet: val(form, "dispositif_objet"),
            montant_accorde: Number(val(form, "montant_accorde") || 0),
            periode_debut: val(form, "periode_debut"),
            periode_fin: val(form, "periode_fin"),
            indicateurs_demandes: fd.getAll("indicateurs_demandes").map(String),
            reference_convention: val(form, "reference_convention"),
            actions_financees: val(form, "actions_financees"),
            convention_document: val(form, "convention_document"),
            notes: val(form, "notes")
          };
          persist((next) => next.conventions_financeurs.unshift(conv), "Convention financeur enregistrée.");
          return;
        }

        if (kind === "task-create") {
          if (!hasWriteAccess("agenda")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const t = {
            id: newId("TAC"),
            numero_ordre: state.taches_agenda.length + 1,
            titre: val(form, "titre"),
            mission: "",
            prochaine_action: "",
            priorite: val(form, "priorite"),
            semaine_prevue: val(form, "semaine_prevue"),
            statut: "A_FAIRE",
            fait_le: "",
            temps_estime_heures: Number(val(form, "temps_estime_heures") || 1),
            commentaire: "",
            lie_a_ref: ""
          };
          persist((next) => next.taches_agenda.unshift(t), "Tâche ajoutée à l'agenda.");
          return;
        }

        if (kind === "journal-create") {
          if (!hasWriteAccess("agenda")) { announce("Action non autorisée pour ce profil.", "error"); return; }
          const j = {
            id: newId("JRN"),
            semaine_iso: val(form, "semaine_iso"),
            date_lundi: new Date().toISOString().slice(0, 10),
            auteur_utilisateur_id: currentUser.id,
            heures_travaillees: Number(val(form, "heures_travaillees") || 0),
            energie_note: Number(val(form, "energie_note") || 3),
            charge_note: Number(val(form, "charge_note") || 3),
            ce_qui_a_marche: val(form, "ce_qui_a_marche"),
            ce_qui_a_bloque: val(form, "ce_qui_a_bloque"),
            priorites_semaine_suivante: val(form, "priorites_semaine_suivante"),
            retour_president: "",
            decisions_engagements: ""
          };
          persist((next) => next.journaux_hebdo.unshift(j), "Journal hebdomadaire enregistré.");
          return;
        }

        if (kind === "journal-retour") {
          if (currentRole !== "admin") { announce("Seul l'administrateur saisit le retour encadrement président.", "error"); return; }
          const id = form.dataset.id;
          persist((next) => {
            const j = next.journaux_hebdo.find((x) => x.id === id);
            if (j) {
              j.retour_president = val(form, "retour_president");
              j.decisions_engagements = val(form, "decisions_engagements");
            }
          }, "Retour encadrement président enregistré.");
          return;
        }

        if (kind === "user-create") {
          if (currentRole !== "admin") { announce("Action réservée à l'administrateur.", "error"); return; }
          const u = {
            id: newId("USR"),
            nom_complet: val(form, "nom_complet"),
            email: val(form, "email"),
            role: val(form, "role"),
            partenaire_id: val(form, "partenaire_id"),
            actif: true
          };
          persist((next) => next.utilisateurs.push(u), "Utilisateur de démonstration créé.", { action: "CREATE_USER", entite: "utilisateurs", entite_id: u.id });
          return;
        }

        if (kind === "trame-add") {
          if (currentRole !== "admin") { announce("Action réservée à l'administrateur.", "error"); return; }
          const typeChamp = val(form, "type_champ");
          const optionsCsv = val(form, "options_csv");
          const newField = {
            id: newId("TR"),
            code_formulaire: val(form, "code_formulaire"),
            section: val(form, "section") || "Complément",
            ordre_affichage: state.trames_formulaires.length + 1,
            cle_champ: val(form, "cle_champ").replace(/[^a-zA-Z0-9_]/g, "_"),
            libelle: val(form, "libelle"),
            type_champ: typeChamp,
            options_json: ["select", "checks"].includes(typeChamp) && optionsCsv
              ? optionsCsv.split(",").map((s) => s.trim()).filter(Boolean)
              : null,
            obligatoire: form.querySelector('[name="obligatoire"]') ? Boolean(form.querySelector('[name="obligatoire"]').checked) : false,
            double_saisie: form.querySelector('[name="double_saisie"]') ? Boolean(form.querySelector('[name="double_saisie"]').checked) : false,
            aide: val(form, "aide"),
            format_brut: typeChamp,
            actif: true
          };
          persist((next) => next.trames_formulaires.push(newField), "Champ ajouté à la trame.");
          return;
        }

        if (kind === "modele-edit") {
          if (currentRole !== "admin") { announce("Action réservée à l'administrateur.", "error"); return; }
          const id = form.dataset.id;
          persist((next) => {
            const m = next.modeles_documents.find((x) => x.id === id);
            if (m) m.contenu_template = val(form, "contenu_template");
          }, "Modèle de document {{variables}} mis à jour.");
        }
      }

      /* ======================================================================
         14. ÉCOUTEURS D'ÉVÉNEMENTS GLOBAUX
         ====================================================================== */
      document.addEventListener("click", (event) => {
        if (event.target === appOverview) { closeAppOverview(true); return; }
        const btn = event.target.closest("button");
        if (!btn) return;

        if (btn.dataset.demoRole) { startSession(btn.dataset.demoRole); return; }
        if (btn.dataset.tabApp && btn.dataset.tabId) { activeTab[btn.dataset.tabApp] = btn.dataset.tabId; renderApp(currentApp); return; }
        if (btn.dataset.openApp) {
          if (btn.dataset.openTab) activeTab[btn.dataset.openApp] = btn.dataset.openTab;
          openApp(btn.dataset.openApp, true);
          return;
        }
        if (btn.dataset.app && currentUser) { openApp(btn.dataset.app, !btn.closest("#app-nav")); return; }
        if (btn.dataset.overviewApp) { const id = btn.dataset.overviewApp; closeAppOverview(false, () => openApp(id, true)); return; }
        if (btn.dataset.action === "activities") { toggleAppOverview(); return; }
        if (btn.dataset.action === "close-overview") { closeAppOverview(true); return; }
        if (btn.id === "switch-profile") { endSession(); return; }
        if (btn.dataset.selectPerson) { selectedCrmPersonId = btn.dataset.selectPerson; renderApp("crm"); return; }
        if (btn.dataset.selectPartenaire) { selectedPartenaireId = btn.dataset.selectPartenaire; renderApp("partenaires"); return; }

        if (btn.dataset.action === "crm-validate-ori") {
          if (!getModulePermission("crm").peut_valider) { announce("Validation réservée à l'administrateur ou aux membres habilités.", "error"); return; }
          const ori = state.orientations.find((o) => o.id === btn.dataset.id);
          if (!ori || ori.personne_id) return;
          const parts = ori.identite_resume.split(/\s+/);
          const prenom = parts.shift() || ori.identite_resume;
          const nom = parts.join(" ") || "Prescrit";
          const newPerId = newId("PER");
          persist((next) => {
            const target = next.orientations.find((o) => o.id === ori.id);
            next.personnes.unshift({
              id: newPerId, reference_externe_crm: "", categorie_personne: ori.categorie_personne,
              dispositif: ori.dispositif, prenom, nom, commune: ori.commune,
              statut_dossier: "ADMISSIBLE", projet_resume: ori.motif_orientation,
              donnees_specifiques: {}, rgpd_consentement: ori.consentement_recueilli,
              rgpd_consentement_date: new Date().toISOString().slice(0, 10)
            });
            target.statut_validation = "VALIDEE";
            target.personne_id = newPerId;
            target.commentaire_admin = "Orientation validée et convertie en fiche CRM.";
          }, `Orientation validée et fiche CRM créée (${newPerId}).`, { action: "VALIDATION_ORIENTATION", entite: "orientations", entite_id: ori.id });
          return;
        }

        if (btn.dataset.action === "crm-complement-ori" || btn.dataset.action === "crm-refuse-ori") {
          if (!getModulePermission("crm").peut_valider) { announce("Action réservée à la validation.", "error"); return; }
          const isRefuse = btn.dataset.action === "crm-refuse-ori";
          const note = window.prompt(isRefuse ? "Motif de refus :" : "Complément demandé au prescripteur :", "");
          if (note === null) return;
          persist((next) => {
            const target = next.orientations.find((o) => o.id === btn.dataset.id);
            if (target) {
              target.statut_validation = isRefuse ? "NON_RETENUE" : "COMPLEMENT_DEMANDE";
              target.commentaire_admin = note.trim();
            }
          }, isRefuse ? "Orientation marquée non retenue." : "Complément demandé au prescripteur.");
          return;
        }

        if (btn.dataset.action === "erp-validate" || btn.dataset.action === "erp-mark-paid") {
          if (!getModulePermission("erp").peut_valider) { announce("Validation financière non autorisée.", "error"); return; }
          persist((next) => {
            const e = next.ecritures_comptables.find((x) => x.id === btn.dataset.id);
            if (e) e.statut_paiement = "ENREGISTRE";
          }, "Écriture validée / encaissée.");
          return;
        }

        if (btn.dataset.action === "go-satisfaction-from-suivi") {
          const sel = document.getElementById("et-bin");
          prefillSatisfactionBinomeId = sel ? sel.value : "";
          activeTab.satisfaction = "saisir";
          openApp("satisfaction", true);
          return;
        }

        if (btn.dataset.action === "doc-preview" || btn.dataset.action === "doc-print") {
          const doc = state.documents_signature.find((d) => d.id === btn.dataset.id);
          if (!doc) return;
          previewDocHtml = doc.contenu_rendu || doc.intitule;
          if (btn.dataset.action === "doc-print") { renderApp("suivis"); window.print(); }
          else renderApp("suivis");
          return;
        }

        if (btn.dataset.action === "doc-mark-signed") {
          if (!hasWriteAccess("suivis")) { announce("Action non autorisée.", "error"); return; }
          persist((next) => {
            const d = next.documents_signature.find((x) => x.id === btn.dataset.id);
            if (d) { d.statut_signature = "SIGNE"; d.signe_le = new Date().toISOString(); }
          }, "Document marqué comme signé.");
          return;
        }

        if (btn.dataset.action === "enter-tablet") { tabletEventId = btn.dataset.id; renderApp("evenements", true); return; }
        if (btn.dataset.action === "exit-tablet") { tabletEventId = ""; renderApp("evenements", true); return; }

        if (btn.dataset.action === "part-to-crm") {
          if (!hasWriteAccess("crm") || currentRole === "prescripteur") { announce("Action non autorisée.", "error"); return; }
          const part = state.participants_evenement.find((p) => p.id === btn.dataset.id);
          if (!part || part.personne_id) return;
          const parts = part.nom_prenom.split(/\s+/);
          const prenom = parts.shift() || part.nom_prenom;
          const nom = parts.join(" ") || "Événement";
          const perId = newId("PER");
          persist((next) => {
            const target = next.participants_evenement.find((p) => p.id === part.id);
            next.personnes.unshift({
              id: perId, reference_externe_crm: "",
              categorie_personne: part.categorie_public === "SENIOR" ? "senior" : "jeune",
              dispositif: "A_QUALIFIER", prenom, nom, commune: part.commune,
              telephone: part.telephone, email: part.email, statut_dossier: "A_QUALIFIER",
              projet_resume: `Recontact depuis événement (${part.role_recontact})`,
              donnees_specifiques: {}, rgpd_consentement: part.rgpd_consentement,
              rgpd_consentement_date: part.date_inscription
            });
            target.personne_id = perId;
          }, `Contact transféré dans le CRM (${perId}).`);
          return;
        }

        if (btn.dataset.action === "demande-to-crm") {
          if (!hasWriteAccess("crm") || currentRole === "prescripteur") { announce("Action non autorisée.", "error"); return; }
          const idx = Number(btn.dataset.idx);
          const d = (demandesSite || [])[idx];
          if (!d || (d.type !== "jeune" && d.type !== "accueillant")) return;
          const c = d.champs || {};
          const isJeune = d.type === "jeune";
          const nomComplet = String(c.nom_complet || `${c.prenom || ""} ${c.nom || ""}`.trim() || "").trim();
          const espace = nomComplet.indexOf(" ");
          const prenom = isJeune ? String(c.prenom || "") : (espace > 0 ? nomComplet.slice(0, espace) : "");
          const nom = isJeune ? String(c.nom || "") : (espace > 0 ? nomComplet.slice(espace + 1) : nomComplet);
          const communes = Array.isArray(c.communes_recherche) ? c.communes_recherche : [];
          const commune = String(c.commune || communes[0] || "");
          const perId = newId("PER");
          const spec = {};
          const clesIgnorees = new Set(["prenom", "nom", "nom_complet", "telephone", "email", "date_naissance", "consentement_rgpd", "website", "commune", "communes_recherche"]);
          Object.keys(c).forEach((k) => { if (!clesIgnorees.has(k)) spec[k] = c[k]; });
          spec.reference_demande = d.reference;
          spec.date_reception_demande = d.date_reception;
          persist((next) => {
            next.personnes.unshift({
              id: perId, reference_externe_crm: "",
              categorie_personne: isJeune ? "jeune" : "senior",
              dispositif: isJeune ? String(c.formule_recherchee || "CIS") : String(c.formule_envisagee || "cohabitation"),
              prenom, nom,
              date_naissance: String(c.date_naissance || ""),
              commune,
              telephone: String(c.telephone || ""),
              email: String(c.email || ""),
              statut_dossier: "A_QUALIFIER",
              budget_max_mensuel: isJeune ? Number(String(c.budget_max || "").replace(/[^\d.]/g, "") || 0) : 0,
              projet_resume: isJeune ? String(c.motifs_projet || c.presentation || "") : String(c.motifs_accueil || c.jeune_ideal || ""),
              donnees_specifiques: spec,
              rgpd_consentement: true,
              rgpd_consentement_date: String(d.date_reception || "").slice(0, 10)
            });
          }, `Demande ${d.reference} convertie en fiche CRM (${perId}).`);
          return;
        }

        if (btn.dataset.action === "task-done" || btn.dataset.action === "task-plan-now") {
          if (!hasWriteAccess("agenda")) { announce("Action non autorisée.", "error"); return; }
          const isDone = btn.dataset.action === "task-done";
          persist((next) => {
            const t = next.taches_agenda.find((x) => x.id === btn.dataset.id);
            if (t) {
              if (isDone) { t.statut = "FAIT"; t.fait_le = new Date().toISOString().slice(0, 10); }
              else t.semaine_prevue = getIsoWeekCode();
            }
          }, isDone ? "Tâche marquée FAIT." : "Tâche planifiée sur la semaine en cours.");
          return;
        }

        if (btn.dataset.action === "trame-toggle" || btn.dataset.action === "trame-req") {
          if (currentRole !== "admin") { announce("Action réservée à l'administrateur.", "error"); return; }
          const isReq = btn.dataset.action === "trame-req";
          persist((next) => {
            const f = next.trames_formulaires.find((x) => x.id === btn.dataset.id);
            if (f) { if (isReq) f.obligatoire = !f.obligatoire; else f.actif = !f.actif; }
          }, "Trame mise à jour.");
          return;
        }

        if (btn.dataset.action === "export-zoho-csv" || btn.dataset.action === "export-zoho-xls") {
          const rows = [
            ["reference_externe_crm", "categorie_personne", "dispositif", "prenom", "nom", "commune", "email", "telephone", "statut_dossier"],
            ...state.personnes.map((p) => [p.reference_externe_crm, p.categorie_personne, p.dispositif, p.prenom, p.nom, p.commune, p.email, p.telephone, p.statut_dossier])
          ];
          if (btn.dataset.action === "export-zoho-xls") exportExcelXml("coab-crm-export.xls", "CRM_Externe", rows);
          else exportCsv("coab-crm-export.csv", rows);
          announce("Export Cohabilis CRM généré.", "success");
          return;
        }

        if (btn.dataset.action === "export-basicompta-csv" || btn.dataset.action === "export-basicompta-xls") {
          const rows = [
            ["code_basicompta", "date_operation", "type_flux", "categorie_compta", "libelle", "montant", "statut_paiement"],
            ...state.ecritures_comptables.map((e) => [e.code_basicompta, e.date_operation, e.type_flux, e.categorie_compta, e.libelle, e.montant, e.statut_paiement])
          ];
          if (btn.dataset.action === "export-basicompta-xls") exportExcelXml("coab-basicompta.xls", "BasiCompta", rows);
          else exportCsv("coab-basicompta.csv", rows);
          announce("Export BasiCompta généré.", "success");
          return;
        }

        // Création rapide de convention depuis le référentiel financeurs
        // (onglet Financements du classeur) ou un partenaire « financeur ».
        const STATUTS_CONVENTION_BTN = ["Obtenu", "En attente", "À préparer"];
        const referentielFinancements = () => (REFERENTIELS.financements || []).filter((f) => f && f.financeur && STATUTS_CONVENTION_BTN.includes(f.statut));
        const creerConvention = (nom, opts) => {
          const annee = new Date().getFullYear();
          const debut = opts.debut || `${annee}-01-01`;
          const fin = opts.fin || `${annee}-12-31`;
          const partenaire = state.partenaires.find((p) =>
            String(p.nom_structure || "").trim().toLowerCase() === String(nom || "").trim().toLowerCase()
          );
          const conv = {
            id: newId("FIN"),
            partenaire_id: partenaire ? partenaire.id : "",
            nom_financeur: nom,
            dispositif_objet: opts.objet || "",
            montant_accorde: Number(opts.montant || 0),
            periode_debut: debut,
            periode_fin: fin,
            indicateurs_demandes: [],
            reference_convention: opts.reference || "",
            actions_financees: "",
            convention_document: opts.convention || "",
            notes: opts.notes || ""
          };
          persist((next) => next.conventions_financeurs.unshift(conv), `Convention « ${nom} » créée pour la période ${debut} → ${fin}.`);
          selectedFundingId = conv.id;
        };

        if (btn.dataset.action === "funding-from-ref") {
          if (currentRole !== "admin") { announce("Action réservée à l'administrateur.", "error"); return; }
          const f = referentielFinancements()[Number(btn.dataset.refIdx)];
          if (!f) return;
          creerConvention(f.financeur, {
            objet: f.objet, montant: f.montant, debut: f.debut_periode || undefined, fin: f.date_bilan || undefined,
            reference: f.convention || f.depot || "",
            notes: [f.reponse, f.prochaine_etape ? `Prochaine étape : ${f.prochaine_etape}` : "", f.indicateurs ? `Indicateurs : ${f.indicateurs}` : ""].filter(Boolean).join(" — ")
          });
          return;
        }

        if (btn.dataset.action === "funding-from-partner") {
          if (currentRole !== "admin") { announce("Action réservée à l'administrateur.", "error"); return; }
          const p = state.partenaires.find((x) => x.id === btn.dataset.partnerId);
          if (!p) return;
          creerConvention(p.nom_structure, {
            objet: "Convention partenaire financeur — à compléter",
            notes: `Partenaire référencé comme financeur dans l'app Partenaires.${p.contact_nom ? ` Contact : ${p.contact_nom}.` : ""}`
          });
          return;
        }

        if (btn.dataset.action === "export-bilan-csv" || btn.dataset.action === "export-bilan-xls" || btn.dataset.action === "print-bilan") {
          if (btn.dataset.action === "print-bilan") { window.print(); return; }
          const selected = state.conventions_financeurs.find((f) => f.id === selectedFundingId);
          const s = selected ? selected.periode_debut : periodStart;
          const e = selected ? selected.periode_fin : periodEnd;
          const kpi = computeIndicators(s, e);
          const list = selected && selected.indicateurs_demandes.length ? INDICATORS_K.filter((k) => selected.indicateurs_demandes.includes(k.code)) : INDICATORS_K;
          const by = Number(String(e || "").slice(0, 4)) || new Date().getFullYear();
          const rows = [["Code", "Indicateur", "Résultat", `Cible ${by}`, "Début", "Fin"], ...list.map((k) => [k.code, k.label, kpi[k.code], k.targets[by] || k.targets[2026] || "—", s, e])];
          if (btn.dataset.action === "export-bilan-xls") exportExcelXml(`coab-bilan-${s}-${e}.xls`, "Bilan_COAB", rows);
          else exportCsv(`coab-bilan-${s}-${e}.csv`, rows);
          announce("Bilan exporté.", "success");
          return;
        }

        if (btn.dataset.action === "import-zoho-csv") {
          if (!hasWriteAccess("crm") || currentRole === "prescripteur") { announce("Action non autorisée.", "error"); return; }
          const raw = (document.getElementById("zoho-csv-input") && document.getElementById("zoho-csv-input").value || "").trim();
          if (!raw) { announce("Collez des lignes CSV avant d'importer.", "error"); return; }
          const lines = raw.split(/\r?\n/).filter((l) => l.trim());
          let count = 0;
          persist((next) => {
            lines.forEach((line) => {
              const cols = line.split(";").map((c) => c.trim().replace(/^"|"$/g, ""));
              if (cols[0] === "reference_externe_crm" || cols.length < 5) return;
              next.personnes.unshift({
                id: newId("PER"), reference_externe_crm: cols[0] || "",
                categorie_personne: ["senior", "jeune", "adulte_30_plus_cts"].includes(cols[1]) ? cols[1] : "jeune",
                dispositif: cols[2] || "A_QUALIFIER", prenom: cols[3] || "Import", nom: cols[4] || "Import",
                commune: cols[5] || "", email: cols[6] || "", telephone: cols[7] || "",
                statut_dossier: "A_QUALIFIER", donnees_specifiques: {}, rgpd_consentement: true
              });
              count++;
            });
          }, `${count} fiche(s) importée(s) depuis CSV.`, { action: "IMPORT_XLSX", entite: "personnes", entite_id: `${count}` });
          return;
        }

        if (btn.dataset.action === "export-json") {
          downloadFile("coab-demo-local.json", "application/json", JSON.stringify(state, null, 2));
          announce("Export JSON complet téléchargé.", "success");
          return;
        }

        if (btn.dataset.action === "rgpd-purge") {
          if (currentRole !== "admin") { announce("Purge RGPD réservée à l'administrateur.", "error"); return; }
          const today = new Date().toISOString().slice(0, 10);
          const expired = state.personnes.filter((p) => p.date_conservation_limite && p.date_conservation_limite < today);
          if (!window.confirm(`Purger ${expired.length} fiche(s) expirée(s) ? L'action sera tracée dans journal_audit_rgpd.`)) return;
          persist((next) => {
            next.personnes = next.personnes.filter((p) => !(p.date_conservation_limite && p.date_conservation_limite < today));
          }, `${expired.length} fiche(s) purgée(s) avec traçabilité RGPD.`, { action: "PURGE_RGPD", entite: "personnes", entite_id: String(expired.length) });
          return;
        }

        // --- CMS : contenu du site public ---
        if (btn.dataset.action === "contenu-save") {
          if (currentRole !== "admin") { announce("Action réservée à l'administrateur.", "error"); return; }
          if (!contenuSite) { announce("Contenu non chargé (API indisponible).", "error"); return; }
          const payload = collecterContenuSite();
          fetch("../api/contenu.php", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          }).then((r) => {
            if (!r.ok) throw new Error(String(r.status));
            contenuSite = payload;
            contenuSiteSauvegarde = true;
            announce("Contenu du site enregistré — visible sur le site public au prochain chargement.", "success");
            renderApp("parametres");
          }).catch(() => announce("Enregistrement impossible (API indisponible ou serveur non démarré).", "error"));
          return;
        }

        const contenuAdd = {
          "contenu-add-temoignage": () => contenuSite.temoignages.push({ id: `tem-${Date.now()}`, titre: "", meta: "", actif: true, citations: [{ texte: "", auteur: "", role: "", surligne: false }] }),
          "contenu-add-photo": () => contenuSite.photos.push({ cle: "", src: "", alt: "", legende: "" }),
          "contenu-add-video": () => contenuSite.videos.push({ id: `vid-${Date.now()}`, titre: "", url: "", actif: true })
        };
        if (contenuAdd[btn.dataset.action]) {
          if (currentRole !== "admin") { announce("Action réservée à l'administrateur.", "error"); return; }
          if (!contenuSite) { announce("Contenu non chargé.", "error"); return; }
          contenuAdd[btn.dataset.action]();
          renderApp("parametres");
          return;
        }

        const contenuDel = { "contenu-del-temoignage": "temoignages", "contenu-del-photo": "photos", "contenu-del-video": "videos" };
        if (contenuDel[btn.dataset.action]) {
          if (currentRole !== "admin") { announce("Action réservée à l'administrateur.", "error"); return; }
          if (!contenuSite) return;
          contenuSite[contenuDel[btn.dataset.action]].splice(Number(btn.dataset.idx), 1);
          renderApp("parametres");
          return;
        }

        if (btn.dataset.action === "reset-demo-confirm") {
          if (currentRole !== "admin") { announce("Action réservée à l'administrateur.", "error"); return; }
          if (!window.confirm("Réinitialiser toutes les tables locales avec le jeu de données fictives initial ?")) return;
          localStorage.removeItem(STORAGE_KEY);
          state = initialState();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          announce(DEMO_MODE ? "Jeu de données de démonstration réinitialisé." : "Données réinitialisées.", "success");
          renderApp(currentApp);
          return;
        }

        if (btn.dataset.action === "recover-storage") {
          localStorage.removeItem(STORAGE_KEY);
          state = initialState();
          storageIssue = "";
          showStorageError();
          announce("Base locale réinitialisée.", "success");
          return;
        }

        // Réglages du dock (position, masquage, thème)
        if (btn.id === "btn-position") {
          const left = document.body.classList.toggle("dock-left");
          btn.textContent = left ? "Dock : Gauche" : "Dock : Bas";
          btn.setAttribute("aria-pressed", String(left));
          return;
        }
        if (btn.id === "btn-autohide") {
          const en = dockHost.classList.toggle("auto-hide");
          btn.setAttribute("aria-pressed", String(en));
          return;
        }
        if (btn.id === "theme-toggle") {
          const dk = document.body.classList.toggle("dark-mode");
          btn.setAttribute("aria-pressed", String(dk));
          btn.textContent = dk ? "Thème clair" : "Thème sombre";
          return;
        }
        if (btn.dataset.dockAction) {
          const app = contextApp;
          dockContextMenu.hidden = true;
          if (!app) return;
          if (btn.dataset.dockAction === "open") openApp(app, true);
          else if (btn.dataset.dockAction === "close") appWindow.hidden = true;
          else if (btn.dataset.dockAction === "reset-order") { dockOrders.delete(currentRole); renderNav(); }
          else {
            const ord = currentDockOrder();
            const i = ord.indexOf(app);
            if (i >= 0) {
              ord.splice(i, 1);
              if (btn.dataset.dockAction === "move-first") ord.unshift(app);
              else ord.push(app);
              dockOrders.set(currentRole, ord);
              renderNav();
            }
          }
        }
      });

      document.addEventListener("change", (event) => {
        if (event.target.matches("[data-period-start]")) { periodStart = event.target.value; selectedFundingId = ""; renderApp(currentApp); return; }
        if (event.target.matches("[data-period-end]")) { periodEnd = event.target.value; selectedFundingId = ""; renderApp(currentApp); return; }
        if (event.target.matches("[data-funding-select]")) { selectedFundingId = event.target.value; renderApp("financeurs"); return; }
        if (event.target.matches("[data-trame-select]")) { selectedTrameCode = event.target.value; renderApp("parametres"); return; }
        if (event.target.matches("[data-rdv-select]")) { searchFilters.suivi_rdv = event.target.value; renderApp("suivis"); return; }

        if (event.target.id === "zoho-csv-file" && event.target.files && event.target.files[0]) {
          const reader = new FileReader();
          reader.onload = () => {
            const ta = document.getElementById("zoho-csv-input");
            if (ta) ta.value = String(reader.result || "");
          };
          reader.readAsText(event.target.files[0], "UTF-8");
          return;
        }

        if (event.target.matches("[data-user-switch]")) {
          const u = state.utilisateurs.find((x) => x.id === event.target.value && x.role === currentRole && x.actif);
          if (u) {
            currentUser = u;
            applyActiveUserHeader(u);
            renderApp("accueil");
            announce(`Compte actif basculé sur ${u.nom_complet}.`, "success");
          }
          return;
        }
        if (event.target.matches("[data-person-status]")) {
          if (!hasWriteAccess("crm") || currentRole === "prescripteur") return;
          const pid = event.target.dataset.id;
          const nextStatus = event.target.value;
          persist((next) => {
            const p = next.personnes.find((x) => x.id === pid);
            if (p) p.statut_dossier = nextStatus;
          }, "Statut du dossier CRM mis à jour.", { action: "UPDATE_PERSONNE_STATUT", entite: "personnes", entite_id: pid });
          return;
        }
        if (event.target.matches("[data-binome-status]")) {
          if (!hasWriteAccess("suivis")) return;
          const bid = event.target.dataset.id;
          const nextStatus = event.target.value;
          persist((next) => {
            const b = next.binomes.find((x) => x.id === bid);
            if (b) {
              b.statut = nextStatus;
              if (["TERMINE", "RUPTURE"].includes(nextStatus) && !b.date_fin_reelle) {
                b.date_fin_reelle = new Date().toISOString().slice(0, 10);
              }
            }
          }, "Statut du binôme mis à jour.", { action: "UPDATE_BINOME_STATUT", entite: "binomes", entite_id: bid });
          return;
        }
        if (event.target.matches("[data-hab-toggle]") || event.target.matches("[data-hab-scope]")) {
          if (currentRole !== "admin") return;
          const uid = event.target.dataset.uid;
          const mod = event.target.dataset.mod;
          const prop = event.target.dataset.habToggle;
          persist((next) => {
            let h = next.habilitations_utilisateur.find((x) => x.utilisateur_id === uid && x.module_code === mod);
            if (!h) {
              h = { utilisateur_id: uid, module_code: mod, peut_lire: false, peut_ecrire: false, peut_valider: false, perimetre: "affecte" };
              next.habilitations_utilisateur.push(h);
            }
            if (prop) h[prop] = event.target.checked;
            else h.perimetre = event.target.value;
          }, "Habilitation mise à jour.", { action: "MODIF_HABILITATION", entite: "habilitations_utilisateur", entite_id: `${uid}:${mod}` });
        }
      });

      document.addEventListener("input", (event) => {
        if (event.target.matches("[data-search-app]")) {
          const appKey = event.target.dataset.searchApp;
          searchFilters[appKey] = event.target.value;
          const pos = event.target.selectionStart;
          renderApp(currentApp);
          const inp = appView.querySelector(`[data-search-app="${appKey}"]`);
          if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
        }
      });

      document.addEventListener("submit", (event) => {
        const form = event.target.closest("form[data-form]");
        if (!form) return;
        event.preventDefault();
        handleFormSubmit(form);
      });

      // Drag & drop + menu contextuel du dock
      nav.addEventListener("contextmenu", (event) => {
        const btn = event.target.closest("button[data-app]");
        if (!btn) return;
        event.preventDefault();
        contextApp = btn.dataset.app;
        dockContextMenu.hidden = false;
        dockContextMenu.style.left = `${Math.min(window.innerWidth - 220, event.clientX)}px`;
        dockContextMenu.style.top = `${Math.min(window.innerHeight - 200, event.clientY)}px`;
      });
      nav.addEventListener("dragstart", (event) => {
        const btn = event.target.closest("button[data-app]");
        if (!btn || !event.dataTransfer) return;
        draggedApp = btn.dataset.app;
        event.dataTransfer.setData("text/plain", draggedApp);
      });
      nav.addEventListener("dragover", (event) => {
        if (!draggedApp) return;
        const slot = event.target.closest(".desk-nav__slot");
        if (slot && slot.dataset.appSlot !== draggedApp) event.preventDefault();
      });
      nav.addEventListener("drop", (event) => {
        const slot = event.target.closest(".desk-nav__slot");
        if (!draggedApp || !slot || slot.dataset.appSlot === draggedApp) return;
        event.preventDefault();
        const ord = currentDockOrder();
        ord.splice(ord.indexOf(draggedApp), 1);
        ord.splice(ord.indexOf(slot.dataset.appSlot), 0, draggedApp);
        dockOrders.set(currentRole, ord);
        draggedApp = "";
        renderNav();
      });

      document.addEventListener("pointerdown", (event) => {
        if (!dockContextMenu.hidden && !dockContextMenu.contains(event.target)) dockContextMenu.hidden = true;
        document.querySelectorAll(".gnome-affichage[open]").forEach((d) => { if (!d.contains(event.target)) d.removeAttribute("open"); });
      });

      document.addEventListener("keydown", (event) => {
        if (overviewOpen && event.key === "Escape") { event.preventDefault(); closeAppOverview(true); }
        if (event.key === "Escape" && !dockContextMenu.hidden) { dockContextMenu.hidden = true; }
        if (event.key === "Escape") document.querySelectorAll(".gnome-affichage[open]").forEach((d) => d.removeAttribute("open"));
      });

      appOverviewSearch.addEventListener("input", () => renderOverview(appOverviewSearch.value));

      const clock = document.getElementById("desk-clock");
      const updateClock = () => { clock.textContent = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }); };
      updateClock();
      window.setInterval(updateClock, 30000);

      state = loadState();
      showStorageError();

      // Notifications : sondage des demandes publiques (badge CRM + toast).
      demarrerPollingDemandes();

      // Libellé du mode d'exploitation (démonstration fictive vs prototype local).
      const demoPill = document.querySelector(".gnome-demo-pill");
      if (demoPill) {
        if (DEMO_MODE) {
          demoPill.textContent = "Mode démo — données fictives";
          demoPill.title = "Jeu de données 100 % fictif chargé via ?demo=1. Ne saisissez aucune donnée personnelle réelle.";
        } else {
          demoPill.textContent = "Prototype — stockage local";
          demoPill.title = "Données conservées dans ce navigateur (localStorage). Le branchement sur l'API PHP est prévu lors de la migration MVC.";
        }
      }
      if (!DEMO_MODE && state && state.utilisateurs.length === 0) {
        const note = document.getElementById("profile-store-note");
        if (note) {
          note.hidden = false;
          note.textContent = "Aucun compte utilisateur : les accès seront gérés par le backend PHP lors de la migration MVC. Le mode démo reste disponible via admin.html?demo=1.";
        }
      }
    })();
