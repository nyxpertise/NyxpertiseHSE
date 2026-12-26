/** Dates confirmed by the site owner; update `modified` when a text changes. */
export const articles = [
  {
    slug: 'preparer-demarche-certification-iso',
    category: 'Systèmes de management',
    title: 'Certification ISO : par où commencer ?',
    description:
      'Les étapes pour cadrer votre projet, mobiliser vos équipes et préparer votre organisation.',
    image: '/images/photos/article-certification-iso-v2.webp',
    readingTime: '4 min',
    published: '2026-12-21',
    modified: '2026-12-21',
    sections: [
      {
        title: 'Partir de votre organisation',
        text: 'Un projet de certification commence par une compréhension de vos activités, de vos enjeux et de vos objectifs. Le choix du référentiel et du périmètre doit correspondre à une utilité réelle pour votre entreprise.',
      },
      {
        title: 'Évaluer les pratiques existantes',
        text: 'Le diagnostic initial permet de rapprocher vos pratiques des exigences du référentiel choisi. Il sert à identifier les points d’appui, les écarts et les priorités, avant d’établir un plan de travail réaliste.',
      },
      {
        title: 'Faire participer les équipes',
        text: 'La démarche ne se limite pas à la rédaction de documents. Les responsables de processus et les collaborateurs doivent comprendre leur rôle et participer à la mise en œuvre concrète des pratiques définies.',
      },
      {
        title: 'Préparer une évaluation indépendante',
        text: 'L’audit interne et, si nécessaire, l’audit à blanc permettent de tester le fonctionnement du système. La certification est ensuite évaluée et décidée par un organisme de certification distinct du cabinet d’accompagnement.',
      },
    ],
  },
  {
    slug: 'audit-interne-outil-progres',
    category: 'Audit & performance',
    title: 'Faire de l’audit interne un outil de progrès',
    description:
      'Au-delà du constat, une démarche pour comprendre vos processus et orienter les actions.',
    image: '/images/photos/article-audit-interne-v2.webp',
    readingTime: '3 min',
    published: '2026-12-21',
    modified: '2026-12-21',
    sections: [
      {
        title: 'Donner un objectif à chaque audit',
        text: 'L’audit interne gagne en utilité lorsque son objectif, son périmètre et ses critères sont définis à l’avance. Il doit permettre de comprendre comment les processus fonctionnent et comment ils contribuent aux résultats attendus.',
      },
      {
        title: 'Observer les pratiques réelles',
        text: 'Les entretiens, l’observation du terrain et les éléments factuels permettent de dépasser une lecture uniquement documentaire. Les constats doivent être précis, compréhensibles et reliés aux critères de l’audit.',
      },
      {
        title: 'Transformer les constats en actions',
        text: 'La restitution permet de partager les points forts et les écarts. Le suivi des actions est essentiel : responsabilités, priorités et vérification de leur efficacité donnent une continuité à l’audit.',
      },
    ],
  },
  {
    slug: 'organiser-veille-reglementaire-hse',
    category: 'Veille & conformité',
    title: 'Mieux organiser votre veille réglementaire HSE',
    description:
      'Périmètre, registre et suivi : les repères pour structurer votre démarche de conformité.',
    image: '/images/photos/article-veille-reglementaire-v2.webp',
    readingTime: '4 min',
    published: '2026-12-21',
    modified: '2026-12-21',
    sections: [
      {
        title: 'Définir le périmètre de veille',
        text: 'Les activités, les sites, les installations et les équipements de l’entreprise orientent le périmètre de la veille. Une approche adaptée évite d’accumuler des textes sans lien avec vos besoins réels.',
      },
      {
        title: 'Structurer un registre exploitable',
        text: 'Le registre doit aider les responsables à retrouver les exigences identifiées, leur lien avec les activités de l’entreprise et les éléments nécessaires à leur évaluation. Il doit pouvoir évoluer avec votre organisation.',
      },
      {
        title: 'Relier la veille au plan d’action',
        text: 'Identifier un texte ne suffit pas à démontrer une conformité. L’évaluation, l’attribution des actions et le suivi de leur mise en œuvre complètent la démarche. Les exigences propres à chaque situation doivent être examinées par des personnes compétentes.',
      },
    ],
  },
] as const;
