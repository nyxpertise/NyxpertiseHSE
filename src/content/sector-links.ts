import { standards } from './standards';

/** Standards closest to each sector: they are listed first on its page. */
export const mainStandards: Record<string, string[]> = {
  'laboratoires-essais-etalonnage': ['iso-17025', 'iso-9001'],
  'laboratoires-environnementaux': ['iso-17025', 'iso-14001'],
  'organismes-techniques': ['iso-17020', 'iso-17025', 'iso-9001'],
  'institutions-publiques': ['iso-9001', 'iso-37301', 'iso-22301'],
  'industrie-metallurgie': ['iso-9001', 'iso-45001', 'iso-14001'],
  automobile: ['iso-9001', 'iso-45001'],
  agroalimentaire: ['iso-22000', 'iso-14001'],
  'agriculture-elevage': ['iso-22000', 'iso-14001'],
  'transport-logistique': ['iso-9001', 'iso-45001'],
  'activites-portuaires': ['iso-45001', 'iso-14001'],
  'btp-construction': ['iso-45001', 'iso-14001'],
  energie: ['iso-50001', 'iso-45001'],
  'chimie-pharmaceutique': ['iso-14001', 'iso-45001', 'iso-9001'],
  'dispositifs-medicaux': ['iso-13485', 'iso-9001'],
  'services-tertiaire': ['iso-9001', 'iso-27001'],
};
/** The "Non" cells of the client's "Secteurs et normes" table. */
const excludedSectors: Record<string, string[]> = {
  'iso-22000': [
    'industrie-metallurgie',
    'automobile',
    'activites-portuaires',
    'btp-construction',
    'energie',
    'chimie-pharmaceutique',
    'services-tertiaire',
  ],
  'iso-13485': [
    'industrie-metallurgie',
    'automobile',
    'agroalimentaire',
    'agriculture-elevage',
    'transport-logistique',
    'activites-portuaires',
    'btp-construction',
    'services-tertiaire',
  ],
};
/** Every other standard is offered to every sector. */
export const sectorStandards: Record<string, string[]> = Object.fromEntries(
  Object.entries(mainStandards).map(([sector, main]) => [
    sector,
    [...new Set([...main, ...standards.map(({ slug }) => slug)])].filter(
      (slug) => !excludedSectors[slug]?.includes(sector),
    ),
  ]),
);
export const sectorRisks: Record<string, string> = {
  'laboratoires-essais-etalonnage':
    'La disponibilité des compétences, l’aptitude des équipements et la justification des méthodes doivent être examinées ensemble. Les incertitudes, les comparaisons interlaboratoires et le traitement des résultats non conformes participent au suivi de la validité des activités.',
  'laboratoires-environnementaux':
    'Le prélèvement, le transport et la préparation des échantillons peuvent influencer la représentativité des analyses. Les responsabilités, les conditions de conservation et les méthodes doivent être tracées pour exploiter les résultats de surveillance de la pollution.',
  'organismes-techniques':
    'Les conflits d’intérêts, les variations de compétence et les défauts de traçabilité peuvent fragiliser une évaluation technique. L’organisation doit distinguer les responsabilités de réalisation, de revue et de décision selon la nature réelle des activités.',
  'institutions-publiques':
    'Les interfaces entre services, les dépendances documentaires et les interruptions d’activité peuvent affecter la qualité du service rendu. Les responsabilités, la continuité et le suivi des obligations doivent être organisés dans le cadre des missions de l’institution.',
  'industrie-metallurgie':
    'Les interfaces entre production, maintenance et sous-traitance demandent une attention commune à la qualité des pièces, aux risques des opérations et aux impacts des procédés.',
  automobile:
    'Les changements de production et les exigences des donneurs d’ordre nécessitent une documentation maîtrisée, un suivi des écarts et une évaluation cohérente des fournisseurs.',
  agroalimentaire:
    'La maîtrise des dangers liés aux denrées, les pratiques d’hygiène et la traçabilité des flux doivent rester lisibles pour les équipes de production.',
  'agriculture-elevage':
    'Les conditions de travail de terrain, les intrants et les opérations saisonnières appellent une organisation de la prévention et un suivi adapté des pratiques.',
  'transport-logistique':
    'Les chargements, les interfaces entre prestataires et la continuité des flux rendent utiles des critères de service partagés et une coordination de la prévention.',
  'activites-portuaires':
    'La coactivité, les manutentions et les interfaces entre intervenants requièrent une répartition claire des responsabilités et une information HSE accessible.',
  'btp-construction':
    'Les phases de chantier, les entreprises intervenantes et l’évolution des conditions de travail imposent de réexaminer les risques et de suivre les actions sur le terrain.',
  energie:
    'Les usages énergétiques, les arrêts techniques et la maîtrise des installations nécessitent des données fiables et une coordination des responsables énergie, exploitation et maintenance.',
  'chimie-pharmaceutique':
    'Les procédés, les substances utilisées et les conditions de stockage demandent une articulation entre qualité, prévention des expositions et maîtrise environnementale.',
  'dispositifs-medicaux':
    'La traçabilité, les enregistrements et la maîtrise des processus sous-traités doivent être examinés selon le rôle réel de l’entreprise et les dispositifs concernés.',
  'services-tertiaire':
    'La qualité des engagements de service et la protection des informations nécessitent des responsabilités explicites, une gestion des compétences et des contrôles adaptés aux usages.',
};

