// Catalogue des services et documents. Modifiable : ajoutez un service ou un document, puis regénérez l'application.
window.CATALOGUE = [
 {
  "id": "direction",
  "name": "Service de la Direction de l'IEPP",
  "short": "Direction",
  "icon": "🏛️",
  "c1": "#ea580c",
  "c2": "#9a3412",
  "items": [
   {
    "id": "d1",
    "label": "Arrêté de nomination du Directeur de l'IEPP",
    "desc": "Acte officiel du Ministère de l'Éducation Nationale et de l'Alphabétisation (MENA).",
    "essential": true
   },
   {
    "id": "d2",
    "label": "Projet d'Établissement (PEP)",
    "desc": "Document stratégique triennal aligné sur le Plan Sectoriel Éducation/Formation (PSE).",
    "essential": true
   },
   {
    "id": "d3",
    "label": "Règlement intérieur de l'IEPP",
    "desc": "Règles de vie scolaire validées par le conseil d'établissement.",
    "essential": true
   },
   {
    "id": "d4",
    "label": "Organigramme des services de l'IEPP",
    "desc": "Répartition des postes conformément à l'organigramme du MENA.",
    "essential": false
   },
   {
    "id": "d5",
    "label": "Registre des correspondances (courrier entrant/sortant)",
    "desc": "Numérotation et archivage des courriers administratifs.",
    "essential": true
   },
   {
    "id": "d6",
    "label": "Chronogramme annuel des activités",
    "desc": "Calendrier officiel des réunions, inspections et évaluations.",
    "essential": true
   },
   {
    "id": "d7",
    "label": "Procès-verbaux des conseils de direction",
    "desc": "Comptes rendus signés des séances tenues.",
    "essential": true
   },
   {
    "id": "d8",
    "label": "Tableau de bord de pilotage de l'IEPP",
    "desc": "Indicateurs de performance transmis à la DRENA.",
    "essential": false
   },
   {
    "id": "d9",
    "label": "Rapports périodiques à la DRENA",
    "desc": "Comptes rendus trimestriels à la Direction Régionale.",
    "essential": true
   }
  ]
 },
 {
  "id": "pedagogie",
  "name": "Service Pédagogique",
  "short": "Pédagogie",
  "icon": "📖",
  "c1": "#059669",
  "c2": "#065f46",
  "items": [
   {
    "id": "p1",
    "label": "Programmes officiels MENA (Préscolaire & Primaire)",
    "desc": "Référentiels nationaux des compétences par niveau (CP1, CP2, CE1, CE2, CM1, CM2).",
    "essential": true
   },
   {
    "id": "p2",
    "label": "Progressions et répartitions annuelles",
    "desc": "Découpage des contenus par période et par classe.",
    "essential": true
   },
   {
    "id": "p3",
    "label": "Fiches de préparation de leçons",
    "desc": "Préparation quotidienne des enseignants selon le canevas MENA.",
    "essential": true
   },
   {
    "id": "p4",
    "label": "Cahiers de textes / journaux de classe",
    "desc": "Traçabilité des séances effectuées.",
    "essential": true
   },
   {
    "id": "p5",
    "label": "Registre d'appel et de présence",
    "desc": "Suivi de l'assiduité des élèves.",
    "essential": true
   },
   {
    "id": "p6",
    "label": "Manuels et guides du maître (éditions officielles)",
    "desc": "Supports didactiques agréés par le MENA.",
    "essential": true
   },
   {
    "id": "p7",
    "label": "Grilles d'observation de classe",
    "desc": "Outils d'inspection pédagogique directe.",
    "essential": true
   },
   {
    "id": "p8",
    "label": "Rapports d'inspection des enseignants",
    "desc": "Évaluations individuelles et recommandations.",
    "essential": true
   },
   {
    "id": "p9",
    "label": "Cahier de suivi des remédiations",
    "desc": "Actions correctives après évaluation.",
    "essential": false
   },
   {
    "id": "p10",
    "label": "Inventaire de la bibliothèque et du matériel didactique",
    "desc": "Supports pédagogiques et équipements de classe.",
    "essential": false
   },
   {
    "id": "p11",
    "label": "Fiches de suivi des classes multigrades",
    "desc": "Organisation spécifique des écoles rurales ivoiriennes.",
    "essential": false
   }
  ]
 },
 {
  "id": "examens",
  "name": "Service des Examens et Évaluations",
  "short": "Examens",
  "icon": "📝",
  "c1": "#f59e0b",
  "c2": "#b45309",
  "items": [
   {
    "id": "e1",
    "label": "Calendrier des compositions et examens",
    "desc": "Dates officielles fixées par la DECO (Direction des Examens et Concours).",
    "essential": true
   },
   {
    "id": "e2",
    "label": "Banque de sujets d'évaluation",
    "desc": "Sujets archivés par niveau et discipline.",
    "essential": true
   },
   {
    "id": "e3",
    "label": "Grilles de correction et barèmes",
    "desc": "Critères harmonisés de notation.",
    "essential": true
   },
   {
    "id": "e4",
    "label": "Procès-verbaux des délibérations",
    "desc": "Décisions des jurys de fin d'année.",
    "essential": true
   },
   {
    "id": "e5",
    "label": "Registres de notes et bulletins",
    "desc": "Résultats individuels et classements.",
    "essential": true
   },
   {
    "id": "e6",
    "label": "Statistiques de réussite au CEPE",
    "desc": "Taux de passage au Certificat d'Études Primaires Élémentaires.",
    "essential": false
   },
   {
    "id": "e7",
    "label": "Listes des candidats au CEPE",
    "desc": "Inscriptions officielles des élèves de CM2.",
    "essential": true
   },
   {
    "id": "e8",
    "label": "Rapports d'analyse des évaluations",
    "desc": "Interprétation des performances par classe.",
    "essential": false
   },
   {
    "id": "e9",
    "label": "Fiches de saisie des notes (format DECO)",
    "desc": "Transmission des résultats à la DECO.",
    "essential": true
   }
  ]
 },
 {
  "id": "personnel",
  "name": "Service du Personnel et des Ressources Humaines",
  "short": "Personnel",
  "icon": "👥",
  "c1": "#e11d48",
  "c2": "#9f1239",
  "items": [
   {
    "id": "r1",
    "label": "Dossiers individuels des enseignants",
    "desc": "Diplômes, arrêtés d'intégration, états de service (Fonction Publique).",
    "essential": true
   },
   {
    "id": "r2",
    "label": "Registre du personnel de l'IEPP",
    "desc": "Effectifs, postes et affectations.",
    "essential": true
   },
   {
    "id": "r3",
    "label": "Fiches de présence et congés",
    "desc": "Suivi des absences et autorisations.",
    "essential": true
   },
   {
    "id": "r4",
    "label": "Plan de formation continue (CAFOP / DRENA)",
    "desc": "Besoins et sessions de renforcement des enseignants.",
    "essential": true
   },
   {
    "id": "r5",
    "label": "Fiches de notation et d'évaluation professionnelle",
    "desc": "Notation annuelle des agents selon les critères MENA.",
    "essential": true
   },
   {
    "id": "r6",
    "label": "Registre des sanctions et distinctions",
    "desc": "Mesures disciplinaires et mérites.",
    "essential": false
   },
   {
    "id": "r7",
    "label": "État des effectifs enseignants par classe",
    "desc": "Ratio maître/élèves par niveau.",
    "essential": true
   },
   {
    "id": "r8",
    "label": "Contrats des enseignants vacataires",
    "desc": "Engagements temporaires et paiements.",
    "essential": false
   },
   {
    "id": "r9",
    "label": "Liste des enseignants à former (CAFOP)",
    "desc": "Identification des besoins de qualification.",
    "essential": false
   }
  ]
 },
 {
  "id": "finances",
  "name": "Service Administratif et Financier",
  "short": "Finances",
  "icon": "📊",
  "c1": "#0284c7",
  "c2": "#075985",
  "items": [
   {
    "id": "f1",
    "label": "Budget prévisionnel annuel de l'IEPP",
    "desc": "Prévisions de recettes et dépenses validées.",
    "essential": true
   },
   {
    "id": "f2",
    "label": "Livre de caisse / journal comptable",
    "desc": "Enregistrement chronologique des opérations.",
    "essential": true
   },
   {
    "id": "f3",
    "label": "Pièces justificatives de dépenses",
    "desc": "Factures, reçus et bons d'achat.",
    "essential": true
   },
   {
    "id": "f4",
    "label": "Registre des cotisations des parents (APE/COGES)",
    "desc": "Suivi des contributions des Comités de Gestion.",
    "essential": true
   },
   {
    "id": "f5",
    "label": "Inventaire du patrimoine de l'IEPP",
    "desc": "Mobilier, matériel et équipements.",
    "essential": true
   },
   {
    "id": "f6",
    "label": "Rapports financiers périodiques",
    "desc": "Situation trimestrielle des comptes.",
    "essential": false
   },
   {
    "id": "f7",
    "label": "Fiches de paie et états de solde",
    "desc": "Rémunérations des agents et vacataires.",
    "essential": true
   },
   {
    "id": "f8",
    "label": "Rapports d'audit interne",
    "desc": "Contrôles et régularisations comptables.",
    "essential": false
   },
   {
    "id": "f9",
    "label": "Documents COGES (Comité de Gestion)",
    "desc": "Statuts, PV d'élection et rapports du COGES.",
    "essential": true
   }
  ]
 },
 {
  "id": "scolarite",
  "name": "Service de la Scolarité et des Statistiques",
  "short": "Scolarité",
  "icon": "🎓",
  "c1": "#7c3aed",
  "c2": "#5b21b6",
  "items": [
   {
    "id": "s1",
    "label": "Registre matricule des élèves",
    "desc": "Identification unique de chaque élève (matricule MENA).",
    "essential": true
   },
   {
    "id": "s2",
    "label": "Fiches d'inscription et d'état civil",
    "desc": "Extraits de naissance et dossiers d'admission.",
    "essential": true
   },
   {
    "id": "s3",
    "label": "Certificats de scolarité et attestations",
    "desc": "Documents délivrés aux familles.",
    "essential": true
   },
   {
    "id": "s4",
    "label": "Registre des mouvements d'élèves",
    "desc": "Entrées, sorties et transferts.",
    "essential": true
   },
   {
    "id": "s5",
    "label": "Statistiques de scolarisation (SIGE)",
    "desc": "Effectifs par sexe, âge et niveau pour le Système d'Information de Gestion de l'Éducation.",
    "essential": true
   },
   {
    "id": "s6",
    "label": "Cartes scolaires et listes de classe",
    "desc": "Répartition des élèves par section.",
    "essential": true
   },
   {
    "id": "s7",
    "label": "Dossiers des élèves à besoins spécifiques",
    "desc": "Suivi des cas particuliers et inclusions.",
    "essential": false
   },
   {
    "id": "s8",
    "label": "Rapports de recensement annuel (SIGE)",
    "desc": "Données transmises à la DRENA et au MENA.",
    "essential": true
   },
   {
    "id": "s9",
    "label": "Fiches de suivi des filles scolarisées",
    "desc": "Indicateurs de parité selon la politique nationale.",
    "essential": false
   }
  ]
 },
 {
  "id": "inspection",
  "name": "Service de l'Inspection et du Contrôle",
  "short": "Inspection",
  "icon": "🛡️",
  "c1": "#0d9488",
  "c2": "#115e59",
  "items": [
   {
    "id": "i1",
    "label": "Plan annuel d'inspection",
    "desc": "Programmation des visites par école et par maître.",
    "essential": true
   },
   {
    "id": "i2",
    "label": "Cahier de tournée de l'inspecteur",
    "desc": "Traçabilité des visites effectuées.",
    "essential": true
   },
   {
    "id": "i3",
    "label": "Grilles d'évaluation normalisées (MENA)",
    "desc": "Référentiel commun d'appréciation des enseignants.",
    "essential": true
   },
   {
    "id": "i4",
    "label": "Rapports de visite et fiches de notation",
    "desc": "Comptes rendus et notes attribuées.",
    "essential": true
   },
   {
    "id": "i5",
    "label": "Fiches de recommandations et suivi",
    "desc": "Prescriptions et vérification de leur application.",
    "essential": true
   },
   {
    "id": "i6",
    "label": "Registre des réclamations et recours",
    "desc": "Traitement des plaintes des usagers.",
    "essential": false
   },
   {
    "id": "i7",
    "label": "Rapports d'inspection générale",
    "desc": "Synthèses transmises à la DRENA et à l'IGE.",
    "essential": true
   },
   {
    "id": "i8",
    "label": "Tableau de suivi des remédiations",
    "desc": "État d'avancement des corrections exigées.",
    "essential": false
   },
   {
    "id": "i9",
    "label": "Fiches d'inspection des directeurs d'école",
    "desc": "Évaluation du pilotage des écoles rattachées.",
    "essential": true
   }
  ]
 },
 {
  "id": "vie",
  "name": "Service de la Vie Scolaire et des Partenariats",
  "short": "Vie scolaire",
  "icon": "🏫",
  "c1": "#65a30d",
  "c2": "#3f6212",
  "items": [
   {
    "id": "v1",
    "label": "Règlement et charte de vie scolaire",
    "desc": "Cadre de la discipline et du bien-être à l'école.",
    "essential": true
   },
   {
    "id": "v2",
    "label": "Registre des incidents et sanctions",
    "desc": "Suivi des cas disciplinaires.",
    "essential": true
   },
   {
    "id": "v3",
    "label": "Procès-verbaux des réunions de parents (APE)",
    "desc": "Comptes rendus des rencontres avec les Associations de Parents d'Élèves.",
    "essential": true
   },
   {
    "id": "v4",
    "label": "Conventions de partenariat (ONG, mairies, conseils régionaux)",
    "desc": "Accords avec les collectivités et partenaires.",
    "essential": false
   },
   {
    "id": "v5",
    "label": "Programme de cantines scolaires (PNS)",
    "desc": "Suivi du Programme National de Nutrition Scolaire.",
    "essential": false
   },
   {
    "id": "v6",
    "label": "Registre des activités périscolaires",
    "desc": "Clubs, sorties et projets éducatifs.",
    "essential": false
   },
   {
    "id": "v7",
    "label": "Fiches de liaison école-famille",
    "desc": "Communication avec les parents.",
    "essential": true
   },
   {
    "id": "v8",
    "label": "Rapports d'hygiène et de sécurité",
    "desc": "État des locaux et des équipements.",
    "essential": true
   },
   {
    "id": "v9",
    "label": "Documents de santé scolaire (visites médicales)",
    "desc": "Suivi médical des élèves et vaccinations.",
    "essential": false
   }
  ]
 }
];
