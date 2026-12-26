import type { Service } from './services';
import type { OfferingRecord } from './service-extensions';

export const laboratoryMethod = [
  {
    title: 'Diagnostic initial',
    text: 'Examiner le périmètre des essais ou étalonnages, les pratiques techniques, les documents et les écarts à traiter.',
  },
  {
    title: 'Coordination',
    text: 'Définir les interlocuteurs, les responsabilités, les priorités et les modalités de travail avec le laboratoire.',
  },
  {
    title: 'Accompagnement',
    text: 'Travailler sur les méthodes, les équipements, les compétences et les enregistrements à partir des activités réelles.',
  },
  {
    title: 'Audit interne',
    text: 'Évaluer le système de management et les activités techniques par des entretiens, des observations et des preuves traçables.',
  },
  {
    title: 'Conseil en amélioration',
    text: 'Analyser les causes des écarts, suivre les actions et examiner leur efficacité avec les responsables concernés.',
  },
  {
    title: 'Préparation à l’évaluation externe',
    text: 'Rassembler les éléments du dossier et préparer les équipes à l’évaluation. La décision d’accréditation appartient au SEMAC ou à l’organisme compétent.',
  },
];
export const laboratoryNotice =
  'NYXPERTISE HSE accompagne les laboratoires dans leur préparation à l’accréditation. Le cabinet n’est pas un organisme d’accréditation et ne garantit pas une décision favorable. L’évaluation et la décision relèvent du SEMAC pour les demandes qui lui sont adressées.';

