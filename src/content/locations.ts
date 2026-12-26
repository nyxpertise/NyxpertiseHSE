type Location = {
  slug: string;
  name: string;
  title: string;
  intro: string;
  focus: string;
  needs: readonly string[];
  contextTitle: string;
  context: readonly string[];
  source?: { label: string; href: string };
  servicesTitle: string;
  services: readonly { href: string; label: string; reason: string }[];
  sectors: readonly string[];
  standard: string;
  faq: readonly { question: string; answer: string }[];
  /**
   * The client confirmed that the firm works in this area and approved the text.
   * Only then: true puts both languages in search results and in the sitemap.
   */
  validated: boolean;
};

export const locations: readonly Location[] = [
  {
    slug: 'casablanca',
    name: 'Casablanca',
    title: 'Conseil ISO, audit et QHSE à Casablanca',
    intro:
      'Pour un projet à Casablanca, le cadrage porte sur les interfaces entre siège, production, prestataires et fonctions support. Le cabinet dispose des coordonnées indiquées sur la page Contact ; chaque mission reste à définir selon les sites concernés.',
    focus: 'Coordonner les processus et les sites',
    needs: [
      'Relier les exigences clients aux processus',
      'Harmoniser les indicateurs entre activités',
      'Organiser les audits des prestataires',
    ],
    contextTitle: 'Sièges, usines et entrepôts : des organisations à relier',
    context: [
      'Casablanca et sa région réunissent des sièges sociaux, des unités de production, des plateformes logistiques et des sociétés de services. Une même entreprise peut y avoir ses bureaux d’un côté et ses ateliers ou ses dépôts de l’autre.',
      'Le premier travail consiste alors à savoir qui décide, qui applique et qui vérifie. Un manuel rédigé au siège ne suffit pas si l’atelier, le magasin ou le sous-traitant travaillent avec d’autres règles.',
    ],
    source: {
      label: 'Centre régional d’investissement de Casablanca-Settat',
      href: 'https://www.casainvest.ma/fr',
    },
    servicesTitle: 'Par où commencer à Casablanca',
    services: [
      {
        href: '/services/conseil-accompagnement-iso/cartographie-processus',
        label: 'Cartographie des processus',
        reason:
          'pour montrer les échanges entre le siège, la production et les fonctions support.',
      },
      {
        href: '/services/conseil-accompagnement-iso/iso-9001',
        label: 'Accompagnement ISO 9001',
        reason:
          'pour partager les mêmes exigences clients et les mêmes indicateurs entre les activités.',
      },
      {
        href: '/services/audit-certification/audit-fournisseur',
        label: 'Audit fournisseur',
        reason:
          'pour évaluer les prestataires qui interviennent sur vos sites ou pour vos clients.',
      },
      {
        href: '/services/formation-professionnelle/intra-entreprise',
        label: 'Formation intra-entreprise',
        reason:
          'pour former ensemble les équipes du siège et celles du terrain.',
      },
    ],
    sectors: [
      'industrie-metallurgie',
      'services-tertiaire',
      'transport-logistique',
    ],
    standard: 'iso-9001',
    faq: [
      {
        question: 'Le cabinet est-il présent à Casablanca ?',
        answer:
          'Oui. L’adresse et les coordonnées du cabinet sont publiées sur la page Contact. Les réunions peuvent être préparées sur la base de vos documents, puis organisées selon le périmètre retenu.',
      },
      {
        question:
          'Notre siège et notre usine peuvent-ils partager un seul système ?',
        answer:
          'C’est possible lorsque les responsabilités sont claires. Le diagnostic sépare ce qui est commun, comme la politique ou la revue de direction, et ce qui reste propre à chaque site.',
      },
    ],
    validated: true,
  },
  {
    slug: 'rabat',
    name: 'Rabat',
    title: 'Conseil ISO et QHSE à Rabat : services et institutions',
    intro:
      'Votre entreprise de services prépare un projet à Rabat ? La démarche peut partir de la qualité des prestations, des responsabilités documentaires et de la sécurité des informations traitées par les équipes.',
    focus: 'Structurer les activités de services',
    needs: [
      'Formaliser les engagements de service',
      'Clarifier les responsabilités sur les données',
      'Former les pilotes de processus',
    ],
    contextTitle: 'Des organisations où l’information est au cœur du métier',
    context: [
      'À Rabat, les administrations, les établissements publics et les sociétés de services traitent beaucoup de dossiers et de données. Le parc Technopolis, près de la ville, accueille aussi des activités numériques et de services externalisés.',
      'La qualité s’y mesure souvent en délais, en traçabilité des décisions et en confidentialité. Le projet commence donc par les engagements pris envers les usagers ou les clients, puis par les accès aux informations sensibles.',
    ],
    source: {
      label: 'Ministère de l’Industrie et du Commerce, page sur l’offshoring',
      href: 'https://mcinet.gov.ma/en/content/industry-0/offshoring',
    },
    servicesTitle: 'Les prestations utiles aux organisations de Rabat',
    services: [
      {
        href: '/services/conseil-accompagnement-iso/iso-27001',
        label: 'Accompagnement ISO/IEC 27001',
        reason:
          'pour définir les informations à protéger et traiter les risques associés.',
      },
      {
        href: '/services/conseil-accompagnement-iso/iso-37301',
        label: 'Accompagnement ISO 37301',
        reason:
          'pour organiser le management de la conformité et les responsabilités.',
      },
      {
        href: '/services/conseil-accompagnement-iso/documentation',
        label: 'Documentation du système',
        reason:
          'pour simplifier les procédures et maîtriser les versions en circulation.',
      },
      {
        href: '/services/formation-professionnelle/iso-27001',
        label: 'Formation ISO/IEC 27001',
        reason:
          'pour donner aux équipes un vocabulaire et des réflexes communs.',
      },
    ],
    sectors: [
      'services-tertiaire',
      'institutions-publiques',
      'btp-construction',
    ],
    standard: 'iso-27001',
    faq: [
      {
        question: 'Une administration peut-elle suivre une démarche ISO 9001 ?',
        answer:
          'Oui, la norme s’applique à tout type d’organisation. Les « clients » deviennent alors les usagers, les partenaires ou les services internes, et les indicateurs portent sur les délais et la qualité des réponses.',
      },
      {
        question: 'Faut-il commencer par ISO 9001 ou par ISO/IEC 27001 ?',
        answer:
          'Cela dépend des attentes de vos clients et des données que vous traitez. Un diagnostic initial permet de comparer les deux et de repérer les parties communes, comme les objectifs, les audits internes et la revue de direction.',
      },
    ],
    validated: true,
  },
  {
    slug: 'tanger',
    name: 'Tanger',
    title: 'Conseil ISO et QHSE à Tanger : automobile et logistique',
    intro:
      'Pour les activités automobiles et logistiques de la zone de Tanger, les projets peuvent relier exigences donneurs d’ordre, maîtrise des fournisseurs et coordination des opérations. Tanger Automotive City illustre le contexte industriel de cette zone.',
    focus: 'Maîtriser les interfaces industrielles et logistiques',
    needs: [
      'Préparer les évaluations fournisseurs',
      'Coordonner les responsabilités HSE',
      'Suivre les interfaces de production et de transport',
    ],
    contextTitle: 'Du poste d’assemblage au quai de chargement',
    context: [
      'Autour de Tanger, des équipementiers automobiles, des transporteurs et des opérateurs portuaires travaillent dans une même chaîne. Chacun dépend du respect des délais et des consignes par les autres.',
      'Un écart chez un fournisseur ou un incident de manutention peut y bloquer une livraison. La démarche suit donc le produit : réception, production, stockage, chargement, avec un responsable identifié à chaque passage.',
    ],
    source: {
      label: 'présentation officielle de Tanger Automotive City',
      href: 'https://industrial-estate.gov.ma/fiche-zone.php?area=0&id=226&lang=fr&nature_offer=-1',
    },
    servicesTitle: 'Répondre aux donneurs d’ordre et protéger les équipes',
    services: [
      {
        href: '/services/audit-certification/audit-seconde-partie',
        label: 'Audit de seconde partie',
        reason:
          'pour vérifier chez vos fournisseurs les exigences que vous leur avez fixées.',
      },
      {
        href: '/services/conseil-accompagnement-iso/iso-45001',
        label: 'Accompagnement ISO 45001',
        reason:
          'pour traiter les risques de manutention, de circulation et de coactivité.',
      },
      {
        href: '/services/conseil-accompagnement-iso/gestion-non-conformites',
        label: 'Gestion des non-conformités',
        reason:
          'pour répondre à une réclamation client avec une analyse des causes et des preuves.',
      },
      {
        href: '/services/formation-professionnelle/securite-industrielle',
        label: 'Formation sécurité industrielle',
        reason: 'pour préparer les équipes de production et de logistique.',
      },
    ],
    sectors: ['automobile', 'transport-logistique', 'activites-portuaires'],
    standard: 'iso-45001',
    faq: [
      {
        question:
          'Pouvez-vous préparer notre site à l’audit d’un donneur d’ordre ?',
        answer:
          'Oui, sous la forme d’un audit blanc fondé sur le cahier des charges ou la grille que vous nous transmettez. Le résultat est une liste d’écarts classés et un plan d’actions.',
      },
      {
        question:
          'Comment traiter la sécurité quand plusieurs entreprises travaillent sur le même quai ?',
        answer:
          'Il faut d’abord décrire qui intervient, quand et où. Les règles de circulation, les autorisations et les consignes d’urgence sont ensuite partagées et vérifiées avec chaque intervenant.',
      },
    ],
    validated: true,
  },
  {
    slug: 'kenitra',
    name: 'Kénitra',
    title: 'Conseil ISO et QHSE à Kénitra : sites de production',
    intro:
      'Pour une entreprise ayant un projet industriel à Kénitra, le diagnostic peut porter sur les pratiques de production, les critères clients et la disponibilité des preuves avant un audit. La mission est construite à partir de vos activités réelles.',
    focus: 'Préparer les équipes aux exigences de production',
    needs: [
      'Stabiliser la documentation au poste',
      'Développer les compétences des auditeurs internes',
      'Suivre les non-conformités de production',
    ],
    contextTitle: 'Des usines qui démarrent, recrutent et montent en cadence',
    context: [
      'Kénitra dispose avec Atlantic Free Zone d’une zone tournée vers l’industrie, en particulier la filière automobile. Une nouvelle ligne ou une nouvelle équipe doit y atteindre rapidement un fonctionnement stable.',
      'Dans cette phase, les documents changent souvent et les opérateurs apprennent en travaillant. L’accompagnement porte sur les consignes au poste, la preuve des contrôles et la formation de personnes capables d’auditer un atelier.',
    ],
    source: {
      label: 'présentation d’Atlantic Free Zone par le groupe CDG',
      href: 'https://www.cdg.ma/fr/atlantic-free-zone',
    },
    servicesTitle: 'Stabiliser la production avant l’audit',
    services: [
      {
        href: '/services/lean-management',
        label: 'Lean management',
        reason: 'pour organiser les postes et réduire les pertes au quotidien.',
      },
      {
        href: '/services/audit-certification/audit-processus',
        label: 'Audit de processus',
        reason:
          'pour comparer la pratique réelle aux consignes, directement sur la ligne.',
      },
      {
        href: '/services/formation-professionnelle/auditeur-interne',
        label: 'Formation des auditeurs internes',
        reason: 'pour rendre le site autonome dans ses vérifications.',
      },
      {
        href: '/services/conseil-accompagnement-iso/indicateurs-performance',
        label: 'Indicateurs de performance',
        reason:
          'pour suivre les rebuts, les retouches et les délais avec des données fiables.',
      },
    ],
    sectors: ['automobile', 'industrie-metallurgie'],
    standard: 'iso-9001',
    faq: [
      {
        question:
          'Notre usine vient d’ouvrir : quand lancer la démarche ISO 9001 ?',
        answer:
          'Vous pouvez commencer dès le démarrage par les documents au poste et le suivi des défauts. Avant un audit de certification, il faut ensuite du recul : des enregistrements, un audit interne et une revue de direction.',
      },
      {
        question: 'Combien de personnes former à l’audit interne ?',
        answer:
          'Assez pour qu’un auditeur ne vérifie jamais son propre travail. Le nombre dépend de vos équipes, de vos horaires et des processus à couvrir ; il est défini avec vous.',
      },
    ],
    validated: true,
  },
  {
    slug: 'agadir',
    name: 'Agadir',
    title: 'Conseil ISO et QHSE à Agadir : sécurité alimentaire',
    intro:
      'Vous préparez un projet agroalimentaire ou agricole dans la zone d’Agadir ? L’analyse peut commencer par les flux de denrées, les pratiques de maîtrise des dangers et les compétences des équipes de production.',
    focus: 'Relier sécurité alimentaire et pratiques de terrain',
    needs: [
      'Structurer l’analyse des dangers alimentaires',
      'Organiser la traçabilité des opérations',
      'Adapter les formations aux équipes de terrain',
    ],
    contextTitle: 'De la récolte et de la pêche jusqu’à l’expédition',
    context: [
      'La région d’Agadir vit notamment de l’agriculture, de la pêche et de la transformation alimentaire, avec des sites comme l’Agropole et le parc Haliopolis. On y conditionne et on y transforme des produits fragiles.',
      'Le froid, l’hygiène et la traçabilité des lots ne laissent pas beaucoup de marge. Avec des équipes parfois saisonnières, les consignes doivent être courtes, visibles et vérifiables pendant l’activité.',
    ],
    source: {
      label: 'La Vie éco, article sur l’Agropole Souss-Massa',
      href: 'https://www.lavieeco.com/affaires/agropole-souss-massa-lancement-de-la-commercialisation-de-la-2eme-tranche/',
    },
    servicesTitle: 'Maîtriser les dangers et rassurer vos clients',
    services: [
      {
        href: '/services/conseil-accompagnement-iso/iso-22000',
        label: 'Accompagnement ISO 22000',
        reason:
          'pour bâtir l’analyse des dangers et le plan de maîtrise de vos procédés.',
      },
      {
        href: '/services/audit-certification/audit-securite-alimentaire',
        label: 'Audit de sécurité alimentaire',
        reason:
          'pour vérifier l’hygiène, les enregistrements et la traçabilité sur site.',
      },
      {
        href: '/services/formation-professionnelle/securite-alimentaire-haccp',
        label: 'Formation HACCP',
        reason:
          'pour expliquer les points critiques aux équipes de production.',
      },
      {
        href: '/services/formation-professionnelle/brcgs',
        label: 'Formation BRCGS',
        reason:
          'pour comprendre ce référentiel lorsque vos acheteurs le demandent.',
      },
    ],
    sectors: ['agroalimentaire', 'agriculture-elevage'],
    standard: 'iso-22000',
    faq: [
      {
        question: 'ISO 22000, BRCGS ou IFS : comment choisir ?',
        answer:
          'Le choix part de vos marchés et des demandes écrites de vos acheteurs. L’analyse des dangers reste une base commune ; les exigences de contrôle et de présentation varient d’un référentiel à l’autre.',
      },
      {
        question: 'Comment former des équipes saisonnières ?',
        answer:
          'Avec des séances courtes avant la campagne, des consignes illustrées au poste et une vérification pendant les premiers jours. Le programme est défini selon les tâches de chacun.',
      },
    ],
    validated: true,
  },
  {
    slug: 'marrakech',
    name: 'Marrakech',
    title: 'Conseil ISO et QHSE à Marrakech : services et chantiers',
    intro:
      'Pour vos activités de services ou de construction à Marrakech, l’accompagnement se définit selon les équipes, les opérations et les engagements à maîtriser. Un échange initial aide à relier qualité de service, prévention et suivi des actions.',
    focus: 'Faire vivre la qualité et la prévention dans les services',
    needs: [
      'Décrire les standards de service internes',
      'Sensibiliser les intervenants aux risques',
      'Piloter les actions d’amélioration',
    ],
    contextTitle: 'Accueillir, construire, préserver',
    context: [
      'Le tourisme, l’agriculture, le commerce et les services tiennent une grande place dans l’économie de Marrakech et de sa région. Autour des établissements d’accueil, on trouve aussi des chantiers, des entreprises de maintenance et des fournisseurs alimentaires.',
      'L’activité varie selon les saisons et le public est parfois présent pendant le travail. L’eau, l’énergie, les déchets, l’hygiène et la sécurité des intervenants se gèrent donc ensemble, sans alourdir le service.',
    ],
    servicesTitle: 'Des actions concrètes pour les services et le BTP',
    services: [
      {
        href: '/services/conseil-accompagnement-iso/iso-14001',
        label: 'Accompagnement ISO 14001',
        reason:
          'pour suivre l’eau, l’énergie et les déchets à partir de vos usages réels.',
      },
      {
        href: '/services/environnement-qhse',
        label: 'Environnement et QHSE',
        reason:
          'pour réunir environnement, santé et sécurité dans une même organisation.',
      },
      {
        href: '/services/audit-certification/audit-hse',
        label: 'Audit HSE',
        reason:
          'pour observer les situations de travail sur un chantier ou dans un établissement.',
      },
      {
        href: '/services/formation-professionnelle/gestion-urgences',
        label: 'Formation à la gestion des urgences',
        reason: 'pour préparer les équipes à réagir en présence du public.',
      },
    ],
    sectors: ['services-tertiaire', 'btp-construction', 'agroalimentaire'],
    standard: 'iso-14001',
    faq: [
      {
        question:
          'Une démarche ISO 14001 convient-elle à un établissement d’accueil ?',
        answer:
          'Oui. Elle part des consommations, des déchets et des achats de l’établissement. L’objectif est de choisir quelques actions mesurables, puis de vérifier leurs résultats dans le temps.',
      },
      {
        question: 'Peut-on réaliser un audit sans perturber les clients ?',
        answer:
          'L’horaire, le parcours et les zones à visiter sont fixés avant la visite. Les entretiens et l’étude des documents peuvent être prévus aux heures calmes.',
      },
    ],
    validated: true,
  },
  {
    slug: 'zones-industrielles',
    name: 'Zones industrielles',
    title: 'Conseil ISO et QHSE en zones industrielles au Maroc',
    intro:
      'Les projets sur plusieurs implantations nécessitent de distinguer les règles communes et les conditions propres à chaque site. Présentez vos zones d’activité, vos installations et les déplacements envisagés pour organiser la mission.',
    focus: 'Construire une démarche cohérente pour plusieurs sites',
    needs: [
      'Définir un périmètre par installation',
      'Coordonner les interlocuteurs de chaque site',
      'Consolider les résultats et plans d’action',
    ],
    contextTitle: 'Des voisins, des accès et des risques partagés',
    context: [
      'Dans une zone industrielle, un site n’est jamais seul. Les voies d’accès, les réseaux et parfois les prestataires sont communs à plusieurs entreprises, avec des activités et des dangers différents.',
      'Pour un groupe implanté dans plusieurs zones, la difficulté est autre : garder des règles communes tout en respectant les installations et les autorisations propres à chaque lieu.',
    ],
    source: {
      label: 'portail officiel des zones industrielles du Maroc',
      href: 'https://industrial-estate.gov.ma/',
    },
    servicesTitle: 'Une base commune, des plans propres à chaque site',
    services: [
      {
        href: '/services/audit-certification/audit-qhse-integre',
        label: 'Audit QHSE intégré',
        reason:
          'pour examiner qualité, sécurité et environnement au cours d’une même visite.',
      },
      {
        href: '/services/veille-reglementaire-conformite/registre-exigences-legales',
        label: 'Registre des exigences légales',
        reason: 'pour savoir quels textes s’appliquent à chaque installation.',
      },
      {
        href: '/services/conseil-accompagnement-iso/management-risques',
        label: 'Management des risques',
        reason:
          'pour classer les risques de chaque site avec les mêmes critères.',
      },
      {
        href: '/services/conseil-accompagnement-iso/iso-22301',
        label: 'Accompagnement ISO 22301',
        reason:
          'pour prévoir la reprise après une coupure, un incendie ou un accès bloqué.',
      },
    ],
    sectors: ['industrie-metallurgie', 'energie', 'chimie-pharmaceutique'],
    standard: 'iso-45001',
    faq: [
      {
        question: 'Un seul certificat peut-il couvrir plusieurs sites ?',
        answer:
          'Cela peut être possible sous conditions. La décision et les règles d’échantillonnage reviennent à l’organisme de certification ; notre rôle est de préparer un système commun et vos audits internes.',
      },
      {
        question:
          'Quelles informations transmettre pour plusieurs implantations ?',
        answer:
          'La liste des sites, leur activité, leur effectif, les équipements importants et les conditions d’accès. Ces éléments servent à proposer un ordre de visite et un devis.',
      },
    ],
    validated: true,
  },
];
