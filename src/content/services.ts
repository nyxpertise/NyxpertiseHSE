import { extraOfferings } from './service-extensions';
import { newActivities } from './new-activities';
export type Offering = { slug: string; title: string; description: string };
export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  intro: string;
  icon: 'compass' | 'shield' | 'graduation' | 'inspection' | 'scale';
  image: string;
  offerings: Offering[];
  note?: string;
  content?: {
    objectives: string[];
    audience: string;
    deliverables: string[];
    benefits: string;
    steps: { title: string; text: string }[];
    faq: { question: string; answer: string }[];
    links: { label: string; href: string }[];
  };
};
export const services: Service[] = [
  {
    slug: 'conseil-accompagnement-iso',
    number: '01',
    title: 'Conseil & accompagnement ISO',
    shortTitle: 'Conseil & accompagnement',
    icon: 'compass',
    image: '/images/photos/service-conseil-v2.webp',
    description:
      'Transformez les exigences des référentiels en leviers concrets de performance.',
    intro:
      'De l’analyse de vos pratiques à la préparation de votre certification, nous construisons avec vos équipes un système de management utile, pragmatique et adapté à votre organisation.',
    offerings: [
      {
        slug: 'diagnostic-initial',
        title: 'Diagnostic initial & analyse des écarts',
        description:
          'Situer votre organisation par rapport au référentiel visé, identifier les écarts et définir les priorités de votre projet.',
      },
      {
        slug: 'systeme-management',
        title: 'Mise en place des systèmes de management',
        description:
          'Structurer les processus, les responsabilités et la documentation en tenant compte des pratiques réelles de votre entreprise.',
      },
      {
        slug: 'management-risques',
        title: 'Management des risques & opportunités',
        description:
          'Identifier les enjeux de vos activités et intégrer la maîtrise des risques à vos décisions opérationnelles.',
      },
      {
        slug: 'preparation-certification',
        title: 'Préparation à la certification',
        description:
          'Accompagner les équipes dans le déploiement des exigences, la préparation de l’audit et le traitement des non-conformités.',
      },
      {
        slug: 'amelioration-continue',
        title: 'Performance & amélioration continue',
        description:
          'Définir des indicateurs utiles et faire vivre le système de management au-delà du premier audit.',
      },
    ],
  },
  {
    slug: 'audit-certification',
    number: '02',
    title: 'Audit & solutions de certification',
    shortTitle: 'Audit & certification',
    icon: 'shield',
    image: '/images/photos/service-audit-v2.webp',
    description:
      'Évaluez vos pratiques avec un regard indépendant, structuré et opérationnel.',
    intro:
      'Nos audits vous aident à prendre du recul, à identifier les écarts et à prioriser les actions. Pour la certification, NYXPERTISE HSE vous oriente vers les prestations de LL-C Certification.',
    note: 'Les prestations de conseil et d’audit sont réalisées par NYXPERTISE HSE. Les audits de certification et les décisions de certification relèvent de LL-C Certification, organisme distinct.',
    offerings: [
      {
        slug: 'audit-interne',
        title: 'Audit interne des systèmes de management',
        description:
          'Évaluer la mise en œuvre et l’efficacité de vos processus au regard du référentiel et de vos objectifs.',
      },
      {
        slug: 'audit-fournisseur',
        title: 'Audit fournisseur & seconde partie',
        description:
          'Apprécier la capacité de vos fournisseurs et sous-traitants à répondre aux exigences définies par votre organisation.',
      },
      {
        slug: 'audit-blanc',
        title: 'Audit à blanc',
        description:
          'Mettre votre organisation en situation avant l’audit de certification et identifier les actions à consolider.',
      },
      {
        slug: 'audit-hse',
        title: 'Audit HSE & QHSE intégré',
        description:
          'Examiner les pratiques de santé-sécurité, d’environnement et de qualité dans une approche cohérente des risques.',
      },
      {
        slug: 'audit-securite-alimentaire',
        title: 'Audit de sécurité alimentaire',
        description:
          'Évaluer les pratiques et le système de management de la sécurité des denrées alimentaires.',
      },
    ],
  },
  {
    slug: 'formation-professionnelle',
    number: '03',
    title: 'Formation professionnelle',
    shortTitle: 'Formation professionnelle',
    icon: 'graduation',
    image: '/images/photos/service-formation-v2.webp',
    description:
      'Développez les compétences qui font progresser votre organisation.',
    intro:
      'Des formations en interentreprises, en intra-entreprise ou sur mesure, pour relier les référentiels aux situations concrètes rencontrées par vos collaborateurs, responsables et dirigeants.',
    offerings: [
      {
        slug: 'systemes-management-iso',
        title: 'Systèmes de management ISO',
        description:
          'Comprendre les principes des référentiels ISO 9001, ISO 14001, ISO 45001 ou ISO/IEC 27001 et leur mise en œuvre.',
      },
      {
        slug: 'auditeur-interne',
        title: 'Formation d’auditeur interne',
        description:
          'Préparer, conduire et restituer un audit en développant une approche fondée sur les processus et les éléments factuels.',
      },
      {
        slug: 'securite-alimentaire-haccp',
        title: 'Sécurité alimentaire & HACCP',
        description:
          'Renforcer les compétences de vos équipes autour d’ISO 22000, HACCP et des référentiels agroalimentaires.',
      },
      {
        slug: 'prevention-risques-hse',
        title: 'Prévention des risques & sécurité industrielle',
        description:
          'Sensibiliser les équipes aux risques professionnels, à la maîtrise opérationnelle et aux situations d’urgence.',
      },
      {
        slug: 'conformite-reglementaire',
        title: 'Conformité réglementaire HSE',
        description:
          'Comprendre l’organisation d’une démarche de veille et d’évaluation de la conformité au sein de l’entreprise.',
      },
    ],
  },
  {
    slug: 'inspection-controle-reglementaire',
    number: '04',
    title: 'Inspection & contrôle réglementaire',
    shortTitle: 'Inspection & contrôle',
    icon: 'inspection',
    image: '/images/photos/service-inspection-v2.webp',
    description:
      'Une ambition : renforcer la maîtrise de vos équipements et installations.',
    intro:
      'NYXPERTISE HSE développe une activité d’inspection technique structurée autour des exigences de la norme ISO/IEC 17020. Ce pôle est un axe de développement du cabinet.',
    note: 'Activité en développement. Aucune accréditation ISO/IEC 17020 n’est présentée comme acquise. La disponibilité des prestations dépendra du périmètre retenu, des compétences et des autorisations requises.',
    offerings: [
      {
        slug: 'equipements-travail',
        title: 'Équipements de travail & de levage',
        description:
          'Domaine d’intervention envisagé : inspection et vérification des équipements de travail et des appareils de levage.',
      },
      {
        slug: 'installations-industrielles',
        title: 'Installations industrielles',
        description:
          'Domaine d’intervention envisagé : contrôle technique des installations et des équipements présentant des risques particuliers.',
      },
      {
        slug: 'installations-electriques',
        title: 'Installations électriques',
        description:
          'Domaine d’intervention envisagé : inspection des installations électriques selon le périmètre et les habilitations applicables.',
      },
      {
        slug: 'equipements-pression',
        title: 'Équipements sous pression',
        description:
          'Domaine d’intervention envisagé : inspection des équipements sous pression, sous réserve des autorisations nécessaires.',
      },
    ],
  },
  {
    slug: 'veille-reglementaire-conformite',
    number: '05',
    title: 'Veille réglementaire & conformité',
    shortTitle: 'Veille & conformité',
    icon: 'scale',
    image: '/images/photos/service-veille-v2.webp',
    description:
      'Anticipez les évolutions et donnez de la visibilité à vos obligations.',
    intro:
      'En représentation de WORLDLEX, NYXPERTISE HSE développe une offre de veille réglementaire pour identifier les exigences applicables, évaluer la conformité et accompagner vos plans d’action.',
    offerings: [
      {
        slug: 'veille-hse',
        title: 'Veille réglementaire HSE',
        description:
          'Organiser le suivi des évolutions législatives et réglementaires en lien avec les activités de votre entreprise.',
      },
      {
        slug: 'registre-exigences-legales',
        title: 'Registre des exigences légales',
        description:
          'Identifier et structurer les textes et les obligations applicables dans un registre adapté à votre périmètre.',
      },
      {
        slug: 'evaluation-conformite',
        title: 'Évaluation de la conformité',
        description:
          'Examiner votre situation, identifier les écarts et construire un plan de mise en conformité priorisé.',
      },
      {
        slug: 'pilotage-digital',
        title: 'Pilotage digital de la conformité',
        description:
          'Faciliter le suivi des obligations et des actions au moyen de solutions digitales, dont LEGANYX.',
      },
    ],
  },
];
services.push(...newActivities);
export const getService = (slug: string) =>
  services.find((service) => service.slug === slug);

for (const service of services) {
  service.offerings.push(...(extraOfferings[service.slug] ?? []));
}