export const activityRecords: Record<string, readonly OfferingRecord[]> = {
  'conseil-accompagnement-iso': [
    [
      'iso-22301',
      'Accompagnement ISO 22301',
      'Préparez la continuité de vos activités en identifiant les opérations prioritaires, leurs dépendances et les conditions de reprise après une perturbation.',
      'Activités prioritaires et impacts d’interruption|Stratégies de continuité et de reprise|Exercices et amélioration des dispositifs',
      'Analyse d’impact proposée|Plan de continuité à adapter|Programme d’exercices',
      'Directions, responsables risques, exploitation et continuité d’activité',
    ],
    [
      'iso-37301',
      'Accompagnement ISO 37301',
      'Structurez le management de la conformité autour des obligations identifiées, des responsabilités et du suivi des risques de non-conformité.',
      'Contexte et obligations de conformité|Responsabilités et culture de conformité|Évaluation et amélioration du dispositif',
      'Diagnostic de conformité organisationnelle|Matrice des responsabilités|Plan de déploiement du système',
      'Directions, responsables conformité, juridiques, HSE et contrôle interne',
    ],
    [
      'iso-31000',
      'Accompagnement ISO 31000',
      'Donnez un cadre commun à la gestion de vos risques, de leur identification à leur suivi. L’ISO 31000 fournit des lignes directrices et ne donne pas lieu à une certification.',
      'Contexte et critères de risque|Identification, analyse et évaluation des risques|Traitement, suivi et revue des risques',
      'Cartographie des risques|Plan de traitement des risques|Modalités de suivi et de revue',
      'Directions, responsables risques, HSE, qualité et pilotes de processus',
    ],
    [
      'iso-39001',
      'Accompagnement ISO 39001',
      'Structurez la prévention du risque routier lié à vos déplacements, à vos livraisons et à vos prestataires de transport dans un système de management.',
      'Exposition au risque routier|Conducteurs, véhicules et itinéraires|Suivi des événements routiers et amélioration',
      'Diagnostic du risque routier|Plan de prévention routière|Indicateurs de sécurité routière',
      'Directions, responsables transport, parc automobile, HSE et logistique',
    ],
    [
      'iso-26001',
      'Accompagnement ISO 26001',
      'Intégrez la responsabilité sociétale à vos décisions et à vos relations avec vos parties prenantes.',
      'Parties prenantes et enjeux prioritaires|Conditions de travail, environnement et loyauté des pratiques|Intégration et communication de la démarche',
      'Diagnostic de responsabilité sociétale|Plan d’actions prioritaires|Indicateurs de suivi de la démarche',
      'Directions, responsables RSE, ressources humaines, achats et QHSE',
    ],
  ],
  'formation-professionnelle': [
    [
      'iso-17025',
      'Formation ISO/IEC 17025',
      'Développez les compétences nécessaires pour comprendre l’organisation d’un laboratoire d’essais ou d’étalonnage et relier le management aux activités techniques.',
      'Compétences et enregistrements du laboratoire|Méthodes et équipements techniques|Validité des résultats et audit interne',
      'Programme laboratoire adapté|Simulation d’audit technique|Cas pratique d’enregistrement',
      'Responsables qualité et techniques, auditeurs et personnel de laboratoires',
    ],
    [
      'metrologie',
      'Formation en métrologie',
      'Apprenez à relier les besoins de mesure, la gestion des équipements et l’exploitation des résultats d’étalonnage aux usages du laboratoire ou de l’entreprise.',
      'Besoins de mesure et critères d’acceptation|Traçabilité et exploitation des étalonnages|Incertitudes et décisions techniques',
      'Programme métrologie adapté|Exercice sur un résultat d’étalonnage|Cas pratique de suivi d’équipement',
      'Responsables métrologie, techniciens, qualité et maintenance',
    ],
    [
      'gestion-non-conformites',
      'Formation à la gestion des non-conformités',
      'Entraînez vos équipes à formuler un écart, analyser ses causes et construire une action corrective vérifiable à partir de situations professionnelles.',
      'Qualification des écarts et corrections|Analyse des causes et actions correctives|Vérification de l’efficacité des actions',
      'Programme de résolution d’écarts|Exercice d’analyse des causes|Simulation de revue d’action corrective',
      'Responsables qualité, auditeurs, pilotes de processus et équipes techniques',
    ],
  ],
  'lean-management': [
    [
      'management-strategique',
      'Management stratégique',
      'Reliez les orientations de la direction aux priorités opérationnelles pour construire une feuille de route comprise par les équipes.',
      'Diagnostic stratégique et enjeux|Déploiement des objectifs|Revue des priorités et des résultats',
      'Diagnostic des priorités|Feuille de route stratégique|Trame de revue de direction',
      'Dirigeants de TPE et PME, directions et responsables d’activités',
    ],
    [
      'excellence-organisationnelle',
      'Excellence organisationnelle',
      'Améliorez la cohérence entre responsabilités, modes de coordination et pratiques de pilotage pour soutenir une organisation plus fiable.',
      'Interfaces entre équipes|Rôles et modes de coordination|Culture d’amélioration continue',
      'État des lieux organisationnel|Matrice des responsabilités|Plan d’amélioration de l’organisation',
      'Directions, managers et responsables de processus',
    ],
    [
      'optimisation-processus',
      'Optimisation des processus',
      'Analysez les flux, les attentes et les reprises de travail afin d’identifier les gaspillages et de simplifier les opérations utiles au client.',
      'Cartographie des flux et étapes|Identification des gaspillages|Simplification et standardisation des pratiques',
      'Cartographie des flux|Analyse des irritants|Plan d’optimisation priorisé',
      'Responsables production, logistique, qualité et services',
    ],
    [
      'performance-operationnelle',
      'Performance opérationnelle',
      'Construisez un pilotage de proximité qui relie productivité, qualité et conditions de réalisation, sans promettre de gains chiffrés automatiques.',
      'Indicateurs opérationnels fiables|Résolution des problèmes de terrain|Suivi de la productivité et des actions',
      'Tableau de bord opérationnel|Trame de résolution de problèmes|Rituels de revue proposés',
      'Directions industrielles, responsables exploitation et encadrement de proximité',
    ],
  ],
  'expertise-laboratoires': [
    [
      'iso-17025',
      'Accompagnement ISO/IEC 17025',
      'Reliez les exigences de compétence des laboratoires aux pratiques de votre équipe, à vos méthodes et à la fiabilité des résultats d’essais ou d’étalonnage.',
      'Organisation documentaire et compétences|Maîtrise des activités techniques|Validité et traçabilité des résultats',
      'Diagnostic ISO/IEC 17025|Plan de déploiement technique|Dossier de préparation à l’évaluation',
      'Laboratoires d’essais et d’étalonnage, responsables qualité et techniques',
    ],
    [
      'accreditation-semac',
      'Préparation à l’accréditation SEMAC',
      'Préparez une demande d’accréditation à partir d’un périmètre maîtrisé, de documents cohérents et de preuves de fonctionnement du laboratoire.',
      'Définition de la portée demandée|Constitution du dossier de demande|Préparation des équipes à l’évaluation',
      'Analyse de la portée proposée|Revue du dossier de demande|Plan de préparation à l’évaluation',
      'Directions de laboratoire et responsables de démarche d’accréditation',
    ],
    [
      'metrologie',
      'Métrologie et traçabilité des mesures',
      'Organisez la maîtrise des mesures en reliant les besoins techniques, les références utilisées et les résultats d’étalonnage disponibles.',
      'Besoins métrologiques et critères d’acceptation|Traçabilité des références et des mesures|Exploitation des résultats d’étalonnage',
      'Analyse des besoins de mesure|Plan de traçabilité métrologique|Grille de revue des étalonnages',
      'Responsables métrologie, responsables techniques et techniciens',
    ],
    [
      'gestion-equipements',
      'Gestion des équipements de laboratoire',
      'Construisez un suivi des équipements qui rende visibles leur aptitude à l’usage, leur maintenance et les vérifications nécessaires.',
      'Inventaire et criticité des équipements|Étalonnages et vérifications intermédiaires|Maintenance et gestion des anomalies',
      'Registre des équipements|Plan de suivi métrologique|Fiche de vie proposée',
      'Gestionnaires de parc, responsables techniques et équipes de laboratoire',
    ],
    [
      'validation-methodes',
      'Validation et vérification des méthodes',
      'Définissez les caractéristiques de performance à examiner et les données à rassembler pour justifier l’aptitude d’une méthode à son usage.',
      'Usage prévu et critères de performance|Plan de validation ou de vérification|Exploitation et conservation des résultats',
      'Protocole proposé|Plan d’exploitation des données|Trame de dossier de méthode',
      'Responsables méthodes, responsables techniques et analystes',
    ],
    [
      'incertitudes-mesure',
      'Estimation des incertitudes de mesure',
      'Identifiez les contributions pertinentes et organisez les données nécessaires à une estimation documentée de l’incertitude pour vos mesures.',
      'Définition de la mesure et du modèle|Identification des contributions|Exploitation et présentation de l’incertitude',
      'Inventaire des contributions|Trame de budget d’incertitude|Note de justification des hypothèses',
      'Métrologues, responsables techniques et personnel chargé des résultats',
    ],
    [
      'audit-interne',
      'Audit interne des laboratoires',
      'Examinez conjointement le système de management et la réalisation technique des essais ou étalonnages à partir de preuves représentatives.',
      'Programme d’audit du laboratoire|Observation des activités techniques|Analyse des constats et des risques',
      'Plan d’audit laboratoire|Rapport de constats techniques|Priorités d’actions correctives',
      'Directions de laboratoire, responsables qualité et auditeurs internes',
    ],
    [
      'comparaisons-interlaboratoires',
      'Comparaisons interlaboratoires et essais d’aptitude',
      'Structurez la participation aux comparaisons et l’exploitation des résultats pour alimenter l’évaluation de la validité des activités techniques.',
      'Besoins de surveillance des résultats|Choix et planification des participations|Analyse des résultats et actions de suivi',
      'Plan de participation proposé|Grille d’analyse des résultats|Plan de suivi des écarts',
      'Responsables techniques, qualité et équipes d’essais ou d’étalonnage',
    ],
  ],
  'environnement-qhse': [
    [
      'gestion-dechets-rejets',
      'Gestion des déchets et des rejets',
      'Cartographiez les flux de déchets et de rejets, leurs responsables et les éléments de suivi pour définir des actions de maîtrise adaptées aux activités.',
      'Inventaire des déchets et rejets|Organisation des filières et responsabilités|Suivi documentaire et surveillance',
      'Cartographie des flux|Plan de maîtrise proposé|Tableau de suivi des données',
      'Exploitants, responsables environnement, HSE et services techniques',
    ],
    [
      'impacts-environnementaux',
      'Surveillance des impacts environnementaux',
      'Reliez les activités de votre site aux impacts à examiner et préparez une surveillance cohérente avec vos procédés et les milieux concernés.',
      'Analyse des aspects et impacts|Objectifs de surveillance|Coordination des prélèvements et analyses',
      'Analyse environnementale proposée|Programme de surveillance|Trame de revue des résultats',
      'Responsables environnement, exploitants et laboratoires environnementaux',
    ],
    [
      'risques-operationnels',
      'Management des risques opérationnels',
      'Examinez les situations susceptibles de perturber la sécurité, la qualité et la continuité des opérations pour construire un dispositif de maîtrise proportionné.',
      'Scénarios de défaillance et accidents|Prévention et barrières opérationnelles|Préparation aux situations d’urgence',
      'Cartographie des risques opérationnels|Plan de prévention proposé|Trame de retour d’expérience',
      'Directions techniques, responsables HSE, exploitation et maintenance',
    ],
    [
      'continuite-activite',
      'Continuité d’activité',
      'Préparez les activités prioritaires à faire face à une perturbation en définissant les ressources critiques, les responsabilités et les conditions de reprise.',
      'Analyse des activités et dépendances|Organisation de la continuité|Exercices et amélioration des plans',
      'Analyse d’impact sur l’activité|Plan de continuité proposé|Scénario d’exercice',
      'Directions, responsables risques et responsables d’activités critiques',
    ],
  ],
};