export const sectorRecommendations: Record<
  string,
  { services: string[]; links: { label: string; href: string }[] }
> = {
  'laboratoires-essais-etalonnage': {
    services: [
      'expertise-laboratoires',
      'formation-professionnelle',
      'conseil-accompagnement-iso',
    ],
    links: [
      {
        label: 'Formation ISO/IEC 17025',
        href: '/services/formation-professionnelle/iso-17025',
      },
      {
        label: 'Formation métrologie',
        href: '/services/formation-professionnelle/metrologie',
      },
      {
        label: 'Gérer les non-conformités',
        href: '/services/formation-professionnelle/gestion-non-conformites',
      },
      {
        label: 'Préparer l’accréditation SEMAC',
        href: '/services/expertise-laboratoires/accreditation-semac',
      },
    ],
  },
  'laboratoires-environnementaux': {
    services: [
      'expertise-laboratoires',
      'environnement-qhse',
      'veille-reglementaire-conformite',
    ],
    links: [
      {
        label: 'Validation des méthodes',
        href: '/services/expertise-laboratoires/validation-methodes',
      },
      {
        label: 'Surveiller les impacts environnementaux',
        href: '/services/environnement-qhse/impacts-environnementaux',
      },
      {
        label: 'Formation ISO/IEC 17025',
        href: '/services/formation-professionnelle/iso-17025',
      },
      { label: 'Découvrir WORLDLEXNET', href: '/solutions/worldlexnet' },
    ],
  },
  'organismes-techniques': {
    services: [
      'expertise-laboratoires',
      'conseil-accompagnement-iso',
      'formation-professionnelle',
    ],
    links: [
      {
        label: 'Préparation des organismes d’inspection',
        href: '/services/conseil-accompagnement-iso/iso-17020',
      },
      {
        label: 'Auditer les activités techniques',
        href: '/services/expertise-laboratoires/audit-interne',
      },
      {
        label: 'Formation métrologie',
        href: '/services/formation-professionnelle/metrologie',
      },
      { label: 'Suivi digital de la conformité', href: '/solutions/leganyx' },
    ],
  },
  'institutions-publiques': {
    services: [
      'conseil-accompagnement-iso',
      'lean-management',
      'veille-reglementaire-conformite',
    ],
    links: [
      {
        label: 'Management de la conformité ISO 37301',
        href: '/services/conseil-accompagnement-iso/iso-37301',
      },
      {
        label: 'Continuité d’activité',
        href: '/services/environnement-qhse/continuite-activite',
      },
      {
        label: 'Formation aux techniques d’audit',
        href: '/services/formation-professionnelle/techniques-audit',
      },
      {
        label: 'Veille juridique et réglementaire WORLDLEXNET',
        href: '/solutions/worldlexnet',
      },
    ],
  },
};
