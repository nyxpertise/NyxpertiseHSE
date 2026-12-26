export type EditorialSection = {
  title: string;
  paragraphs: string[];
  items?: string[];
};
export type EditorialPage = {
  path: `/${string}`;
  title: string;
  description: string;
  category: string;
  parent: { label: string; href: `/${string}` };
  sections: EditorialSection[];
  links: { label: string; href: `/${string}` }[];
  noIndex?: boolean;
  faq?: { question: string; answer: string }[];
  inquiryService?: string;
};
export const editorialPages: EditorialPage[] = [
  {
    path: '/solutions/worldlexnet',
    title: 'WORLDLEXNET : plateforme de veille et de conformité',
    category: 'Solutions',
    description:
      'Découvrez WORLDLEXNET pour organiser la veille juridique, les obligations et l’évaluation de conformité, avec un accompagnement local à définir au Maroc.',
    parent: { label: 'Nos partenaires', href: '/nos-partenaires' },
    inquiryService: 'WORLDLEXNET',
    sections: [
      {
        title: 'Relier la veille juridique à vos activités',
        paragraphs: [
          'WORLDLEXNET est la plateforme numérique WORLDLEX présentée pour soutenir la veille juridique et réglementaire. Elle vise à rapprocher les textes identifiés des activités, des obligations et des responsabilités de l’organisation.',
          'Le périmètre des sources, les domaines couverts et les modalités disponibles sont à examiner selon les pays, les sites et les besoins de votre entreprise.',
        ],
        items: [
          'Veille juridique et réglementaire',
          'Identification des textes applicables',
          'Gestion des obligations légales',
          'Suivi des évolutions réglementaires',
        ],
      },
      {
        title: 'Organiser l’évaluation et la maîtrise des risques',
        paragraphs: [
          'L’identification des textes doit être reliée à une évaluation des pratiques et aux éléments de preuve disponibles. Les responsables peuvent ainsi examiner les écarts, attribuer les suites à donner et suivre les actions.',
          'Les usages présentés couvrent le management de la conformité et la maîtrise des risques juridiques et réglementaires. Les fonctionnalités contractuelles et les conditions d’utilisation sont précisées dans l’offre.',
        ],
        items: [
          'Évaluation de la conformité',
          'Conformité environnementale',
          'Santé et sécurité au travail',
          'Sécurité industrielle',
          'Sécurité alimentaire',
          'Management de la conformité',
        ],
      },
      {
        title: 'Un relais local pour qualifier le déploiement',
        paragraphs: [
          'Dans le cadre du partenariat WORLDLEX présenté par le cabinet, NYXPERTISE HSE intervient comme relais local pour la présentation et l’étude du déploiement des solutions. Le premier échange permet de définir les activités, les utilisateurs concernés et les besoins de suivi.',
          'Les responsabilités, le périmètre d’accompagnement, les accès et les modalités de déploiement doivent être confirmés avant tout engagement.',
        ],
      },
      {
        title: 'WORLDLEXNET et LEGANYX : des solutions distinctes',
        paragraphs: [
          'Vous pouvez également découvrir LEGANYX et demander une démonstration. Le choix d’une solution dépend des obligations à suivre, de vos utilisateurs et des fonctions disponibles. Les modalités techniques et commerciales sont précisées lors de cet échange.',
        ],
      },
    ],
    faq: [
      {
        question: 'Quels domaines peut-on examiner avec WORLDLEXNET ?',
        answer:
          'La présentation couvre notamment environnement, santé-sécurité au travail, sécurité industrielle, sécurité alimentaire et management de la conformité. La couverture réelle des textes et les fonctions disponibles sont à vérifier selon les activités et les pays concernés.',
      },
      {
        question: 'L’outil remplace-t-il l’évaluation des pratiques ?',
        answer:
          'Non. Une information réglementaire doit être reliée aux activités, aux preuves et aux responsables de l’organisation. L’évaluation et le traitement des écarts restent des démarches à organiser.',
      },
      {
        question: 'WORLDLEXNET est-il intégré à LEGANYX ?',
        answer:
          'Aucune relation technique n’est annoncée. Les deux solutions sont présentées séparément, avec leurs propres périmètres à confirmer.',
      },
    ],
    links: [
      { label: 'Toutes les solutions', href: '/solutions' },
      { label: 'Le partenaire WORLDLEX', href: '/solutions/worldlex' },
      {
        label: 'Solutions de veille réglementaire',
        href: '/solutions/veille-reglementaire',
      },
      {
        label: 'Nos prestations de veille et conformité',
        href: '/services/veille-reglementaire-conformite',
      },
    ],
  },
  {
    path: '/notre-equipe',
    title: 'Notre équipe : une expertise proche de vos opérations',
    category: 'Le cabinet',
    description:
      'Échangez avec NYXPERTISE HSE pour mobiliser les compétences adaptées à vos projets de qualité, de prévention et de conformité au Maroc.',
    parent: { label: 'Le cabinet', href: '/a-propos' },
    // The content is in features/team/components/team-page.tsx.
    sections: [],
    links: [],
  },
  {
    path: '/nos-partenaires',
    title: 'Nos partenaires et leurs rôles',
    category: 'Le cabinet',
    description:
      'Comprendre les rôles de LL-C Certification et WORLDLEX aux côtés de NYXPERTISE HSE, et la place de la solution digitale LEGANYX.',
    parent: { label: 'Le cabinet', href: '/a-propos' },
    // The content is in features/partners/components/partners-page.tsx.
    sections: [],
    links: [],
  },
  {
    path: '/certifications/ll-c-certification',
    title: 'LL-C Certification au Maroc : une certification indépendante',
    category: 'Certification',
    description:
      'Distinguez le conseil assuré par NYXPERTISE HSE des prestations et décisions de certification relevant de LL-C Certification et de son périmètre.',
    parent: { label: 'Certifications', href: '/certifications' },
    sections: [
      {
        title: 'Deux responsabilités distinctes',
        paragraphs: [
          'NYXPERTISE HSE accompagne les organisations dans leur préparation. LL-C Certification intervient comme organisme distinct pour les prestations de certification de son périmètre.',
          'La revue de la demande doit confirmer le référentiel, les activités, les sites et les conditions d’évaluation avant l’établissement d’une proposition.',
        ],
      },
      {
        title: 'Une décision qui suit l’évaluation',
        paragraphs: [
          'Les constats d’audit, le traitement des éventuels écarts et la revue du dossier précèdent la décision. L’organisme de certification garde la responsabilité de cette décision ; le cabinet de conseil ne peut pas la garantir.',
        ],
      },
      {
        title: 'Définir votre demande',
        paragraphs: [
          'Préparez une description des activités, des sites, des effectifs concernés et du référentiel visé. Les documents de certification, les usages de marques et les conditions du cycle sont à confirmer auprès de l’organisme.',
        ],
      },
    ],
    links: [
      {
        label: 'Comprendre le processus de certification',
        href: '/certifications/processus-certification',
      },
      {
        label: 'Préparer votre organisation',
        href: '/services/conseil-accompagnement-iso/preparation-certification',
      },
      { label: 'Demander des informations', href: '/contact' },
    ],
  },
  {
    path: '/certifications/processus-certification',
    title: 'Les étapes d’un projet de certification ISO',
    category: 'Certification',
    description:
      'Du choix du périmètre à l’évaluation indépendante : situez le diagnostic, la préparation, les audits et la décision de certification ISO au Maroc.',
    parent: { label: 'Certifications', href: '/certifications' },
    sections: [
      {
        title: 'Choisir le référentiel et le périmètre',
        paragraphs: [
          'Le projet part des objectifs de l’entreprise et des attentes de ses clients. Les activités et les sites concernés doivent être définis avant de planifier la démarche.',
        ],
      },
      {
        title: 'Déployer le système et vérifier les pratiques',
        paragraphs: [
          'Le diagnostic identifie les écarts. L’entreprise construit son plan, attribue les responsabilités et déploie les pratiques. Les audits internes et les revues permettent d’examiner la mise en œuvre et les résultats.',
        ],
      },
      {
        title: 'Faire évaluer le système',
        paragraphs: [
          'Une demande est examinée par l’organisme de certification. Les étapes d’audit et les suites données aux constats sont convenues selon le référentiel et le périmètre. LL-C Certification reste responsable de ses prestations et de la décision.',
        ],
      },
      {
        title: 'Faire vivre le système',
        paragraphs: [
          'Après une décision favorable, le suivi du système, les audits prévus et le traitement des changements entretiennent la démarche. Le calendrier précis et les conditions de maintien sont définis par l’organisme ; aucun délai standard n’est promis.',
        ],
      },
    ],
    links: [
      {
        label: 'Diagnostic initial',
        href: '/services/conseil-accompagnement-iso/diagnostic-initial',
      },
      {
        label: 'Audit interne',
        href: '/services/audit-certification/audit-interne',
      },
      {
        label: 'Audit à blanc',
        href: '/services/audit-certification/audit-blanc',
      },
      {
        label: 'LL-C Certification',
        href: '/certifications/ll-c-certification',
      },
    ],
  },
  {
    path: '/solutions/worldlex',
    title: 'WORLDLEX : un partenaire pour organiser votre veille',
    category: 'Solutions',
    description:
      'Découvrez le rôle de WORLDLEX dans l’offre de veille de NYXPERTISE HSE : identification des obligations, suivi des textes et organisation de la conformité.',
    parent: { label: 'Nos partenaires', href: '/nos-partenaires' },
    sections: [
      {
        title: 'Une veille reliée au périmètre de l’entreprise',
        paragraphs: [
          'NYXPERTISE HSE développe une offre de veille réglementaire en représentation de WORLDLEX. Le point de départ est une description des activités, des sites et des installations pour situer les textes à examiner.',
          'Cette présentation du partenaire se distingue des missions opérationnelles de construction du registre et d’évaluation de conformité.',
        ],
      },
      {
        title: 'Transformer une évolution en information utile',
        paragraphs: [
          'Les responsables HSE, conformité et exploitation ont besoin de relier les évolutions identifiées à leurs activités. Un circuit de qualification et de diffusion facilite l’examen des changements et l’attribution des suites à donner.',
        ],
      },
      {
        title: 'Organiser le suivi',
        paragraphs: [
          'Le périmètre documentaire, les modalités d’accès et la fréquence du suivi sont définis dans la proposition. LEGANYX peut être présenté séparément pour étudier l’organisation digitale des exigences et des actions ; les fonctionnalités disponibles sont à confirmer en démonstration.',
        ],
      },
    ],
    links: [
      {
        label: 'Demander des informations sur WORLDLEX',
        href: '/contact#service=WORLDLEX',
      },
      {
        label: 'Notre offre de veille',
        href: '/services/veille-reglementaire-conformite',
      },
      {
        label: 'Solutions de veille réglementaire',
        href: '/solutions/veille-reglementaire',
      },
      { label: 'Découvrir LEGANYX', href: '/solutions/leganyx' },
    ],
  },
  {
    path: '/ressources/guides',
    title: 'Guides pratiques : préparer votre démarche ISO et HSE',
    category: 'Ressources',
    description:
      'Consultez nos repères rédigés pour préparer une certification, conduire un audit interne et organiser une veille réglementaire utile à votre entreprise.',
    parent: { label: 'Ressources', href: '/ressources' },
    sections: [
      {
        title: 'Préparer une certification',
        paragraphs: [
          'Commencez par définir le besoin : une attente client, un projet de structuration ou un objectif interne. Identifiez le référentiel, les sites et les processus concernés. Le diagnostic permet ensuite de construire une feuille de route.',
          'Rassemblez une présentation des activités, vos documents existants et les objectifs du projet. Le guide sur la certification détaille ces premières étapes.',
        ],
      },
      {
        title: 'Organiser un audit utile',
        paragraphs: [
          'Définissez un objectif et des critères explicites. Choisissez les interlocuteurs, préparez les questions puis recherchez des éléments factuels par les entretiens, les documents et l’observation.',
          'Un constat doit être compréhensible et relié à un critère. ISO 19011:2026 fournit des lignes directrices pour les audits de systèmes de management ; elle ne constitue pas un référentiel de certification. La restitution et le suivi des actions donnent une suite concrète à l’audit.',
        ],
      },
      {
        title: 'Structurer la veille et la prévention HSE',
        paragraphs: [
          'Décrivez les activités, les installations et les risques à examiner. Répartissez les responsabilités de veille et organisez un registre exploitable, puis distinguez l’identification des textes de l’évaluation des pratiques.',
          'Ces repères généraux ne remplacent ni la consultation des textes officiels ni une analyse de votre situation.',
        ],
      },
    ],
    links: [
      {
        label: 'Certification ISO : par où commencer ?',
        href: '/actualites/preparer-demarche-certification-iso',
      },
      {
        label: 'L’audit interne comme outil de progrès',
        href: '/actualites/audit-interne-outil-progres',
      },
      {
        label: 'Organiser sa veille réglementaire',
        href: '/actualites/organiser-veille-reglementaire-hse',
      },
      { label: 'Questions fréquentes', href: '/ressources/faq' },
    ],
  },
  {
    path: '/ressources/documents',
    title: 'Documentation : précisez les informations utiles à votre projet',
    category: 'Ressources',
    description:
      'Demandez une documentation adaptée à vos besoins de conseil ISO, d’audit, de formation ou de veille réglementaire auprès de NYXPERTISE HSE.',
    parent: { label: 'Ressources', href: '/ressources' },
    sections: [
      {
        title: 'Une documentation adaptée à votre demande',
        paragraphs: [
          'Aucune brochure ni catalogue téléchargeable n’est actuellement publié sur cette page. Vous pouvez demander les informations disponibles pour votre projet via le formulaire de contact.',
          'Précisez le domaine, le référentiel éventuel, le public concerné et les informations recherchées : programme de formation, présentation d’une mission ou modalités de veille.',
        ],
      },
      {
        title: 'Des repères consultables en ligne',
        paragraphs: [
          'Les fiches de services décrivent les objectifs, le déroulement proposé et les livrables à cadrer. Les guides et les questions fréquentes vous aident à préparer votre premier échange.',
        ],
      },
    ],
    links: [
      {
        label: 'Demander une documentation',
        href: '/contact#service=Documentation',
      },
      { label: 'Lire les guides', href: '/ressources/guides' },
      {
        label: 'Explorer les formations',
        href: '/services/formation-professionnelle',
      },
    ],
  },
  {
    path: '/politique-cookies',
    title: 'Politique des cookies et services tiers',
    category: 'Informations légales',
    noIndex: true,
    description:
      'Découvrez les choix techniques de cette version : mesure de fréquentation sans cookie et informations sur les services utilisés pour les formulaires.',
    parent: { label: 'Confidentialité', href: '/politique-confidentialite' },
    sections: [
      {
        title: 'Le fonctionnement de cette version',
        paragraphs: [
          'Le code du site public n’intègre aucun traceur publicitaire ni dépôt volontaire de cookies de suivi. Les polices et les images sont servies par le site. Aucun formulaire ne sauvegarde vos informations dans le stockage local du navigateur.',
        ],
      },
      {
        title: 'La mesure de fréquentation',
        paragraphs: [
          'Le site charge un script externe, Ahrefs Web Analytics, pour connaître les pages consultées, la provenance des visites, la localisation approximative, le type d’appareil et les interactions comme les clics sur les liens ou l’envoi d’un formulaire.',
          'Selon Ahrefs, cet outil ne dépose pas de cookie, ne conserve pas l’adresse IP et ne suit pas un visiteur d’un jour à l’autre.',
        ],
      },
      {
        title: 'Les formulaires',
        paragraphs: [
          'Les demandes sont transmises au serveur du site. Lorsque l’envoi est configuré, le serveur utilise un prestataire de messagerie (serveur SMTP) pour acheminer le message. Cet envoi ne charge aucun script publicitaire dans votre navigateur.',
          'Une limitation temporaire des demandes est appliquée en mémoire sur le serveur. Elle ne repose pas sur un cookie de suivi.',
        ],
      },
      {
        title: 'Évolution des services',
        paragraphs: [
          'L’ajout d’un outil déposant des cookies faisant appel à des données personnelles doit être précédé d’une analyse et d’un mécanisme de consentement adapté. Les options d’acceptation, de refus, de personnalisation et de modification du choix devront alors être proposées avant activation des traceurs concernés.',
          'Les services éventuellement ajoutés par l’hébergeur et les formalités applicables doivent être vérifiés avant publication.',
        ],
      },
    ],
    links: [
      {
        label: 'Politique de confidentialité',
        href: '/politique-confidentialite',
      },
      { label: 'Poser une question', href: '/contact' },
    ],
  },
];

export const getEditorialPage = (path: string) =>
  editorialPages.find((page) => page.path === path);