const commonSteps = [
  {
    title: 'Comprendre la situation',
    text: 'Définir les activités, les responsables, les données disponibles et les objectifs de la mission.',
  },
  {
    title: 'Définir les priorités',
    text: 'Examiner les pratiques et convenir d’un périmètre, d’une méthode et de livrables adaptés.',
  },
  {
    title: 'Travailler avec les équipes',
    text: 'Construire les supports, tester les actions et organiser la coordination des intervenants.',
  },
  {
    title: 'Consolider les pratiques',
    text: 'Restituer les résultats observés et définir le suivi des actions avec les responsables concernés.',
  },
];

export const newActivities: Service[] = [
  {
    slug: 'expertise-laboratoires',
    number: '06',
    title: 'Expertise des laboratoires',
    shortTitle: 'Expertise laboratoires',
    icon: 'inspection',
    image: '/images/photos/service-laboratoires-v2.webp',
    description:
      'Accompagnez la compétence technique, la maîtrise des mesures et la préparation à l’accréditation de votre laboratoire.',
    intro:
      'Pour les laboratoires d’essais et d’étalonnage, nous relions le système de management aux pratiques techniques : documentation, compétences, équipements, méthodes et validité des résultats.',
    offerings: [],
    note: laboratoryNotice,
    content: {
      objectives: [
        'Maîtrise documentaire et enregistrements',
        'Compétences et habilitations internes du personnel',
        'Gestion des équipements, étalonnages et traçabilité métrologique',
        'Validation et vérification des méthodes',
        'Estimation des incertitudes de mesure',
        'Validité des résultats, essais d’aptitude et comparaisons interlaboratoires',
        'Gestion des risques, opportunités et non-conformités',
        'Audits internes du management et des activités techniques',
        'Préparation à l’accréditation SEMAC',
      ],
      audience:
        'Laboratoires d’essais, d’étalonnage et laboratoires environnementaux, responsables qualité, responsables techniques et équipes de mesure.',
      deliverables: [
        'Diagnostic du système et des pratiques techniques',
        'Plan d’accompagnement et de coordination',
        'Supports techniques et documentaires convenus',
        'Rapport d’audit interne et suivi des écarts',
        'Revue du dossier de préparation à l’évaluation externe',
      ],
      benefits:
        'Une meilleure cohérence entre les compétences, les méthodes et les enregistrements facilite la justification des résultats et le pilotage des améliorations. Le périmètre de chaque mission est fixé avec le laboratoire.',
      steps: laboratoryMethod,
      faq: [
        {
          question: 'L’accompagnement vaut-il accréditation du laboratoire ?',
          answer: laboratoryNotice,
        },
        {
          question: 'Peut-on travailler sur un périmètre technique précis ?',
          answer:
            'Oui. Le diagnostic peut porter sur une méthode, une famille d’équipements ou une activité donnée. La portée et les compétences nécessaires sont examinées avant toute proposition.',
        },
      ],
      links: [
        {
          label: 'Formation ISO/IEC 17025',
          href: '/services/formation-professionnelle/iso-17025',
        },
        {
          label: 'Laboratoires environnementaux',
          href: '/secteurs/laboratoires-environnementaux',
        },
        {
          label: 'Formation métrologie',
          href: '/services/formation-professionnelle/metrologie',
        },
      ],
    },
  },
  {
    slug: 'lean-management',
    number: '07',
    title: 'Lean Management et excellence organisationnelle',
    shortTitle: 'Lean Management',
    icon: 'compass',
    image: '/images/photos/service-lean-v2.webp',
    description:
      'Reliez les orientations stratégiques aux flux de travail pour améliorer l’organisation, réduire les gaspillages et piloter la performance.',
    intro:
      'Le Lean Management commence par l’observation du travail et des attentes clients. L’accompagnement examine les flux, les interfaces et les reprises pour définir des améliorations concrètes avec les équipes.',
    offerings: [],
    content: {
      objectives: [
        'Management stratégique',
        'Optimisation des processus',
        'Amélioration de la productivité',
        'Réduction des gaspillages',
        'Performance organisationnelle',
        'Amélioration continue et excellence opérationnelle',
      ],
      audience:
        'TPE, PME, entreprises industrielles et de services, directions et responsables de processus.',
      deliverables: [
        'Diagnostic des flux et de l’organisation',
        'Plan d’amélioration priorisé',
        'Indicateurs et rituels de pilotage proposés',
      ],
      benefits:
        'Rendre les flux et les responsabilités plus lisibles aide à traiter les irritants quotidiens et à suivre les actions. Les gains éventuels sont évalués à partir des données réelles ; aucun pourcentage de productivité n’est garanti.',
      steps: commonSteps,
      faq: [
        {
          question: 'Faut-il un système ISO pour engager une démarche Lean ?',
          answer:
            'La démarche peut partir d’un processus ou d’un problème opérationnel. Elle peut aussi compléter un système de management existant, selon les objectifs de l’entreprise.',
        },
        {
          question: 'Comment choisir les premiers chantiers ?',
          answer:
            'L’observation du flux, les retours des équipes et les indicateurs disponibles permettent de prioriser les sujets selon leur effet sur le service, la qualité et les conditions de réalisation.',
        },
      ],
      links: [
        {
          label: 'Cartographie des processus',
          href: '/services/conseil-accompagnement-iso/cartographie-processus',
        },
        {
          label: 'Formation à l’amélioration continue',
          href: '/services/formation-professionnelle/amelioration-continue',
        },
      ],
    },
  },
  {
    slug: 'environnement-qhse',
    number: '08',
    title: 'Environnement et QHSE',
    shortTitle: 'Environnement & QHSE',
    icon: 'scale',
    image: '/images/photos/centrale-solaire-ouarzazate.webp',
    description:
      'Articulez management environnemental, santé-sécurité et maîtrise des risques opérationnels dans les activités quotidiennes de vos sites.',
    intro:
      'La démarche relie les impacts environnementaux aux situations de travail et aux risques de perturbation des opérations. Elle s’appuie sur les données de terrain et la coordination des responsables environnement, HSE et exploitation.',
    offerings: [],
    content: {
      objectives: [
        'Surveillance et maîtrise des impacts environnementaux',
        'Gestion des déchets, des rejets et de la conformité environnementale',
        'Évaluation des risques professionnels et prévention des accidents',
        'Santé et sécurité au travail et gestion des urgences',
        'Risques opérationnels et sécurité industrielle',
        'Continuité d’activité et amélioration de la performance',
      ],
      audience:
        'Entreprises industrielles, exploitants, responsables environnement et HSE, laboratoires environnementaux et organismes techniques.',
      deliverables: [
        'Analyse des enjeux et risques du périmètre',
        'Programme de maîtrise et de surveillance',
        'Plan d’action QHSE et modalités de suivi',
      ],
      benefits:
        'Le rapprochement des sujets environnementaux, humains et opérationnels facilite la coordination des actions. Les textes et les exigences applicables sont examinés selon les activités réelles, sans présumer une conformité globale.',
      steps: commonSteps,
      faq: [
        {
          question:
            'Comment les laboratoires environnementaux interviennent-ils ?',
          answer:
            'Les besoins de prélèvement et d’analyse sont définis selon les objectifs de surveillance. Le choix des méthodes, les conditions de prélèvement et les compétences du laboratoire sont à examiner ; le cabinet ne se présente pas comme un laboratoire accrédité.',
        },
        {
          question: 'Peut-on relier le QHSE à la continuité d’activité ?',
          answer:
            'Oui. Les scénarios de perturbation et les ressources critiques peuvent être étudiés avec les risques de sécurité et d’environnement pour organiser les priorités de prévention et de reprise.',
        },
      ],
      links: [
        {
          label: 'Accompagnement ISO 14001',
          href: '/services/conseil-accompagnement-iso/iso-14001',
        },
        {
          label: 'Accompagnement ISO 45001',
          href: '/services/conseil-accompagnement-iso/iso-45001',
        },
        {
          label: 'Expertise des laboratoires',
          href: '/services/expertise-laboratoires',
        },
        {
          label: 'Continuité ISO 22301',
          href: '/services/conseil-accompagnement-iso/iso-22301',
        },
      ],
    },
  },
  {
    slug: 'marquage-ce',
    number: '09',
    title: 'Accompagnement au marquage CE',
    shortTitle: 'Marquage CE',
    icon: 'shield',
    image: '/images/photos/service-marquage-ce.webp',
    description:
      'Préparez la démarche de conformité d’un produit destiné au marché européen à partir de son usage, des exigences applicables et des preuves techniques.',
    intro:
      'Le cadrage identifie le produit, sa destination et les textes à examiner. L’accompagnement documentaire et technique aide à organiser les éléments d’évaluation et le dossier technique, selon le rôle réel de l’entreprise.',
    offerings: [],
    note: 'NYXPERTISE HSE intervient en accompagnement. Le cabinet ne se présente ni comme organisme notifié ni comme autorité habilitée à apposer le marquage CE. Les responsabilités du fabricant et la procédure applicable au produit doivent être identifiées.',
    content: {
      objectives: [
        'Identification des exigences applicables au produit',
        'Cadrage de la procédure d’évaluation de conformité',
        'Accompagnement documentaire et technique',
        'Préparation et revue du dossier technique',
      ],
      audience:
        'Fabricants, exportateurs et entreprises préparant la mise à disposition d’un produit sur le marché européen.',
      deliverables: [
        'Note de périmètre produit et usage',
        'Matrice des exigences à examiner',
        'Plan de constitution du dossier technique',
      ],
      benefits:
        'Un dossier structuré permet d’identifier les preuves manquantes et de préparer les échanges avec les intervenants compétents. L’accompagnement n’équivaut ni à une autorisation de mise sur le marché ni à une certification de produit.',
      steps: commonSteps,
      faq: [
        {
          question: 'Le marquage CE s’applique-t-il à tous les produits ?',
          answer:
            'Non. L’applicabilité et la procédure d’évaluation doivent être examinées selon la catégorie et l’usage du produit, à partir des textes officiels en vigueur.',
        },
        {
          question: 'Qui reste responsable de la conformité du produit ?',
          answer:
            'Les responsabilités du fabricant et des autres opérateurs sont déterminées par le cadre applicable. L’intervention d’un consultant ne transfère pas automatiquement ces responsabilités au cabinet.',
        },
      ],
      links: [
        {
          label: 'Certification de produits : une démarche distincte',
          href: '/services/certification-produits',
        },
        {
          label: 'Gestion des équipements et preuves techniques',
          href: '/services/expertise-laboratoires/gestion-equipements',
        },
      ],
    },
  },
  {
    slug: 'certification-produits',
    number: '10',
    title: 'Accompagnement à la certification de produits',
    shortTitle: 'Certification de produits',
    icon: 'shield',
    image: '/images/photos/service-certification-produits.webp',
    description:
      'Préparez les éléments techniques et documentaires nécessaires à une démarche de certification de produits auprès d’un organisme compétent.',
    intro:
      'La certification d’un produit se définit selon un référentiel, un schéma et un périmètre précis. La mission aide à analyser les critères applicables, à organiser les preuves de conformité et à préparer le dossier soumis à l’organisme concerné.',
    offerings: [],
    note: 'NYXPERTISE HSE accompagne la démarche et ne délivre pas directement de certificat de produit. Le choix de l’organisme, son périmètre et les conditions de certification sont à vérifier pour chaque demande. Aucune disponibilité auprès de LL-C Certification n’est présumée.',
    content: {
      objectives: [
        'Identification du référentiel et du schéma de certification',
        'Analyse des écarts documentaires et techniques',
        'Préparation des preuves et du dossier produit',
        'Accompagnement dans les échanges et le suivi des écarts',
      ],
      audience:
        'Fabricants, responsables qualité produit, responsables techniques et entreprises soumises à des exigences de donneurs d’ordre.',
      deliverables: [
        'Analyse du besoin de certification produit',
        'Matrice de preuves attendues',
        'Dossier de préparation et plan de traitement des écarts',
      ],
      benefits:
        'La préparation clarifie les critères à démontrer et les responsabilités internes. La décision relève de l’organisme de certification ; aucune obtention ni délai n’est garanti.',
      steps: commonSteps,
      faq: [
        {
          question:
            'Certification de produits et marquage CE sont-ils équivalents ?',
          answer:
            'Ces démarches ont des cadres et des finalités distincts. Leur articulation dépend du produit, du marché visé et du schéma retenu ; elles doivent être examinées séparément.',
        },
        {
          question: 'Le cabinet délivre-t-il le certificat ?',
          answer:
            'Non. Le cabinet aide à préparer la démarche. L’évaluation et la décision de certification relèvent de l’organisme compétent pour le référentiel et le périmètre concernés.',
        },
      ],
      links: [
        {
          label: 'Comprendre l’accompagnement au marquage CE',
          href: '/services/marquage-ce',
        },
        {
          label: 'Maîtriser les méthodes et les preuves d’essai',
          href: '/services/expertise-laboratoires/validation-methodes',
        },
      ],
    },
  },
];

