/** `focus` is the point of the photo that stays visible when it is cropped. */
export const sectors = [
  {
    slug: 'industrie-metallurgie',
    title: 'Industrie & métallurgie',
    category: 'Industrie',
    image: '/images/sectors/industrie-metallurgie-v2.webp',
    focus: '74% 35%',
    description:
      'Relier la maîtrise des procédés, la prévention des risques et la performance des systèmes de management.',
    needs: [
      'Maîtrise des risques opérationnels',
      'Qualité des processus de production',
      'Management HSE intégré',
    ],
  },
  {
    slug: 'automobile',
    title: 'Automobile & équipementiers',
    category: 'Industrie',
    image: '/images/sectors/automobile.webp',
    focus: '62% 50%',
    description:
      'Structurer les pratiques qualité et l’évaluation des fournisseurs dans un environnement industriel exigeant.',
    needs: [
      'Audit fournisseur',
      'Performance des processus',
      'Préparation aux audits',
    ],
  },
  {
    slug: 'agroalimentaire',
    title: 'Agroalimentaire',
    category: 'Agroalimentaire',
    image: '/images/sectors/agroalimentaire-v2.webp',
    focus: '50% 40%',
    description:
      'Accompagner les équipes et les systèmes de management dédiés à la sécurité des denrées alimentaires.',
    needs: [
      'ISO 22000 et HACCP',
      'Compétences des équipes',
      'Audit de sécurité alimentaire',
    ],
  },
  {
    slug: 'agriculture-elevage',
    title: 'Agriculture & élevage',
    category: 'Agroalimentaire',
    image: '/images/photos/champ-taroudant.webp',
    focus: '72% 60%',
    description:
      'Intégrer les enjeux de qualité, d’environnement et de sécurité aux activités agricoles.',
    needs: [
      'Maîtrise des pratiques',
      'Sensibilisation HSE',
      'Organisation des processus',
    ],
  },
  {
    slug: 'transport-logistique',
    title: 'Transport & logistique',
    category: 'Logistique',
    image: '/images/photos/logistique-tanger-med.webp',
    focus: '36% 60%',
    description:
      'Développer des processus fiables et intégrer les risques liés aux flux et aux opérations logistiques.',
    needs: [
      'Qualité de service',
      'Maîtrise des risques',
      'Audit des prestataires',
    ],
  },
  {
    slug: 'activites-portuaires',
    title: 'Activités portuaires',
    category: 'Logistique',
    image: '/images/photos/port-casablanca.webp',
    focus: '44% 50%',
    description:
      'Relier les exigences HSE aux réalités des opérations et à la coordination des intervenants.',
    needs: [
      'Prévention des risques',
      'Coordination opérationnelle',
      'Veille HSE',
    ],
  },
  {
    slug: 'btp-construction',
    title: 'BTP & construction',
    category: 'Construction',
    image: '/images/photos/chantier-pont-settat.webp',
    focus: '62% 40%',
    description:
      'Faire vivre les démarches qualité, sécurité et environnement au plus près des chantiers.',
    needs: [
      'Risques professionnels',
      'Sensibilisation des équipes',
      'Management environnemental',
    ],
  },
  {
    slug: 'energie',
    title: 'Énergie & installations techniques',
    category: 'Énergie',
    image: '/images/photos/eoliennes-maroc.webp',
    focus: '22% 72%',
    description:
      'Intégrer les enjeux énergétiques et la maîtrise des installations dans le pilotage de la performance.',
    needs: ['ISO 50001', 'Management des risques', 'Conformité HSE'],
  },
  {
    slug: 'chimie-pharmaceutique',
    title: 'Chimie & industrie pharmaceutique',
    category: 'Industrie',
    image: '/images/sectors/chimie-pharmaceutique-v2.webp',
    focus: '55% 35%',
    description:
      'Structurer les systèmes de management dans des activités à forts enjeux de qualité et de prévention.',
    needs: ['Management intégré', 'Analyse des risques', 'Formation HSE'],
  },
  {
    slug: 'dispositifs-medicaux',
    title: 'Dispositifs médicaux',
    category: 'Santé',
    image: '/images/sectors/dispositifs-medicaux-v2.webp',
    focus: '34% 45%',
    description:
      'Accompagner la structuration du système qualité autour des spécificités des dispositifs médicaux.',
    needs: ['ISO 13485', 'Documentation qualité', 'Audits internes'],
  },
  {
    slug: 'services-tertiaire',
    title: 'Services & activités tertiaires',
    category: 'Services',
    image: '/images/photos/casablanca-finance-city.webp',
    focus: '50% 50%',
    description:
      'Faire des démarches qualité et de sécurité de l’information des outils utiles pour vos équipes et vos clients.',
    needs: ['ISO 9001', 'ISO/IEC 27001', 'Approche processus'],
  },
  {
    slug: 'laboratoires-essais-etalonnage',
    title: 'Laboratoires d’essais et d’étalonnage',
    category: 'Laboratoires',
    image: '/images/sectors/laboratoires-essais-etalonnage.webp',
    focus: '54% 50%',
    description:
      'Relier la compétence du personnel, les méthodes, les équipements et les enregistrements à la validité des résultats d’essais ou d’étalonnage.',
    needs: [
      'Compétences techniques et habilitations internes',
      'Traçabilité métrologique et incertitudes',
      'Préparation du périmètre d’accréditation',
    ],
  },
  {
    slug: 'laboratoires-environnementaux',
    title: 'Laboratoires environnementaux',
    category: 'Laboratoires',
    image: '/images/sectors/laboratoires-environnementaux.webp',
    focus: '42% 60%',
    description:
      'Organiser les activités de prélèvement, d’analyse et de surveillance environnementale pour maîtriser les conditions qui influencent les résultats.',
    needs: [
      'Maîtrise des prélèvements et de la chaîne d’échantillons',
      'Validation des méthodes d’analyse',
      'Surveillance de la pollution et exploitation des résultats',
    ],
  },
  {
    slug: 'organismes-techniques',
    title: 'Organismes techniques',
    category: 'Organismes',
    image: '/images/sectors/organismes-techniques-v2.webp',
    focus: '36% 45%',
    description:
      'Structurer les responsabilités, les compétences et la traçabilité des évaluations techniques en distinguant conseil, essais, inspection et décisions indépendantes.',
    needs: [
      'Définition du périmètre et impartialité',
      'Maîtrise des compétences et des équipements',
      'Traçabilité des constats et suivi des écarts',
    ],
  },
  {
    slug: 'institutions-publiques',
    title: 'Institutions publiques',
    category: 'Organismes',
    image: '/images/photos/parlement-rabat.webp',
    focus: '45% 40%',
    description:
      'Accompagner la structuration des processus, le suivi des obligations et la continuité des activités en tenant compte des responsabilités et circuits de décision.',
    needs: [
      'Pilotage des processus et qualité de service',
      'Organisation du management de la conformité',
      'Continuité des activités et maîtrise des risques',
    ],
  },
] as const;
