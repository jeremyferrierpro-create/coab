/* Référentiels métier COAB — extraits de « Suivi terrain.xlsx » (admin).
   Ne pas modifier à la main : régénérer depuis la source ou via l'app Paramètres. */
window.COAB_REFERENTIELS = {
 "reglages": {
  "DOSSIER_RACINE": "Laisser vide : les dossiers sont créés à côté de cette feuille, dans le même dossier du Drive. Sinon, coller l'adresse d'un autre dossier.",
  "DOSSIER_RENCONTREES": "Nom du sous-dossier des personnes rencontrées (un dossier par personne). Créé automatiquement s'il n'existe pas.",
  "DOSSIER_ACCOMPAGNEES": "Nom du sous-dossier des personnes accompagnées : le dossier de la personne y passe à la signature.",
  "DOSSIER_TERMINEES": "Nom du sous-dossier où passent les personnes quand la cohabitation se termine.",
  "URL_SIGNATURE": "Adresse de la page de signature : à coller après le déploiement du script (étape 3 du mode d'emploi).",
  "SIGNATAIRE_COAB": "Nom qui signe pour COAB (charte et reçus).",
  "FRAIS_SUIVI": "Frais de suivi par défaut (€/mois).",
  "ENVOI_MAILS": "« Brouillon » : les mails (documents signés, reçus) sont préparés dans les brouillons Gmail, à relire puis envoyer. « Envoi direct » : ils partent tout seuls.",
  "SIGNATURE_MAIL": "Signature ajoutée en bas des mails."
 },
 "trames": {
  "Diagnostic senior (1re visite à domicile)": [
   {
    "ordre": 1.0,
    "section": "La personne",
    "question": "Prénom",
    "cle": "prenom",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "Obligatoire pour une nouvelle personne",
    "senior_jeune": ""
   },
   {
    "ordre": 2.0,
    "section": "La personne",
    "question": "Nom",
    "cle": "nom",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 3.0,
    "section": "La personne",
    "question": "Rôle",
    "cle": "role",
    "format": "liste",
    "options": [
     "Senior",
     "Couple de seniors"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 4.0,
    "section": "La personne",
    "question": "Âge",
    "cle": "age",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 5.0,
    "section": "La personne",
    "question": "Adresse",
    "cle": "adresse",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 6.0,
    "section": "La personne",
    "question": "Commune",
    "cle": "commune",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 7.0,
    "section": "La personne",
    "question": "Téléphone",
    "cle": "telephone",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 8.0,
    "section": "La personne",
    "question": "E-mail",
    "cle": "email",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 9.0,
    "section": "La personne",
    "question": "Comment nous a-t-il ou elle connus ?",
    "cle": "connu",
    "format": "liste",
    "options": [
     "Événement",
     "Prescripteur",
     "Bouche-à-oreille",
     "Presse, radio",
     "Site Cohabilis",
     "Réseaux sociaux",
     "Autre"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 10.0,
    "section": "La personne",
    "question": "Orienté(e) par (structure)",
    "cle": "oriente_par",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "Nom exact de la structure, comme dans Contacts",
    "senior_jeune": ""
   },
   {
    "ordre": 11.0,
    "section": "La personne",
    "question": "Accord pour que COAB garde ses données",
    "cle": "consentement",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": true,
    "aide": "À demander à chaque nouvelle personne",
    "senior_jeune": ""
   },
   {
    "ordre": 12.0,
    "section": "Le logement",
    "question": "Type de logement",
    "cle": "logement_type",
    "format": "liste",
    "options": [
     "Maison",
     "Appartement"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 13.0,
    "section": "Le logement",
    "question": "Propriétaire ou locataire",
    "cle": "occupation",
    "format": "liste",
    "options": [
     "Propriétaire",
     "Locataire"
    ],
    "obligatoire": false,
    "aide": "Locataire : il devra prévenir son bailleur",
    "senior_jeune": ""
   },
   {
    "ordre": 14.0,
    "section": "Le logement",
    "question": "Nombre de pièces",
    "cle": "nb_pieces",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 15.0,
    "section": "Le logement",
    "question": "Chambre proposée",
    "cle": "chambre",
    "format": "liste",
    "options": [
     "Conforme",
     "À aménager",
     "Non adaptée"
    ],
    "obligatoire": true,
    "aide": "Meublée, fermée, chauffée, avec fenêtre",
    "senior_jeune": ""
   },
   {
    "ordre": 16.0,
    "section": "Le logement",
    "question": "Espaces partagés (cuisine, salle de bain, séjour…)",
    "cle": "communs",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 17.0,
    "section": "Le logement",
    "question": "Accès : transports, commerces, distance du centre",
    "cle": "transports",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 18.0,
    "section": "Le logement",
    "question": "Animaux, tabac",
    "cle": "animaux_tabac",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 19.0,
    "section": "La vie quotidienne",
    "question": "Vit seul(e) ou en couple",
    "cle": "seul_couple",
    "format": "liste",
    "options": [
     "Seul(e)",
     "En couple"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 20.0,
    "section": "La vie quotidienne",
    "question": "Isolement social (1 très isolé · 5 très entouré)",
    "cle": "isolement",
    "format": "note 1-5",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 21.0,
    "section": "La vie quotidienne",
    "question": "Entourage et fréquence des visites",
    "cle": "entourage",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "Famille, voisins, amis, associations",
    "senior_jeune": ""
   },
   {
    "ordre": 22.0,
    "section": "La vie quotidienne",
    "question": "Aides à domicile déjà en place",
    "cle": "aides",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 23.0,
    "section": "La vie quotidienne",
    "question": "Autonomie (GIR si connu)",
    "cle": "gir",
    "format": "liste",
    "options": [
     "GIR 1",
     "GIR 2",
     "GIR 3",
     "GIR 4",
     "GIR 5",
     "GIR 6",
     "Inconnu"
    ],
    "obligatoire": false,
    "aide": "Seulement si la personne le dit",
    "senior_jeune": ""
   },
   {
    "ordre": 24.0,
    "section": "La vie quotidienne",
    "question": "Rythme de vie (lever, repas, sorties, activités)",
    "cle": "rythme",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 25.0,
    "section": "Le projet",
    "question": "Pourquoi accueillir un jeune ?",
    "cle": "motivations",
    "format": "texte long",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 26.0,
    "section": "Le projet",
    "question": "Attentes (présence, échanges, petits services…)",
    "cle": "attentes",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 27.0,
    "section": "Le projet",
    "question": "Appréhensions, limites",
    "cle": "apprehensions",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 28.0,
    "section": "Le projet",
    "question": "Formule envisagée",
    "cle": "formule",
    "format": "liste",
    "options": [
     "Solidaire",
     "Conviviale",
     "Ne sait pas encore"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 29.0,
    "section": "Le projet",
    "question": "Contrepartie envisagée (€/mois)",
    "cle": "contrepartie_envisagee",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "Repère 2026 : environ 140 €",
    "senior_jeune": ""
   },
   {
    "ordre": 30.0,
    "section": "Le projet",
    "question": "Profil de jeune souhaité",
    "cle": "profil_jeune",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 31.0,
    "section": "Le projet",
    "question": "Chambre disponible à partir du",
    "cle": "dispo",
    "format": "date",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 32.0,
    "section": "Conclusion",
    "question": "Avis de COAB",
    "cle": "avis",
    "format": "liste",
    "options": [
     "Favorable",
     "À revoir",
     "Défavorable"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 33.0,
    "section": "Conclusion",
    "question": "Prochaine action",
    "cle": "prochaine_action",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 34.0,
    "section": "Conclusion",
    "question": "Prévue le",
    "cle": "prochaine_date",
    "format": "date",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 35.0,
    "section": "Conclusion",
    "question": "Notes libres",
    "cle": "notes",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   }
  ],
  "Entretien préalable jeune (éligibilité)": [
   {
    "ordre": 1.0,
    "section": "La personne",
    "question": "Prénom",
    "cle": "prenom",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "Obligatoire pour une nouvelle personne",
    "senior_jeune": ""
   },
   {
    "ordre": 2.0,
    "section": "La personne",
    "question": "Nom",
    "cle": "nom",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 3.0,
    "section": "La personne",
    "question": "Rôle",
    "cle": "role",
    "format": "liste",
    "options": [
     "Jeune"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 4.0,
    "section": "La personne",
    "question": "Âge",
    "cle": "age",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 5.0,
    "section": "La personne",
    "question": "Adresse",
    "cle": "adresse",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 6.0,
    "section": "La personne",
    "question": "Commune",
    "cle": "commune",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 7.0,
    "section": "La personne",
    "question": "Téléphone",
    "cle": "telephone",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 8.0,
    "section": "La personne",
    "question": "E-mail",
    "cle": "email",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 9.0,
    "section": "La personne",
    "question": "Comment nous a-t-il ou elle connus ?",
    "cle": "connu",
    "format": "liste",
    "options": [
     "Événement",
     "Prescripteur",
     "Bouche-à-oreille",
     "Presse, radio",
     "Site Cohabilis",
     "Réseaux sociaux",
     "Autre"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 10.0,
    "section": "La personne",
    "question": "Orienté(e) par (structure)",
    "cle": "oriente_par",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "Nom exact de la structure, comme dans Contacts",
    "senior_jeune": ""
   },
   {
    "ordre": 11.0,
    "section": "La personne",
    "question": "Accord pour que COAB garde ses données",
    "cle": "consentement",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": true,
    "aide": "À demander à chaque nouvelle personne",
    "senior_jeune": ""
   },
   {
    "ordre": 12.0,
    "section": "Sa situation",
    "question": "Situation",
    "cle": "situation",
    "format": "liste",
    "options": [
     "Étudiant",
     "Apprenti",
     "Stagiaire",
     "Jeune actif",
     "Demandeur d'emploi",
     "En insertion",
     "Autre"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 13.0,
    "section": "Sa situation",
    "question": "Établissement, employeur ou formation",
    "cle": "etablissement",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 14.0,
    "section": "Sa situation",
    "question": "Logement souhaité à partir du",
    "cle": "besoin_date",
    "format": "date",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 15.0,
    "section": "Sa situation",
    "question": "Durée souhaitée",
    "cle": "duree",
    "format": "liste",
    "options": [
     "Moins de 3 mois",
     "3 à 6 mois",
     "6 à 12 mois",
     "Plus d'un an"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 16.0,
    "section": "Sa situation",
    "question": "Budget maximum (€/mois)",
    "cle": "budget",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 17.0,
    "section": "Sa situation",
    "question": "Communes souhaitées",
    "cle": "zone",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 18.0,
    "section": "Sa situation",
    "question": "Mobilité : permis, voiture, transports",
    "cle": "mobilite",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 19.0,
    "section": "Sa situation",
    "question": "Rythme : horaires, week-ends, retours en famille",
    "cle": "rythme",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 20.0,
    "section": "Sa motivation",
    "question": "Pourquoi vivre chez un senior ?",
    "cle": "motivations",
    "format": "texte long",
    "options": [],
    "obligatoire": true,
    "aide": "Écouter s'il cherche seulement un logement pas cher ou aussi une relation",
    "senior_jeune": ""
   },
   {
    "ordre": 21.0,
    "section": "Sa motivation",
    "question": "Ce qu'il ou elle peut apporter au senior",
    "cle": "attentes",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "Présence, échanges, petits services",
    "senior_jeune": ""
   },
   {
    "ordre": 22.0,
    "section": "Sa motivation",
    "question": "Contraintes : tabac, animaux, allergies, régime…",
    "cle": "contraintes",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 23.0,
    "section": "Les critères d'entrée",
    "question": "A moins de 30 ans (ou situation particulière)",
    "cle": "crit_age",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 24.0,
    "section": "Les critères d'entrée",
    "question": "A un projet d'études, de formation ou d'emploi en Ariège",
    "cle": "crit_projet",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 25.0,
    "section": "Les critères d'entrée",
    "question": "Adhère à l'esprit de la charte (respect, présence, convivialité)",
    "cle": "crit_valeurs",
    "format": "liste",
    "options": [
     "Oui",
     "À vérifier",
     "Non"
    ],
    "obligatoire": true,
    "aide": "On lui présente la charte pendant l'entretien",
    "senior_jeune": ""
   },
   {
    "ordre": 26.0,
    "section": "Les critères d'entrée",
    "question": "Peut payer la contrepartie, les charges, les frais de suivi et l'adhésion",
    "cle": "crit_contrepartie",
    "format": "liste",
    "options": [
     "Oui",
     "À vérifier",
     "Non"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 27.0,
    "section": "Les critères d'entrée",
    "question": "A ou peut prendre une assurance responsabilité civile",
    "cle": "assurance",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 28.0,
    "section": "Les critères d'entrée",
    "question": "Pièces à fournir : identité, justificatif de situation",
    "cle": "crit_pieces",
    "format": "liste",
    "options": [
     "Reçues",
     "À recevoir"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 29.0,
    "section": "Les critères d'entrée",
    "question": "Ressenti sur le savoir-être (ponctualité, écoute, politesse)",
    "cle": "crit_savoir_etre",
    "format": "note 1-5",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 30.0,
    "section": "La décision",
    "question": "Le profil peut-il intégrer le dispositif ?",
    "cle": "eligibilite",
    "format": "liste",
    "options": [
     "Profil retenu",
     "À revoir (2e entretien)",
     "Non retenu"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 31.0,
    "section": "La décision",
    "question": "Pourquoi",
    "cle": "eligibilite_motif",
    "format": "texte long",
    "options": [],
    "obligatoire": true,
    "aide": "Une phrase suffit ; à dire au jeune avec tact s'il n'est pas retenu",
    "senior_jeune": ""
   },
   {
    "ordre": 32.0,
    "section": "La décision",
    "question": "Prochaine action",
    "cle": "prochaine_action",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 33.0,
    "section": "La décision",
    "question": "Prévue le",
    "cle": "prochaine_date",
    "format": "date",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 34.0,
    "section": "La décision",
    "question": "Notes libres",
    "cle": "notes",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   }
  ],
  "Rencontre de présentation (mise en relation)": [
   {
    "ordre": 1.0,
    "section": "Les personnes",
    "question": "Senior",
    "cle": "senior_fiche",
    "format": "fiche personne",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 2.0,
    "section": "Les personnes",
    "question": "Jeune",
    "cle": "jeune_fiche",
    "format": "fiche personne",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 3.0,
    "section": "Les personnes",
    "question": "Lieu de la rencontre",
    "cle": "lieu",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "En principe chez le senior",
    "senior_jeune": ""
   },
   {
    "ordre": 4.0,
    "section": "Points abordés (répondre Oui quand c'est fait)",
    "question": "La chambre et les espaces communs",
    "cle": "pt_chambre",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 5.0,
    "section": "Points abordés (répondre Oui quand c'est fait)",
    "question": "Horaires, absences, retours tardifs, délai de prévenance",
    "cle": "pt_horaires",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 6.0,
    "section": "Points abordés (répondre Oui quand c'est fait)",
    "question": "Visites et invités",
    "cle": "pt_invites",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 7.0,
    "section": "Points abordés (répondre Oui quand c'est fait)",
    "question": "Repas (ensemble ou séparés, partage du frigo)",
    "cle": "pt_repas",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 8.0,
    "section": "Points abordés (répondre Oui quand c'est fait)",
    "question": "Ménage et produits d'entretien",
    "cle": "pt_menage",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 9.0,
    "section": "Points abordés (répondre Oui quand c'est fait)",
    "question": "Animaux, tabac, bruit",
    "cle": "pt_animaux",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 10.0,
    "section": "Points abordés (répondre Oui quand c'est fait)",
    "question": "Petits services possibles (jamais d'aide à domicile ni de soins)",
    "cle": "pt_services",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 11.0,
    "section": "Points abordés (répondre Oui quand c'est fait)",
    "question": "Personnes à prévenir en cas d'urgence",
    "cle": "pt_urgence",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 12.0,
    "section": "Points abordés (répondre Oui quand c'est fait)",
    "question": "Contrepartie, charges, dépôt de garantie, frais de suivi, adhésion",
    "cle": "pt_argent",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 13.0,
    "section": "Ressenti",
    "question": "Le ressenti de chacun",
    "cle": "impression",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 14.0,
    "section": "Ressenti",
    "question": "Points de vigilance",
    "cle": "vigilance",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 15.0,
    "section": "Accord",
    "question": "Formule",
    "cle": "formule",
    "format": "liste",
    "options": [
     "Solidaire",
     "Conviviale"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 16.0,
    "section": "Accord",
    "question": "Contrepartie (€/mois)",
    "cle": "contrepartie",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 17.0,
    "section": "Accord",
    "question": "Charges (€/mois)",
    "cle": "charges",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 18.0,
    "section": "Accord",
    "question": "Date d'entrée envisagée",
    "cle": "date_entree",
    "format": "date",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 19.0,
    "section": "Accord",
    "question": "Décision",
    "cle": "decision",
    "format": "liste",
    "options": [
     "D'accord pour signer",
     "Besoin de réfléchir",
     "Pas de suite"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 20.0,
    "section": "Accord",
    "question": "Prochaine action",
    "cle": "prochaine_action",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 21.0,
    "section": "Accord",
    "question": "Prévue le",
    "cle": "prochaine_date",
    "format": "date",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 22.0,
    "section": "Accord",
    "question": "Notes libres",
    "cle": "notes",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   }
  ],
  "Signature du contrat et de la charte": [
   {
    "ordre": 1.0,
    "section": "Le binôme",
    "question": "Senior",
    "cle": "senior_fiche",
    "format": "fiche personne",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 2.0,
    "section": "Le binôme",
    "question": "Jeune",
    "cle": "jeune_fiche",
    "format": "fiche personne",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 3.0,
    "section": "Le binôme",
    "question": "Formule",
    "cle": "formule",
    "format": "liste",
    "options": [
     "Solidaire",
     "Conviviale"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 4.0,
    "section": "Le binôme",
    "question": "Le senior est",
    "cle": "occupation",
    "format": "liste",
    "options": [
     "Propriétaire",
     "Locataire"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 5.0,
    "section": "Le logement",
    "question": "Adresse du logement",
    "cle": "adresse_logement",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 6.0,
    "section": "Le logement",
    "question": "Commune",
    "cle": "commune",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 7.0,
    "section": "Le logement",
    "question": "Nombre de pièces",
    "cle": "nb_pieces",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 8.0,
    "section": "Le logement",
    "question": "Surface (m²)",
    "cle": "surface",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 9.0,
    "section": "Le logement",
    "question": "Parties communes partagées",
    "cle": "communs_partages",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "Ex. : cuisine, sanitaires, séjour",
    "senior_jeune": ""
   },
   {
    "ordre": 10.0,
    "section": "La durée",
    "question": "Durée (mois)",
    "cle": "duree_mois",
    "format": "nombre",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 11.0,
    "section": "La durée",
    "question": "Début du contrat",
    "cle": "date_debut",
    "format": "date",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 12.0,
    "section": "La durée",
    "question": "Fin du contrat",
    "cle": "date_fin",
    "format": "date",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 13.0,
    "section": "L'argent",
    "question": "Contrepartie (€/mois)",
    "cle": "contrepartie",
    "format": "nombre",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 14.0,
    "section": "L'argent",
    "question": "Charges (€/mois)",
    "cle": "charges",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 15.0,
    "section": "L'argent",
    "question": "Charges comprises",
    "cle": "charges_detail",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "Ex. : électricité, eau, internet",
    "senior_jeune": ""
   },
   {
    "ordre": 16.0,
    "section": "L'argent",
    "question": "Dépôt de garantie (€)",
    "cle": "depot",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 17.0,
    "section": "L'argent",
    "question": "Frais de suivi COAB (€/mois, par virement)",
    "cle": "frais_suivi",
    "format": "nombre",
    "options": [],
    "obligatoire": true,
    "aide": "10 € en 2026",
    "senior_jeune": ""
   },
   {
    "ordre": 18.0,
    "section": "Les pièces",
    "question": "Attestation d'assurance RC du jeune reçue",
    "cle": "assurance",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 19.0,
    "section": "Les pièces",
    "question": "Adhésion du senior réglée",
    "cle": "adhesion_senior",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "À enregistrer dans l'onglet Argent",
    "senior_jeune": ""
   },
   {
    "ordre": 20.0,
    "section": "Les pièces",
    "question": "Adhésion du jeune réglée",
    "cle": "adhesion_jeune",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "À enregistrer dans l'onglet Argent",
    "senior_jeune": ""
   },
   {
    "ordre": 21.0,
    "section": "Les pièces",
    "question": "Pièces d'identité vues",
    "cle": "identite",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 22.0,
    "section": "Signature",
    "question": "Fait à",
    "cle": "lieu_signature",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 23.0,
    "section": "Signature",
    "question": "Notes libres",
    "cle": "notes",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   }
  ],
  "Installation et état des lieux d'entrée": [
   {
    "ordre": 1.0,
    "section": "L'arrivée",
    "question": "Date d'entrée dans le logement",
    "cle": "date_entree",
    "format": "date",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 2.0,
    "section": "L'arrivée",
    "question": "Clés remises",
    "cle": "cles",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "Ex. : porte d'entrée, chambre, boîte aux lettres",
    "senior_jeune": ""
   },
   {
    "ordre": 3.0,
    "section": "L'arrivée",
    "question": "Personne à prévenir côté senior",
    "cle": "urgence_senior",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 4.0,
    "section": "L'arrivée",
    "question": "Personne à prévenir côté jeune",
    "cle": "urgence_jeune",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 5.0,
    "section": "État des lieux : la chambre",
    "question": "État général de la chambre",
    "cle": "edl_chambre_etat",
    "format": "liste",
    "options": [
     "Bon état",
     "Usagé",
     "À réparer"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 6.0,
    "section": "État des lieux : la chambre",
    "question": "Murs, sol, fenêtres, éclairage, chauffage",
    "cle": "edl_chambre_detail",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 7.0,
    "section": "État des lieux : la chambre",
    "question": "Inventaire du mobilier de la chambre",
    "cle": "edl_mobilier",
    "format": "texte long",
    "options": [],
    "obligatoire": true,
    "aide": "Lit, matelas, armoire, bureau, chaise…",
    "senior_jeune": ""
   },
   {
    "ordre": 8.0,
    "section": "État des lieux : espaces partagés",
    "question": "Salle de bain : état",
    "cle": "edl_sdb_etat",
    "format": "liste",
    "options": [
     "Bon état",
     "Usagé",
     "À réparer"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 9.0,
    "section": "État des lieux : espaces partagés",
    "question": "Salle de bain : remarques",
    "cle": "edl_sdb_detail",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 10.0,
    "section": "État des lieux : espaces partagés",
    "question": "Cuisine : état",
    "cle": "edl_cuisine_etat",
    "format": "liste",
    "options": [
     "Bon état",
     "Usagé",
     "À réparer"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 11.0,
    "section": "État des lieux : espaces partagés",
    "question": "Cuisine : remarques, place réservée au jeune",
    "cle": "edl_cuisine_detail",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 12.0,
    "section": "État des lieux : espaces partagés",
    "question": "Séjour : état",
    "cle": "edl_sejour_etat",
    "format": "liste",
    "options": [
     "Bon état",
     "Usagé",
     "À réparer"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 13.0,
    "section": "État des lieux : espaces partagés",
    "question": "Séjour : remarques",
    "cle": "edl_sejour_detail",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 14.0,
    "section": "État des lieux : espaces partagés",
    "question": "Autres espaces (cave, garage, jardin)",
    "cle": "edl_autres",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 15.0,
    "section": "Équipements et relevés",
    "question": "Équipements mis à disposition",
    "cle": "edl_equipements",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "Électroménager, wifi, linge…",
    "senior_jeune": ""
   },
   {
    "ordre": 16.0,
    "section": "Équipements et relevés",
    "question": "Relevés de compteurs (si charges au réel)",
    "cle": "edl_releves",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 17.0,
    "section": "Équipements et relevés",
    "question": "Lien vers les photos",
    "cle": "edl_photos",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "Dossier Drive du binôme",
    "senior_jeune": ""
   },
   {
    "ordre": 18.0,
    "section": "Suite",
    "question": "Actions à mener",
    "cle": "actions",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "À reporter dans Tâches si besoin",
    "senior_jeune": ""
   },
   {
    "ordre": 19.0,
    "section": "Suite",
    "question": "Date de la prochaine visite",
    "cle": "prochaine_visite",
    "format": "date",
    "options": [],
    "obligatoire": true,
    "aide": "À fixer avant de partir : c'est elle qui déclenche les rappels",
    "senior_jeune": ""
   },
   {
    "ordre": 20.0,
    "section": "Suite",
    "question": "Notes libres",
    "cle": "notes",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   }
  ],
  "Visite de suivi (mensuelle)": [
   {
    "ordre": 1.0,
    "section": "La rencontre",
    "question": "Type de contact",
    "cle": "contact",
    "format": "liste",
    "options": [
     "Visite à domicile",
     "Appel",
     "Message"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 2.0,
    "section": "La rencontre",
    "question": "Personnes présentes",
    "cle": "presents",
    "format": "liste",
    "options": [
     "Les deux",
     "Le senior seul",
     "Le jeune seul"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 3.0,
    "section": "Comment ça va",
    "question": "Comment se passe la cohabitation (1 à 5)",
    "cle": "ambiance",
    "format": "note 1-5",
    "options": [],
    "obligatoire": true,
    "aide": "1 = très mal, 5 = très bien",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 4.0,
    "section": "Comment ça va",
    "question": "Ce qui va bien",
    "cle": "va_bien",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 5.0,
    "section": "Comment ça va",
    "question": "Difficultés, points de vigilance",
    "cle": "difficultes",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 6.0,
    "section": "Comment ça va",
    "question": "Règles de vie et charte respectées",
    "cle": "charte",
    "format": "liste",
    "options": [
     "Oui",
     "En partie",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 7.0,
    "section": "Comment ça va",
    "question": "Autonomie et lien social du senior",
    "cle": "autonomie",
    "format": "liste",
    "options": [
     "Stables",
     "Améliorés",
     "Dégradés",
     "À surveiller"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 8.0,
    "section": "Comment ça va",
    "question": "Études, travail ou projet du jeune",
    "cle": "projet_jeune",
    "format": "liste",
    "options": [
     "Ça avance bien",
     "Quelques difficultés",
     "Grosses difficultés"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 9.0,
    "section": "Comment ça va",
    "question": "Médiation nécessaire",
    "cle": "mediation",
    "format": "liste",
    "options": [
     "Non",
     "Oui"
    ],
    "obligatoire": false,
    "aide": "Si oui : prévenir Théo le jour même, puis faire une fiche Médiation",
    "senior_jeune": ""
   },
   {
    "ordre": 10.0,
    "section": "Administratif",
    "question": "Frais de suivi à jour (virement reçu)",
    "cle": "frais_a_jour",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "Vérifier dans l'onglet Argent",
    "senior_jeune": ""
   },
   {
    "ordre": 11.0,
    "section": "Suite",
    "question": "Actions à mener",
    "cle": "actions",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "À reporter dans Tâches si besoin",
    "senior_jeune": ""
   },
   {
    "ordre": 12.0,
    "section": "Suite",
    "question": "Date de la prochaine visite",
    "cle": "prochaine_visite",
    "format": "date",
    "options": [],
    "obligatoire": true,
    "aide": "À fixer avant de partir : c'est elle qui déclenche les rappels",
    "senior_jeune": ""
   }
  ],
  "Visite de suivi + satisfaction (semestrielle)": [
   {
    "ordre": 1.0,
    "section": "La rencontre",
    "question": "Type de contact",
    "cle": "contact",
    "format": "liste",
    "options": [
     "Visite à domicile",
     "Appel",
     "Message"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 2.0,
    "section": "La rencontre",
    "question": "Personnes présentes",
    "cle": "presents",
    "format": "liste",
    "options": [
     "Les deux",
     "Le senior seul",
     "Le jeune seul"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 3.0,
    "section": "Comment ça va",
    "question": "Comment se passe la cohabitation (1 à 5)",
    "cle": "ambiance",
    "format": "note 1-5",
    "options": [],
    "obligatoire": true,
    "aide": "1 = très mal, 5 = très bien",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 4.0,
    "section": "Comment ça va",
    "question": "Ce qui va bien",
    "cle": "va_bien",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 5.0,
    "section": "Comment ça va",
    "question": "Difficultés, points de vigilance",
    "cle": "difficultes",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 6.0,
    "section": "Comment ça va",
    "question": "Règles de vie et charte respectées",
    "cle": "charte",
    "format": "liste",
    "options": [
     "Oui",
     "En partie",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 7.0,
    "section": "Comment ça va",
    "question": "Autonomie et lien social du senior",
    "cle": "autonomie",
    "format": "liste",
    "options": [
     "Stables",
     "Améliorés",
     "Dégradés",
     "À surveiller"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 8.0,
    "section": "Comment ça va",
    "question": "Études, travail ou projet du jeune",
    "cle": "projet_jeune",
    "format": "liste",
    "options": [
     "Ça avance bien",
     "Quelques difficultés",
     "Grosses difficultés"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 9.0,
    "section": "Comment ça va",
    "question": "Médiation nécessaire",
    "cle": "mediation",
    "format": "liste",
    "options": [
     "Non",
     "Oui"
    ],
    "obligatoire": false,
    "aide": "Si oui : prévenir Théo le jour même, puis faire une fiche Médiation",
    "senior_jeune": ""
   },
   {
    "ordre": 10.0,
    "section": "Administratif",
    "question": "Frais de suivi à jour (virement reçu)",
    "cle": "frais_a_jour",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "Vérifier dans l'onglet Argent",
    "senior_jeune": ""
   },
   {
    "ordre": 11.0,
    "section": "Satisfaction (poser les questions au senior et au jeune séparément)",
    "question": "Satisfaction globale de la cohabitation",
    "cle": "sat_globale",
    "format": "liste",
    "options": [
     "1 - Pas du tout satisfait",
     "2 - Peu satisfait",
     "3 - Moyennement",
     "4 - Satisfait",
     "5 - Très satisfait"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 12.0,
    "section": "Satisfaction (poser les questions au senior et au jeune séparément)",
    "question": "La relation avec l'autre (1 à 5)",
    "cle": "sat_relation",
    "format": "note 1-5",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 13.0,
    "section": "Satisfaction (poser les questions au senior et au jeune séparément)",
    "question": "Les règles de vie sont respectées (1 à 5)",
    "cle": "sat_regles",
    "format": "note 1-5",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 14.0,
    "section": "Satisfaction (poser les questions au senior et au jeune séparément)",
    "question": "La communication au quotidien (1 à 5)",
    "cle": "sat_communication",
    "format": "note 1-5",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 15.0,
    "section": "Satisfaction (poser les questions au senior et au jeune séparément)",
    "question": "Senior : se sent moins seul(e) depuis la cohabitation",
    "cle": "sat_isolement",
    "format": "liste",
    "options": [
     "Moins seul(e)",
     "Pareil",
     "Plus seul(e)"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 16.0,
    "section": "Satisfaction (poser les questions au senior et au jeune séparément)",
    "question": "Senior : se sent en sécurité chez soi (1 à 5)",
    "cle": "sat_securite",
    "format": "note 1-5",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 17.0,
    "section": "Satisfaction (poser les questions au senior et au jeune séparément)",
    "question": "Jeune : le logement aide ses études ou son emploi (1 à 5)",
    "cle": "sat_logement",
    "format": "note 1-5",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 18.0,
    "section": "Satisfaction (poser les questions au senior et au jeune séparément)",
    "question": "L'accompagnement de COAB (1 à 5)",
    "cle": "sat_accompagnement",
    "format": "note 1-5",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 19.0,
    "section": "Satisfaction (poser les questions au senior et au jeune séparément)",
    "question": "Souhaite poursuivre la cohabitation",
    "cle": "sat_poursuivre",
    "format": "liste",
    "options": [
     "Oui",
     "Je ne sais pas",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 20.0,
    "section": "Satisfaction (poser les questions au senior et au jeune séparément)",
    "question": "Recommanderait COAB",
    "cle": "sat_recommande",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 21.0,
    "section": "Satisfaction (poser les questions au senior et au jeune séparément)",
    "question": "Ce qu'on pourrait améliorer",
    "cle": "sat_ameliorer",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 22.0,
    "section": "Suite",
    "question": "Actions à mener",
    "cle": "actions",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "À reporter dans Tâches si besoin",
    "senior_jeune": ""
   },
   {
    "ordre": 23.0,
    "section": "Suite",
    "question": "Date de la prochaine visite",
    "cle": "prochaine_visite",
    "format": "date",
    "options": [],
    "obligatoire": true,
    "aide": "À fixer avant de partir : c'est elle qui déclenche les rappels",
    "senior_jeune": ""
   }
  ],
  "Médiation": [
   {
    "ordre": 1.0,
    "section": "Le contexte",
    "question": "Qui a demandé la médiation",
    "cle": "med_demande",
    "format": "liste",
    "options": [
     "Le senior",
     "Le jeune",
     "COAB",
     "Un proche"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 2.0,
    "section": "Le contexte",
    "question": "Ce qui s'est passé",
    "cle": "med_faits",
    "format": "texte long",
    "options": [],
    "obligatoire": true,
    "aide": "Les faits, sans jugement",
    "senior_jeune": ""
   },
   {
    "ordre": 3.0,
    "section": "Chacun s'exprime",
    "question": "Son point de vue",
    "cle": "med_vision",
    "format": "texte long",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 4.0,
    "section": "Chacun s'exprime",
    "question": "Ce dont il ou elle a besoin pour que ça aille mieux",
    "cle": "med_besoins",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 5.0,
    "section": "Chacun s'exprime",
    "question": "Souhaite poursuivre la cohabitation",
    "cle": "med_poursuivre",
    "format": "liste",
    "options": [
     "Oui",
     "Oui, sous conditions",
     "Non"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 6.0,
    "section": "Les accords",
    "question": "Accords trouvés",
    "cle": "med_accords",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 7.0,
    "section": "Les accords",
    "question": "Règles de vie à modifier",
    "cle": "med_regles",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 8.0,
    "section": "Les accords",
    "question": "Mettre à jour la charte",
    "cle": "med_avenant",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "Si oui : refaire une signature de la charte",
    "senior_jeune": ""
   },
   {
    "ordre": 9.0,
    "section": "Suite",
    "question": "Issue",
    "cle": "med_issue",
    "format": "liste",
    "options": [
     "Poursuite",
     "Poursuite à l'essai",
     "Fin de la cohabitation"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 10.0,
    "section": "Suite",
    "question": "Actions à mener",
    "cle": "actions",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "À reporter dans Tâches si besoin",
    "senior_jeune": ""
   },
   {
    "ordre": 11.0,
    "section": "Suite",
    "question": "Date de la prochaine visite",
    "cle": "prochaine_visite",
    "format": "date",
    "options": [],
    "obligatoire": true,
    "aide": "À fixer avant de partir : c'est elle qui déclenche les rappels",
    "senior_jeune": ""
   }
  ],
  "Fin de cohabitation et état des lieux de sortie": [
   {
    "ordre": 1.0,
    "section": "La fin",
    "question": "Date de fin réelle",
    "cle": "date_fin_reelle",
    "format": "date",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 2.0,
    "section": "La fin",
    "question": "Motif",
    "cle": "motif",
    "format": "liste",
    "options": [
     "Fin prévue du contrat",
     "Départ anticipé du jeune",
     "Départ anticipé du senior",
     "Rupture après médiation",
     "Autre"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 3.0,
    "section": "Bilan",
    "question": "Le bilan de chacun",
    "cle": "bilan",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": "Oui"
   },
   {
    "ordre": 4.0,
    "section": "Bilan",
    "question": "Le senior est prêt à accueillir un autre jeune",
    "cle": "reprendre_senior",
    "format": "liste",
    "options": [
     "Oui",
     "Non",
     "Peut-être"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 5.0,
    "section": "Bilan",
    "question": "Le jeune a besoin d'un autre logement",
    "cle": "relocation_jeune",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 6.0,
    "section": "État des lieux de sortie",
    "question": "État des lieux de sortie",
    "cle": "edls_etat",
    "format": "liste",
    "options": [
     "Conforme à l'entrée",
     "Remise en état nécessaire"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 7.0,
    "section": "État des lieux de sortie",
    "question": "Détail",
    "cle": "edls_detail",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 8.0,
    "section": "État des lieux de sortie",
    "question": "Toutes les clés rendues",
    "cle": "cles_rendues",
    "format": "liste",
    "options": [
     "Oui",
     "Non"
    ],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 9.0,
    "section": "État des lieux de sortie",
    "question": "Dépôt de garantie restitué (€)",
    "cle": "depot_restitue",
    "format": "nombre",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 10.0,
    "section": "Suite",
    "question": "Notes libres",
    "cle": "notes",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   }
  ],
  "Appel ou échange": [
   {
    "ordre": 1.0,
    "section": "L'échange",
    "question": "Canal",
    "cle": "canal",
    "format": "liste",
    "options": [
     "Appel",
     "Message",
     "Rencontre",
     "Mail"
    ],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 2.0,
    "section": "L'échange",
    "question": "Objet",
    "cle": "objet",
    "format": "texte",
    "options": [],
    "obligatoire": true,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 3.0,
    "section": "L'échange",
    "question": "Notes",
    "cle": "notes",
    "format": "texte long",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 4.0,
    "section": "Suite",
    "question": "Prochaine action",
    "cle": "prochaine_action",
    "format": "texte",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   },
   {
    "ordre": 5.0,
    "section": "Suite",
    "question": "Prévue le",
    "cle": "prochaine_date",
    "format": "date",
    "options": [],
    "obligatoire": false,
    "aide": "",
    "senior_jeune": ""
   }
  ]
 },
 "modeles": {
  "Contrat": [
   {
    "style": "Titre",
    "texte": "CONTRAT DE COHABITATION INTERGÉNÉRATIONNELLE SOLIDAIRE"
   },
   {
    "style": "Texte",
    "texte": "Le présent contrat est un contrat civil établi conformément aux dispositions prévues par l'article L. 118-1 du Code de l'action sociale et des familles et les articles L. 631-17 et suivants du Code de la construction et de l'habitation. Il est également établi dans le respect de l'arrêté du 13 janvier 2020 relatif à la charte de la cohabitation intergénérationnelle solidaire."
   },
   {
    "style": "Texte",
    "texte": "La formule choisie est : **FORMULE {{formule}}**"
   },
   {
    "style": "Texte",
    "texte": "**ENTRE LES SOUSSIGNÉS :** {{senior_nom}}"
   },
   {
    "style": "Texte",
    "texte": "Demeurant {{adresse_logement}}, {{commune}}"
   },
   {
    "style": "Texte",
    "texte": "Téléphone : {{senior_telephone}}"
   },
   {
    "style": "Texte",
    "texte": "Agissant en qualité de {{occupation}} de son logement."
   },
   {
    "style": "Texte",
    "texte": "Ci-après désigné sous le terme « Le senior », d'une part,"
   },
   {
    "style": "Texte",
    "texte": "**ET :** {{jeune_nom}}"
   },
   {
    "style": "Texte",
    "texte": "Téléphone : {{jeune_telephone}}"
   },
   {
    "style": "Texte",
    "texte": "Ci-après désigné sous le terme « Le jeune accueilli », d'autre part,"
   },
   {
    "style": "Texte",
    "texte": "**IL A ÉTÉ ARRÊTÉ ET CONVENU CE QUI SUIT :**"
   },
   {
    "style": "Section",
    "texte": "Préambule"
   },
   {
    "style": "Texte",
    "texte": "Le senior d'au moins 60 ans souhaite poursuivre sa vie à son domicile en augmentant sa sécurité et en prévenant son isolement psychologique et social. Il a démontré le souhait de cohabiter avec un jeune afin de lui faciliter l'accès à un logement. Les deux parties s'engagent dans le dispositif dans le but de renforcer le lien social. En cas de sous-location, le senior informe au préalable son bailleur, sans que celui-ci ne puisse s'opposer à la signature du présent contrat."
   },
   {
    "style": "Texte",
    "texte": "De son côté le jeune de moins de 30 ans accueilli souhaite avoir accès à un logement de qualité au moindre coût. Il souhaite cohabiter avec une personne âgée en assurant une présence, étant précisé que cette présence bénévole n'a pas vocation à se substituer aux services de soutien à domicile existants ou qui seraient nécessaires. Cette présence peut être assortie de menus services ponctuels réalisés par le jeune dans un esprit d'entraide familiale. Ces menus services ne sauraient être assimilés à des services à la personne. Ils sont réalisés sans aucun lien de subordination avec le senior et sans but lucratif pour aucune des parties."
   },
   {
    "style": "Texte",
    "texte": "Selon la formule choisie, la présence du jeune est plus ou moins assidue. En formule solidaire, un fort niveau de présence est requis et le jeune doit respecter un délai de prévenance s'il souhaite s'absenter. En formule conviviale, le niveau de présence est moindre et les absences du jeune peuvent être beaucoup plus fréquentes. Quelle que soit la formule, le but est d'établir une cohabitation chaleureuse et prévenante. Les jeunes et les seniors reconnaissent avoir bien compris leurs engagements contractuels selon la formule choisie en tête des présentes. Une annexe reprenant les obligations de chacun peut être élaborée si les parties le souhaitent. Ladite annexe pourra mentionner les « menus services » que le jeune accepte de rendre."
   },
   {
    "style": "Texte",
    "texte": "Les deux parties s'engagent à entretenir un lien social régulier."
   },
   {
    "style": "Texte",
    "texte": "Après s'être rencontrées, les parties ont déclaré :"
   },
   {
    "style": "Texte",
    "texte": "– connaître leurs affinités respectives, leurs besoins et leurs propositions d'intervention récapitulés dans leur dossier de candidature à l'association COAB ;\n– adhérer à cette association ;\n– accepter sa charte interne (dont un exemplaire est annexé au présent contrat) ;\n– contractualiser leur relation intuitu personae, dans le cadre du présent contrat ;\n– avoir défini la durée et la contrepartie financière conformément aux dispositions légales en vigueur ;\n– s'engager à nouer une relation bienveillante et altruiste."
   },
   {
    "style": "Section",
    "texte": "Article 1 : Désignation des lieux mis à disposition"
   },
   {
    "style": "Texte",
    "texte": "Adresse du logement : {{adresse_logement}}, {{commune}}"
   },
   {
    "style": "Texte",
    "texte": "Le senior occupe à usage d'habitation un logement de {{nb_pieces}} pièces, représentant une surface de {{surface}} m²."
   },
   {
    "style": "Texte",
    "texte": "Dans cet ensemble, le senior met à la disposition exclusive du jeune accueilli une chambre meublée et des lieux communs dont les caractéristiques sont visées à l'état des lieux, comprenant l'inventaire du mobilier, annexé au présent contrat."
   },
   {
    "style": "Texte",
    "texte": "Les parties se partageront la jouissance des parties communes suivantes : {{communs_partages}}."
   },
   {
    "style": "Texte",
    "texte": "Le jeune accueilli prendra les biens mis à sa disposition dans l'état rédigé lors de son entrée dans les lieux."
   },
   {
    "style": "Section",
    "texte": "Article 2 : Durée"
   },
   {
    "style": "Texte",
    "texte": "Le présent contrat est conclu pour une période de {{duree_mois}} mois. Il prend effet le {{date_debut}} et viendra à expiration le {{date_fin}}."
   },
   {
    "style": "Section",
    "texte": "Article 3 : Conditions financières du contrat"
   },
   {
    "style": "Texte",
    "texte": "**3.1 Contrepartie financière modeste.** Compte tenu des objectifs poursuivis par le présent contrat, il est expressément convenu que le jeune accueilli versera mensuellement une contrepartie financière modeste de {{contrepartie}} € mensuels. Cette indemnité sera versée dans les 5 premiers jours de chaque mois."
   },
   {
    "style": "Texte",
    "texte": "**3.2 Charges.** Le jeune accueilli s'engage à rembourser les charges dues à son occupation ({{charges_detail}}), estimées à {{charges}} € mensuels. Le jeune devra néanmoins respecter des gestes écologiques concernant l'utilisation de l'eau (prendre des douches courtes), de l'électricité (ne pas laisser les fenêtres ouvertes, éteindre la lumière lorsqu'il quitte sa chambre)."
   },
   {
    "style": "Texte",
    "texte": "**3.3 Dépôt de garantie.** Afin de couvrir d'éventuels dégâts dans les lieux occupés, les parties conviennent que le jeune accueilli verse une somme de {{depot}} € à titre de dépôt de garantie. Cette somme sera restituée au jeune accueilli après l'état des lieux de sortie avec le senior ou son représentant, la restitution des clés et déduction faite, le cas échéant, des sommes restant dues au senior au titre, tant de l'occupation que de la remise en état des lieux."
   },
   {
    "style": "Section",
    "texte": "Article 4 : Conditions de fin du contrat de cohabitation intergénérationnelle"
   },
   {
    "style": "Texte",
    "texte": "**4.1 Le congé.** Les parties pourront, l'une et l'autre, mettre fin au contrat de cohabitation intergénérationnelle avant l'arrivée du terme, sous réserve de respecter un préavis d'un mois. Le congé doit être notifié par lettre recommandée avec accusé de réception ou remise en mains propres contre récépissé. Il doit être établi en 2 exemplaires dont une copie doit être envoyée à l'association COAB. Les parties devront, quinze jours au moins avant le départ du jeune accueilli, fixer une date d'un commun accord pour effectuer l'état des lieux de sortie. Pendant le délai de préavis, chacune des parties restera redevable de ses obligations. À l'expiration du délai de préavis, le jeune accueilli devra libérer les lieux sans pouvoir solliciter le moindre délai, et sera par ailleurs déchu de tout titre d'occupation des lieux."
   },
   {
    "style": "Texte",
    "texte": "**4.2 L'état des lieux de sortie et la remise des clés.** À la sortie, les lieux occupés doivent être rendus débarrassés de tout ce qui appartient au jeune accueilli et en parfait état de propreté. Un état contradictoire des lieux sera effectué et signé par le jeune accueilli et le senior (ou son représentant), comportant, le cas échéant, un état des remises en état à effectuer et le montant des travaux correspondants, à prélever sur le dépôt de garantie. Si le montant des travaux dépasse le montant du dépôt de garantie versé à l'entrée dans les lieux, le solde sera à régler par le jeune accueilli. Toutes les clés (appartement, chambre, boîte aux lettres, garage, cave…) seront remises au senior ou à son représentant."
   },
   {
    "style": "Section",
    "texte": "Article 5 : Obligations générales des parties"
   },
   {
    "style": "Texte",
    "texte": "Les parties reconnaissent expressément n'être liées par aucun lien de subordination."
   },
   {
    "style": "Texte",
    "texte": "**5.1 Obligations générales du jeune accueilli.** La présente mise à disposition a lieu sous les charges et conditions suivantes. Le jeune accueilli jouira des lieux mis à disposition raisonnablement selon l'usage défini au préambule et aux articles 1 à 5. Il prendra à sa charge l'entretien courant du bien occupé et de ses équipements mentionnés au contrat ainsi que l'ensemble des réparations liées à ces lieux sauf si elles sont occasionnées par vétusté, malfaçon, vice de construction, cas fortuit ou force majeure. Il effectuera ses achats de denrées alimentaires et confectionnera ses repas. Il renonce à tout recours contre le senior du fait de trouble de jouissance ou dommage causés par des tiers. Il prendra tous les contrats et abonnements nécessaires à son nom et notamment disposera de tous moyens de télécommunications excluant l'utilisation de la ligne téléphonique et procèdera à la résiliation de ses contrats et abonnements lors de son départ. Il souscrira auprès de la compagnie d'assurance de son choix toute police pour couvrir sa responsabilité civile locative ainsi que les dommages aux biens mis exclusivement à sa disposition. Il devra justifier de sa couverture d'assurance avant d'entrer dans les lieux. Il ne pourra transformer les lieux ou effectuer des travaux sans l'accord préalable et écrit du senior, à défaut, celui-ci pourra exiger la remise en état ou conserver les transformations effectuées sans indemnité pour les frais engagés par le jeune accueilli. Il s'engage à laisser libre accès aux parties privatives qui lui sont réservées sur simple demande du senior pour notamment lui permettre de procéder à tous travaux, à toute mesure de gestion immédiate du bien ou pour préparer la gestion future de celui-ci. Le jeune accueilli s'interdit expressément de céder les droits qu'il tient du présent contrat et de sous-louer tout ou partie des biens mis à sa disposition dans le présent contrat. Il doit donc utiliser le logement conformément à son usage en s'abstenant de troubler la jouissance du senior ou du voisinage. Il a obligation d'entretenir sa chambre et les parties communes qu'il utilise, de remplacer, rembourser ou réparer tout bien dégradé. En formule « solidaire », il s'engage à assurer auprès de la personne âgée une veille passive et une présence bienveillante. Le jeune accueilli apportera son aide bénévole au senior dans l'accomplissement de menus services, déplacements qu'ils auront ensemble convenus sans être soumis à aucun lien de subordination mais avec la volonté de nouer des relations solidaires et conviviales."
   },
   {
    "style": "Texte",
    "texte": "**5.2 Obligations générales du senior.** Le senior s'engage à assurer au jeune accueilli une jouissance paisible de la partie du logement qui lui est dédiée. La chambre mise à disposition du jeune est un espace privatif pour ce dernier et le senior s'engage à n'y pénétrer que dans les cas précités au 5.1. Il sollicite son aide dans le cadre du strict respect de l'accord des volontés et de la souplesse nécessaire à l'établissement de relations solidaires. Il sera tenu compte, pour la concrétisation de cette présence solidaire, des périodes de congé universitaire et des fins de semaine ainsi que de l'emploi du temps des études. En cas de perte d'autonomie, le senior a mis en place les services d'aide à domicile, paramédicaux ou médicaux nécessaires à compenser sa perte d'autonomie et il n'a en aucun cas recours au jeune pour ce faire, qui ne lui procure des aides que dans le cadre consenti d'un lien solidaire intergénérationnel."
   },
   {
    "style": "Section",
    "texte": "Article 6 : Discrimination"
   },
   {
    "style": "Texte",
    "texte": "Toutes les personnes sont égales devant la loi et ont les mêmes droits sans discrimination notamment de race, de couleur, de sexe, de langue, de religion, d'opinion politique et de toute autre opinion, d'origine nationale ou sociale, de fortune, de naissance ou de toute autre situation."
   },
   {
    "style": "Section",
    "texte": "Article 7 : Médiation conventionnelle"
   },
   {
    "style": "Texte",
    "texte": "En cas de conflit, les parties s'engagent à rechercher la médiation conventionnelle en se référant à leurs dossiers de candidature et en demandant, soit le concours de l'association COAB, soit en faisant appel à un conciliateur de justice territorialement compétent. L'association conseille et assiste ses adhérents dans l'établissement de leur cohabitation et contribue, par son rôle d'intermédiaire, à la création de relations harmonieuses et durables. L'association COAB ne peut se substituer ni aux seniors, ni aux jeunes et ne se porte pas garante des accords conclus entre eux. Par conséquent l'association COAB, en sa qualité d'intermédiaire, n'assume aucune responsabilité en cas de désaccord entre les deux parties ou en cas de préjudice commis par l'une des parties à l'encontre de l'autre au cours de la cohabitation. En cas d'échec dans la médiation conventionnelle, l'association COAB, tenue par une obligation de moyens, ne pourra pas être considérée responsable pour l'absence éventuelle d'une solution de substitution."
   },
   {
    "style": "Texte",
    "texte": "Fait à {{lieu_signature}}, le {{date_signature}}, en deux exemplaires."
   },
   {
    "style": "Texte",
    "texte": "Signatures précédées de la mention « lu et approuvé » :"
   },
   {
    "style": "Texte",
    "texte": "**Le senior** – {{senior_nom}} – {{mention_senior}}"
   },
   {
    "style": "Signature",
    "texte": "{{SIGNATURE_SENIOR}}"
   },
   {
    "style": "Texte",
    "texte": "**Le jeune** – {{jeune_nom}} – {{mention_jeune}}"
   },
   {
    "style": "Signature",
    "texte": "{{SIGNATURE_JEUNE}}"
   }
  ],
  "Charte": [
   {
    "style": "Titre",
    "texte": "Charte de cohabitation intergénérationnelle solidaire – COAB"
   },
   {
    "style": "Texte",
    "texte": "La présente charte a été élaborée dans le cadre de la signature du contrat établi conformément aux dispositions prévues par l'article L. 118-1 du Code de l'action sociale et des familles et les articles L. 631-17 et suivants du Code de la construction et de l'habitation."
   },
   {
    "style": "Section",
    "texte": "Préambule"
   },
   {
    "style": "Texte",
    "texte": "L'action de COAB repose sur l'idée de loger des jeunes (étudiants, jeunes travailleurs ou demandeurs d'emploi de moins de 30 ans…) à la recherche d'un logement, chez un senior disposant d'une chambre libre à son domicile. Cette cohabitation se veut conviviale et sans rapport de subordination entre les personnes concernées."
   },
   {
    "style": "Texte",
    "texte": "COAB, en s'occupant de rapprocher seniors et jeunes, souhaite :\n– créer ou retisser le lien social et intergénérationnel ;\n– prévenir l'isolement des accueillants et la solitude des jeunes ;\n– augmenter la sécurité des personnes les plus âgées, et ainsi contribuer à leur maintien à domicile le plus longtemps possible ;\n– faciliter l'accès des jeunes à un logement dans de bonnes conditions financières, en offrant une alternative nouvelle et solidaire à la pénurie de logements de courts séjours ;\n– optimiser l'occupation des logements et donc les dépenses énergétiques."
   },
   {
    "style": "Texte",
    "texte": "Il ne s'agit pas d'une solution de logement comme les autres. En effet, par son action COAB souhaite participer au développement des relations intergénérationnelles en favorisant le dialogue et la solidarité entre toutes les tranches d'âge dans un esprit de tolérance et de compréhension mutuelle."
   },
   {
    "style": "Texte",
    "texte": "Le jeune n'effectue pas d'aide qui s'apparente à des prestations d'aide à domicile, n'entretient pas le logement au-delà des parties qu'il habite ou qu'il partage, et ne prodigue pas de soins à la personne (toilette, habillage, administration de médicaments). Il ne peut se transformer en garde-malade, ni avoir vocation à décharger la famille de ses obligations (visites et devoir d'assistance)."
   },
   {
    "style": "Texte",
    "texte": "COAB n'est pas une agence immobilière, et proposer ou demander une chambre à l'association implique d'adhérer à son projet. Cette charte a été élaborée afin de définir les rôles et les valeurs à partager. Chaque nouvel adhérent est invité à en prendre connaissance et à confirmer, en la signant, son acceptation et son souhait de participer au développement d'un nouveau type de relations sociales et citoyennes entre les générations."
   },
   {
    "style": "Texte",
    "texte": "Toutes les personnes sont égales devant la loi et ont les mêmes droits sans discrimination notamment de race, de couleur, de sexe, de langue, de religion, d'opinion politique et de toute autre opinion, d'origine nationale ou sociale, de fortune, de naissance ou de toute autre situation."
   },
   {
    "style": "Section",
    "texte": "Article 1 : des principes et des valeurs"
   },
   {
    "style": "Texte",
    "texte": "Chaque membre du binôme adhérent à l'association s'engage à établir avec son hôte des relations basées sur le dialogue et l'attention mutuelle. Il ne s'agit pas simplement d'appliquer des principes de bon sens pour une vie en commun, mais d'aller vers l'autre afin de mieux le connaître et trouver avec lui le type de relation optimale pour une cohabitation réussie. Pas de « recettes miracles » mais des principes qui peuvent vous guider vers une relation harmonieuse."
   },
   {
    "style": "Texte",
    "texte": "**Discrétion :** respecter l'intimité de chacun, ne pas pénétrer dans une pièce sans y avoir été invité ou sans avoir sollicité la possibilité de le faire, excepté en cas d'urgence ou de danger."
   },
   {
    "style": "Texte",
    "texte": "**Tolérance :** comprendre que la vie comporte pour chacun des aléas et que chaque âge a ses plaisirs et déplaisirs. Partager ses connaissances et son expérience sans référence exagérée à un passé idéalisé."
   },
   {
    "style": "Texte",
    "texte": "**Respect et convivialité :** respecter la présence de l'autre dans l'espace de vie commune et dans les instants partagés, fussent-ils fugaces. Par exemple, se saluer lorsque l'on se croise, même les mauvais jours. Considérer l'autre comme son invité ou son hôte."
   },
   {
    "style": "Texte",
    "texte": "**Civisme :** n'introduire dans le lieu d'habitation aucune substance ou objet illicite."
   },
   {
    "style": "Texte",
    "texte": "**Savoir-vivre :** ne pas provoquer de nuisance sonore. Ranger ce que l'on dérange. Nettoyer ce que l'on utilise. Ne pas utiliser les biens d'autrui sans son accord. Acheter des produits d'entretien (lessive, papier toilette). Prévenir si l'on s'absente plusieurs jours ou que l'on rentre plus tard que prévu. En formule solidaire, respecter l'engagement de présence contractuel et respecter un délai de prévenance raisonnable avant toute absence pour que la famille du senior ait le temps de s'organiser."
   },
   {
    "style": "Texte",
    "texte": "**Solidarité :** proposer spontanément de rendre service si l'un des occupants semble momentanément en difficulté."
   },
   {
    "style": "Section",
    "texte": "Article 2 : une association pour harmoniser la cohabitation"
   },
   {
    "style": "Texte",
    "texte": "Les présentations se font après étude des dossiers de candidature lorsqu'une adéquation est trouvée entre les propositions de l'accueillant et d'un jeune. Un rendez-vous est organisé par l'association au domicile de l'accueillant afin qu'ils discutent ensemble des droits et obligations de chacun et prennent le temps de bien se connaître. L'association jugera de l'opportunité d'être présente ou non au rendez-vous. Cet échange est destiné à permettre de définir ensemble les attentes et les limites de chacun, et une occasion de se connaître et d'évoquer les différents aspects de la future vie en commun."
   },
   {
    "style": "Texte",
    "texte": "Chaque membre du binôme s'engage à adhérer à COAB, à remplir un contrat de cohabitation intergénérationnelle solidaire pour contractualiser dans un cadre juridique leur accord et à signer cette charte. Les frais de suivi du binôme s'élèvent à {{frais_suivi}} € par mois."
   },
   {
    "style": "Texte",
    "texte": "En cas de reconduction de la cohabitation, les deux parties s'engagent à régler les frais de renouvellement et de suivi du binôme ; elles devront également signer à nouveau les documents administratifs (contrat, charte, bulletin d'adhésion) et fournir si nécessaire copie du titre de séjour, de l'assurance responsabilité civile, chèque de caution…"
   },
   {
    "style": "Section",
    "texte": "Article 3 : les engagements liés au logement"
   },
   {
    "style": "Texte",
    "texte": "L'accueillant doit mettre un logement meublé décent à la disposition du jeune et en assurer la jouissance paisible. Il doit y faire les réparations nécessaires, et il doit prévenir son assureur qu'il héberge un jeune."
   },
   {
    "style": "Texte",
    "texte": "Le jeune s'engage à respecter les règles de vie de leur entretien préalable et à s'acquitter des charges qui lui incombent. Il doit avoir un usage paisible des lieux et ne pas troubler la jouissance de son hôte ou du voisinage. Il doit entretenir les pièces dont il a la jouissance (cuisine, salle de bains…) ainsi que sa chambre, la tenir en bon état de propreté, remplacer, rembourser ou réparer tout bien dégradé. L'hébergement lui est réservé et se limite à lui seul. Il doit être en possession d'une assurance responsabilité civile locative et s'engage à donner à COAB, tous les mois, des nouvelles de sa cohabitation dans un esprit associatif (par e-mail ou par téléphone)."
   },
   {
    "style": "Section",
    "texte": "Article 4 : en cas de mésententes"
   },
   {
    "style": "Texte",
    "texte": "COAB accompagnera l'une ou l'autre partie dans les démarches relatives à la résolution du litige ou conflit. En cas de mésentente entre les parties, le représentant de COAB tiendra un rôle de médiateur conventionnel : il vérifiera le respect de la charte et des accords conclus entre les parties et tentera de trouver une solution à l'amiable. En cas de non-conciliation, l'hébergement prendra fin à l'issue d'un préavis d'un mois."
   },
   {
    "style": "Texte",
    "texte": "Une mésentente liée au non-respect de la charte ou aux engagements pris, constatée une deuxième fois avec le même adhérent, démontrant ainsi qu'il n'a pas les qualités pour participer à notre projet associatif, entraînera son exclusion définitive de l'association et donc la rupture des modalités d'hébergement. En cas de manquement particulièrement grave (inexécution ou comportement dont la gravité est avérée), l'accueillant ou l'accueilli pourra résilier unilatéralement le contrat, et ce sans délai. Aucun remboursement ne pourra être réclamé."
   },
   {
    "style": "Texte",
    "texte": "Fait à {{lieu_signature}}, le {{date_signature}}."
   },
   {
    "style": "Texte",
    "texte": "**Le senior accueillant** – {{senior_nom}} – {{mention_senior}}"
   },
   {
    "style": "Signature",
    "texte": "{{SIGNATURE_SENIOR}}"
   },
   {
    "style": "Texte",
    "texte": "**Le jeune accueilli** – {{jeune_nom}} – {{mention_jeune}}"
   },
   {
    "style": "Signature",
    "texte": "{{SIGNATURE_JEUNE}}"
   },
   {
    "style": "Texte",
    "texte": "**Pour l'association COAB** – {{coab_nom}}"
   },
   {
    "style": "Signature",
    "texte": "{{SIGNATURE_COAB}}"
   }
  ],
  "État des lieux": [
   {
    "style": "Titre",
    "texte": "ÉTAT DES LIEUX {{sens_majuscule}}"
   },
   {
    "style": "Texte",
    "texte": "Chambre et espaces partagés du logement de **{{senior_nom}}**, {{adresse_logement}} {{commune}}."
   },
   {
    "style": "Texte",
    "texte": "Jeune accueilli : **{{jeune_nom}}**. État des lieux établi le {{date_signature}}, en présence de COAB."
   },
   {
    "style": "Tableau",
    "texte": "{{TABLEAU}}"
   },
   {
    "style": "Texte",
    "texte": "Les deux parties reconnaissent l'exactitude du présent état des lieux."
   },
   {
    "style": "Texte",
    "texte": "**Le senior**, {{senior_nom}}, {{mention_senior}} :"
   },
   {
    "style": "Signature",
    "texte": "{{SIGNATURE_SENIOR}}"
   },
   {
    "style": "Texte",
    "texte": "**Le jeune accueilli**, {{jeune_nom}}, {{mention_jeune}} :"
   },
   {
    "style": "Signature",
    "texte": "{{SIGNATURE_JEUNE}}"
   }
  ],
  "Reçu frais de suivi": [
   {
    "style": "Texte",
    "texte": "**COAB – Cohabitation intergénérationnelle solidaire en Ariège**"
   },
   {
    "style": "Titre",
    "texte": "REÇU N° {{numero}}"
   },
   {
    "style": "Texte",
    "texte": "L'association COAB reconnaît avoir reçu de **{{payeur_nom}}** la somme de **{{montant}} €**, par {{moyen}} le {{date_paiement}}, au titre des frais de suivi de la cohabitation {{binome}}{{periode_texte}}."
   },
   {
    "style": "Texte",
    "texte": "Ce reçu ne constitue pas un reçu fiscal."
   },
   {
    "style": "Texte",
    "texte": "Fait à Foix, le {{date_du_jour}}."
   },
   {
    "style": "Texte",
    "texte": "Pour COAB : {{coab_nom}}"
   }
  ],
  "Mail documents signés": [
   {
    "style": "Objet",
    "texte": "COAB – Vos documents signés"
   },
   {
    "style": "Texte",
    "texte": "Bonjour {{prenoms}},\n\nVous trouverez en pièce jointe {{liste_documents}}, signé(s) le {{date_du_jour}}. Gardez-les précieusement.\n\nN'hésitez pas à nous contacter pour toute question."
   }
  ],
  "Mail reçu": [
   {
    "style": "Objet",
    "texte": "COAB – Reçu {{numero}} pour vos frais de suivi"
   },
   {
    "style": "Texte",
    "texte": "Bonjour {{prenom}},\n\nMerci pour votre paiement de {{montant}} € au titre des frais de suivi{{periode_texte}}. Vous trouverez votre reçu en pièce jointe."
   }
  ]
 },
 "referentiels": [
  {
   "index": 3,
   "nom": "Macif 2026 (annexe 3)"
  },
  {
   "index": 4,
   "nom": "Macif an 1 · 2027 (annexe 2)"
  },
  {
   "index": 5,
   "nom": "Macif an 2 · 2028 (annexe 2)"
  },
  {
   "index": 6,
   "nom": "Macif an 3 · 2029 (annexe 2)"
  },
  {
   "index": 7,
   "nom": "CAF (à compléter)"
  },
  {
   "index": 8,
   "nom": "CDD de Pedro (proposition)"
  },
  {
   "index": 9,
   "nom": "Sans objectif (dates libres)"
  }
 ],
 "periodes": {
  "Macif 2026 (annexe 3)": {
   "debut": "2026-01-01",
   "fin": "2026-12-31"
  },
  "Macif an 1 · 2027 (annexe 2)": {
   "debut": "2027-01-01",
   "fin": "2027-12-31"
  },
  "Macif an 2 · 2028 (annexe 2)": {
   "debut": "2028-01-01",
   "fin": "2028-12-31"
  },
  "Macif an 3 · 2029 (annexe 2)": {
   "debut": "2029-01-01",
   "fin": "2029-12-31"
  },
  "CDD de Pedro (proposition)": {
   "debut": "2026-10-01",
   "fin": "2027-03-31"
  }
 },
 "indicateurs": {
  "K01": {
   "label": "Cohabitations intergénérationnelles mises en place",
   "contexte": "Annexe 3 : 4 cohabitations en 2026 (4 jeunes + 4 seniors), contrat loi ELAN + charte. Annexe 2 : 4 / 10 / 15.",
   "cibles": {
    "Macif 2026 (annexe 3)": 4.0,
    "Macif an 1 · 2027 (annexe 2)": 4.0,
    "Macif an 2 · 2028 (annexe 2)": 10.0,
    "Macif an 3 · 2029 (annexe 2)": 15.0,
    "CDD de Pedro (proposition)": 3.0
   }
  },
  "K02": {
   "label": "Jeunes accompagnés",
   "contexte": "Jeunes ayant une cohabitation active sur la période (une personne relogée compte une fois).",
   "cibles": {
    "Macif 2026 (annexe 3)": 4.0,
    "Macif an 1 · 2027 (annexe 2)": 4.0,
    "Macif an 2 · 2028 (annexe 2)": 10.0,
    "Macif an 3 · 2029 (annexe 2)": 15.0,
    "CDD de Pedro (proposition)": 4.0
   }
  },
  "K03": {
   "label": "Seniors accompagnés (foyers hébergeurs)",
   "contexte": "Un couple de seniors compte comme un foyer hébergeur.",
   "cibles": {
    "Macif 2026 (annexe 3)": 4.0,
    "Macif an 1 · 2027 (annexe 2)": 4.0,
    "Macif an 2 · 2028 (annexe 2)": 10.0,
    "Macif an 3 · 2029 (annexe 2)": 15.0,
    "CDD de Pedro (proposition)": 4.0
   }
  },
  "K04": {
   "label": "Suivis réalisés par binôme (moyenne)",
   "contexte": "Annexe 3 : suivi mensuel systématique. Annexe 2 : 6 / 12 / 12 suivis par an et par binôme.",
   "cibles": {
    "Macif an 1 · 2027 (annexe 2)": 6.0,
    "Macif an 2 · 2028 (annexe 2)": 12.0,
    "Macif an 3 · 2029 (annexe 2)": 12.0,
    "CDD de Pedro (proposition)": 6.0
   }
  },
  "K05": {
   "label": "Campagnes de questionnaires de satisfaction",
   "contexte": "2 campagnes par an (1 par semestre) lors des suivis à domicile. An 1 : mise en place des outils avec l'UR Occitanie.",
   "cibles": {
    "Macif an 1 · 2027 (annexe 2)": 2.0,
    "Macif an 2 · 2028 (annexe 2)": 2.0,
    "Macif an 3 · 2029 (annexe 2)": 2.0,
    "CDD de Pedro (proposition)": 1.0
   }
  },
  "K06": {
   "label": "Questionnaires remplis par les hébergeurs",
   "contexte": "Fiches « Visite de suivi + satisfaction ».",
   "cibles": {}
  },
  "K07": {
   "label": "Questionnaires remplis par les hébergés",
   "contexte": "Fiches « Visite de suivi + satisfaction ».",
   "cibles": {}
  },
  "K08": {
   "label": "Taux de satisfaction des hébergeurs",
   "contexte": "Part des réponses « satisfait » ou « très satisfait ». Visé : plus de 70 % / 80 % / 85 %.",
   "cibles": {
    "Macif an 1 · 2027 (annexe 2)": 0.7,
    "Macif an 2 · 2028 (annexe 2)": 0.8,
    "Macif an 3 · 2029 (annexe 2)": 0.85
   }
  },
  "K09": {
   "label": "Taux de satisfaction des hébergés",
   "contexte": "Idem, distingué des hébergeurs.",
   "cibles": {
    "Macif an 1 · 2027 (annexe 2)": 0.7,
    "Macif an 2 · 2028 (annexe 2)": 0.8,
    "Macif an 3 · 2029 (annexe 2)": 0.85
   }
  },
  "K10": {
   "label": "Ateliers et actions collectives organisés",
   "contexte": "Annexe 2 : 3 à 5 / 6 à 8 / 8 à 10 (bas de la fourchette).",
   "cibles": {
    "Macif an 1 · 2027 (annexe 2)": 3.0,
    "Macif an 2 · 2028 (annexe 2)": 6.0,
    "Macif an 3 · 2029 (annexe 2)": 8.0,
    "CDD de Pedro (proposition)": 4.0
   }
  },
  "K11": {
   "label": "Participants aux actions collectives",
   "contexte": "Environ 50 / 75 / 100 personnes.",
   "cibles": {
    "Macif an 1 · 2027 (annexe 2)": 50.0,
    "Macif an 2 · 2028 (annexe 2)": 75.0,
    "Macif an 3 · 2029 (annexe 2)": 100.0
   }
  },
  "K12": {
   "label": "Taux de participation aux ateliers intergénérationnels",
   "contexte": "Remplissage des ateliers : 50-60 % / 60-70 % / 70 % et plus.",
   "cibles": {
    "Macif an 1 · 2027 (annexe 2)": 0.5,
    "Macif an 2 · 2028 (annexe 2)": 0.6,
    "Macif an 3 · 2029 (annexe 2)": 0.7
   }
  },
  "K13": {
   "label": "Partenaires opérationnels mobilisés",
   "contexte": "5 / 8 / 10 partenaires. Colonne « Partenaire opérationnel » des Contacts.",
   "cibles": {
    "Macif an 1 · 2027 (annexe 2)": 5.0,
    "Macif an 2 · 2028 (annexe 2)": 8.0,
    "Macif an 3 · 2029 (annexe 2)": 10.0
   }
  },
  "K14": {
   "label": "Partenariats locaux formalisés",
   "contexte": "Annexe 3 : au moins 5 partenariats formalisés (repérage, orientation, suivi).",
   "cibles": {
    "Macif 2026 (annexe 3)": 5.0
   }
  },
  "K15": {
   "label": "Personnes âgées sensibilisées lors des actions collectives",
   "contexte": "Annexe 3 : au moins 50 personnes âgées sensibilisées. Compté via les émargements.",
   "cibles": {
    "Macif 2026 (annexe 3)": 50.0
   }
  },
  "K16": {
   "label": "Visites à domicile d'évaluation (diagnostics seniors)",
   "contexte": "Annexe 3 : 10 visites à domicile individualisées.",
   "cibles": {
    "Macif 2026 (annexe 3)": 10.0,
    "CDD de Pedro (proposition)": 6.0
   }
  },
  "K17": {
   "label": "Nouveaux seniors rencontrés",
   "contexte": "Personnes « Senior » ou « Couple de seniors » rencontrées pour la première fois sur la période.",
   "cibles": {
    "CDD de Pedro (proposition)": 12.0
   }
  },
  "K18": {
   "label": "Nouveaux jeunes rencontrés",
   "contexte": "Personnes « Jeune » rencontrées pour la première fois sur la période.",
   "cibles": {}
  },
  "K19": {
   "label": "Rencontres de présentation jeune-senior",
   "contexte": "Fiches « Rencontre de présentation ».",
   "cibles": {
    "CDD de Pedro (proposition)": 15.0
   }
  }
 },
 "financements": [
  {
   "statut": "Obtenu",
   "financeur": "Fondation Macif",
   "objet": "Programme Cohabitation intergénérationnelle solidaire",
   "depot": "Mai 2026",
   "montant": 10000.0,
   "reponse": "Validé à l'unanimité le 20/05 ; convention août ; versement sept.",
   "prochaine_etape": "Bilan d'utilisation ; mécénat de compétences / véhicule",
   "debut_periode": "2026-01-01",
   "date_bilan": "",
   "indicateurs": "Annexes 2 et 3 de la convention (objectifs ci-dessous)",
   "convention": ""
  },
  {
   "statut": "Obtenu",
   "financeur": "CAF de l'Ariège",
   "objet": "Subvention de fonctionnement – déploiement du dispositif CIS",
   "depot": "Mai 2026",
   "montant": 5000.0,
   "reponse": "Commission du 03/07 ; notifié le 20/07 ; acompte 70 % en août",
   "prochaine_etape": "Bilan pour le solde ; demande 2027",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "À compléter d'après la convention CAF",
   "convention": ""
  },
  {
   "statut": "En attente",
   "financeur": "Conseil départemental – CFPPA",
   "objet": "AAC 2027 – ateliers prévention perte d'autonomie",
   "depot": "02/10/2026",
   "montant": null,
   "reponse": "Le 07/10, le service n'avait pas trouvé le mail ; WeTransfer téléchargé le 08/10",
   "prochaine_etape": "Faire confirmer la recevabilité",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "En attente",
   "financeur": "Abilitis",
   "objet": "Demande de subvention CIS",
   "depot": "29/07/2026",
   "montant": null,
   "reponse": "Accusé de réception seulement",
   "prochaine_etape": "Relancer",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "Réorientée",
   "financeur": "Klésia Agirc-Arrco",
   "objet": "Demande de soutien",
   "depot": "Été 2026",
   "montant": null,
   "reponse": "Transmise au service Habitat (27/08)",
   "prochaine_etape": "Vérifier le RDV avec le service Habitat",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "À préparer",
   "financeur": "Fondation AG2R La Mondiale",
   "objet": "Financement 2027 (changement d'échelle)",
   "depot": "—",
   "montant": null,
   "reponse": "Intérêt exprimé (sept.)",
   "prochaine_etape": "Rédiger la demande",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "À préparer",
   "financeur": "Politique de la ville 2027 (État – DDETSPP)",
   "objet": "AAP QPV Foix / Pamiers / Saint-Girons",
   "depot": "—",
   "montant": null,
   "reponse": "Avis favorable pour 2027 (mail du 28/08)",
   "prochaine_etape": "Déposer dans les délais 2027",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "À préparer",
   "financeur": "Région Occitanie",
   "objet": "Volet régional Politique de la ville",
   "depot": "—",
   "montant": null,
   "reponse": "Non déposé en 2026",
   "prochaine_etape": "Déposer sur la plateforme régionale en 2027",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "À préparer",
   "financeur": "Caisse d'Épargne",
   "objet": "Programme de mécénat",
   "depot": "—",
   "montant": null,
   "reponse": "Éligible après 12 mois d'existence (déc. 2026)",
   "prochaine_etape": "Déposer début 2027",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "Refusé / non financé",
   "financeur": "Politique de la ville 2026 – Foix (ANCT n°00405845)",
   "objet": "AAP QPV Foix",
   "depot": "Mars 2026 (modifié 29/07)",
   "montant": 0.0,
   "reponse": "Pas de crédits 2026 (28/08)",
   "prochaine_etape": "Redéposer 2027",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "Refusé / non financé",
   "financeur": "Politique de la ville 2026 – Saint-Girons",
   "objet": "AAP QPV Saint-Girons",
   "depot": "Mars 2026",
   "montant": 0.0,
   "reponse": "Même campagne que Foix (à confirmer)",
   "prochaine_etape": "Redéposer 2027",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "Refusé",
   "financeur": "Carsat MP / ARS",
   "objet": "AAP « Lien social et innovation » 2026",
   "depot": "Mars 2026",
   "montant": 0.0,
   "reponse": "Rejet notifié le 15/07 ; débrief le 29/07",
   "prochaine_etape": "Retravailler pour 2027",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "Refusé",
   "financeur": "Fondations d'entreprise (TotalEnergies, Carrefour, Fondation de France, Decathlon)",
   "objet": "Mécénat véhicule",
   "depot": "Oct. 2026",
   "montant": 0.0,
   "reponse": "Refus",
   "prochaine_etape": "Fondation Mobivia / Ariège Assistance",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "Sans réponse",
   "financeur": "CCAS de Foix",
   "objet": "Subvention 2026",
   "depot": "Janv. 2026",
   "montant": null,
   "reponse": "Rencontre en février, pas de décision connue",
   "prochaine_etape": "Demander une réponse",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "Sans réponse",
   "financeur": "Fondation Vinci, Klésia, Laforêt, FDVA, Crédit Agricole (AAP)",
   "objet": "Demandes 2026",
   "depot": "2026",
   "montant": null,
   "reponse": "Relances juillet ; pas de réponse trouvée dans les mails avr.-nov.",
   "prochaine_etape": "Vérifier le statut (dossiers Drive 03 > Refusés)",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "Objectifs chiffrés par référentiel",
   "financeur": "",
   "objet": "",
   "depot": "",
   "montant": null,
   "reponse": "",
   "prochaine_etape": "",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "Une colonne = un référentiel (convention ou objectif interne), avec ses dates. Case vide = pas d'objectif. Les cases jaunes se modifient.",
   "financeur": "",
   "objet": "",
   "depot": "",
   "montant": null,
   "reponse": "",
   "prochaine_etape": "",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "Réf.",
   "financeur": "Indicateur",
   "objet": "Ce que dit la convention / contexte",
   "depot": "Macif 2026 (annexe 3)",
   "montant": "Macif an 1 · 2027 (annexe 2)",
   "reponse": "Macif an 2 · 2028 (annexe 2)",
   "prochaine_etape": "Macif an 3 · 2029 (annexe 2)",
   "debut_periode": "CAF (à com",
   "date_bilan": "CDD de Ped",
   "indicateurs": "Sans objectif (dates libres)",
   "convention": ""
  },
  {
   "statut": "K01",
   "financeur": "Cohabitations intergénérationnelles mises en place",
   "objet": "Annexe 3 : 4 cohabitations en 2026 (4 jeunes + 4 seniors), contrat loi ELAN + charte. Annexe 2 : 4 / 10 / 15.",
   "depot": "4.0",
   "montant": 4.0,
   "reponse": "10.0",
   "prochaine_etape": "15.0",
   "debut_periode": "",
   "date_bilan": "3.0",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K02",
   "financeur": "Jeunes accompagnés",
   "objet": "Jeunes ayant une cohabitation active sur la période (une personne relogée compte une fois).",
   "depot": "4.0",
   "montant": 4.0,
   "reponse": "10.0",
   "prochaine_etape": "15.0",
   "debut_periode": "",
   "date_bilan": "4.0",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K03",
   "financeur": "Seniors accompagnés (foyers hébergeurs)",
   "objet": "Un couple de seniors compte comme un foyer hébergeur.",
   "depot": "4.0",
   "montant": 4.0,
   "reponse": "10.0",
   "prochaine_etape": "15.0",
   "debut_periode": "",
   "date_bilan": "4.0",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K04",
   "financeur": "Suivis réalisés par binôme (moyenne)",
   "objet": "Annexe 3 : suivi mensuel systématique. Annexe 2 : 6 / 12 / 12 suivis par an et par binôme.",
   "depot": "",
   "montant": 6.0,
   "reponse": "12.0",
   "prochaine_etape": "12.0",
   "debut_periode": "",
   "date_bilan": "6.0",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K05",
   "financeur": "Campagnes de questionnaires de satisfaction",
   "objet": "2 campagnes par an (1 par semestre) lors des suivis à domicile. An 1 : mise en place des outils avec l'UR Occitanie.",
   "depot": "",
   "montant": 2.0,
   "reponse": "2.0",
   "prochaine_etape": "2.0",
   "debut_periode": "",
   "date_bilan": "1.0",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K06",
   "financeur": "Questionnaires remplis par les hébergeurs",
   "objet": "Fiches « Visite de suivi + satisfaction ».",
   "depot": "",
   "montant": null,
   "reponse": "",
   "prochaine_etape": "",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K07",
   "financeur": "Questionnaires remplis par les hébergés",
   "objet": "Fiches « Visite de suivi + satisfaction ».",
   "depot": "",
   "montant": null,
   "reponse": "",
   "prochaine_etape": "",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K08",
   "financeur": "Taux de satisfaction des hébergeurs",
   "objet": "Part des réponses « satisfait » ou « très satisfait ». Visé : plus de 70 % / 80 % / 85 %.",
   "depot": "",
   "montant": 0.7,
   "reponse": "0.8",
   "prochaine_etape": "0.85",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K09",
   "financeur": "Taux de satisfaction des hébergés",
   "objet": "Idem, distingué des hébergeurs.",
   "depot": "",
   "montant": 0.7,
   "reponse": "0.8",
   "prochaine_etape": "0.85",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K10",
   "financeur": "Ateliers et actions collectives organisés",
   "objet": "Annexe 2 : 3 à 5 / 6 à 8 / 8 à 10 (bas de la fourchette).",
   "depot": "",
   "montant": 3.0,
   "reponse": "6.0",
   "prochaine_etape": "8.0",
   "debut_periode": "",
   "date_bilan": "4.0",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K11",
   "financeur": "Participants aux actions collectives",
   "objet": "Environ 50 / 75 / 100 personnes.",
   "depot": "",
   "montant": 50.0,
   "reponse": "75.0",
   "prochaine_etape": "100.0",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K12",
   "financeur": "Taux de participation aux ateliers intergénérationnels",
   "objet": "Remplissage des ateliers : 50-60 % / 60-70 % / 70 % et plus.",
   "depot": "",
   "montant": 0.5,
   "reponse": "0.6",
   "prochaine_etape": "0.7",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K13",
   "financeur": "Partenaires opérationnels mobilisés",
   "objet": "5 / 8 / 10 partenaires. Colonne « Partenaire opérationnel » des Contacts.",
   "depot": "",
   "montant": 5.0,
   "reponse": "8.0",
   "prochaine_etape": "10.0",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K14",
   "financeur": "Partenariats locaux formalisés",
   "objet": "Annexe 3 : au moins 5 partenariats formalisés (repérage, orientation, suivi).",
   "depot": "5.0",
   "montant": null,
   "reponse": "",
   "prochaine_etape": "",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K15",
   "financeur": "Personnes âgées sensibilisées lors des actions collectives",
   "objet": "Annexe 3 : au moins 50 personnes âgées sensibilisées. Compté via les émargements.",
   "depot": "50.0",
   "montant": null,
   "reponse": "",
   "prochaine_etape": "",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K16",
   "financeur": "Visites à domicile d'évaluation (diagnostics seniors)",
   "objet": "Annexe 3 : 10 visites à domicile individualisées.",
   "depot": "10.0",
   "montant": null,
   "reponse": "",
   "prochaine_etape": "",
   "debut_periode": "",
   "date_bilan": "6.0",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K17",
   "financeur": "Nouveaux seniors rencontrés",
   "objet": "Personnes « Senior » ou « Couple de seniors » rencontrées pour la première fois sur la période.",
   "depot": "",
   "montant": null,
   "reponse": "",
   "prochaine_etape": "",
   "debut_periode": "",
   "date_bilan": "12.0",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K18",
   "financeur": "Nouveaux jeunes rencontrés",
   "objet": "Personnes « Jeune » rencontrées pour la première fois sur la période.",
   "depot": "",
   "montant": null,
   "reponse": "",
   "prochaine_etape": "",
   "debut_periode": "",
   "date_bilan": "",
   "indicateurs": "",
   "convention": ""
  },
  {
   "statut": "K19",
   "financeur": "Rencontres de présentation jeune-senior",
   "objet": "Fiches « Rencontre de présentation ».",
   "depot": "",
   "montant": null,
   "reponse": "",
   "prochaine_etape": "",
   "debut_periode": "",
   "date_bilan": "15.0",
   "indicateurs": "",
   "convention": ""
  }
 ]
};