export const draftActivities = [
  {
    path: '/services/audit-certification/audit-smeta',
    publicationStatus: 'draft',
    title: 'Préparation à un audit social et éthique SMETA',
    description:
      'Contenu préparatoire non publié : qualifier la nature de la prestation avant de présenter une offre SMETA.',
    sections: [
      {
        title: 'Responsabilité sociale et conditions de travail',
        text: 'Examiner le périmètre social, les pratiques de travail et les documents utiles à la préparation des équipes.',
      },
      {
        title: 'Santé, sécurité et environnement',
        text: 'Organiser les informations relatives aux conditions de sécurité et aux pratiques environnementales selon le périmètre étudié.',
      },
      {
        title: 'Éthique des affaires',
        text: 'Clarifier les responsabilités et les pratiques de prévention des risques éthiques.',
      },
      {
        title: 'Préparation aux audits',
        text: 'Préparer les interlocuteurs, les preuves et le traitement des écarts. La prestation exacte et les compétences à mobiliser doivent être confirmées.',
      },
    ],
    notice:
      'SMETA est une méthodologie d’audit social et éthique, pas une certification ISO. Aucun statut d’auditeur agréé ni de prestataire autorisé n’est revendiqué pour NYXPERTISE HSE sans justificatif.',
    objectives: [
      'Définir le périmètre social et éthique',
      'Préparer les données relatives aux conditions de travail',
      'Organiser les preuves et les échanges avec les équipes',
    ],
    deliverables: [
      'Diagnostic préparatoire à confirmer',
      'Liste des documents à rassembler',
      'Plan de préparation proposé',
    ],
    faq: [
      {
        question: 'Cette offre est-elle disponible ?',
        answer:
          'La prestation reste en brouillon jusqu’à confirmation de sa nature exacte et du périmètre proposé par NYXPERTISE HSE.',
      },
    ],
  },
] as const;
