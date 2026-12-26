import { certifications } from '@/content/certifications';
import { services } from '@/content/services';
import { standardName, standards } from '@/content/standards';
import type { InquiryDetail } from '@/lib/validations/inquiry';

export type HeroQuestion = {
  id: string;
  label: string;
  kind: 'select' | 'text' | 'number';
  options?: readonly string[];
  required?: boolean;
  placeholder?: string;
  when?: { question: string; value: string };
};
export type HeroJourney = {
  summary: string;
  stepLabel: string;
  heading: string;
  introduction: string;
  messageLabel: string;
  messagePlaceholder: string;
  questions: readonly HeroQuestion[];
  notice?: string;
};

const isoCodes = certifications.map((item) => `${item.code} — ${item.title}`);
const undecided = 'À définir avec le cabinet';
const certificationRequest = 'Solutions de certification — LL-C Certification';
const otherNeed = 'Autre besoin';

// The service names, standards and formats below come from the client's README.
export const heroJourneys: Record<string, HeroJourney> = {
  'conseil-accompagnement-iso': {
    summary: 'Diagnostic, accompagnement ISO et amélioration de vos pratiques.',
    stepLabel: 'Démarche ISO',
    heading: 'Quel accompagnement ISO recherchez-vous ?',
    introduction:
      'Précisez la prestation et le référentiel adaptés aux besoins de votre entreprise.',
    messageLabel: 'Votre contexte et vos objectifs ISO',
    messagePlaceholder:
      'Décrivez votre système actuel, les activités concernées et vos besoins en diagnostic, accompagnement ou amélioration.',
    questions: [
      {
        id: 'prestation',
        label: 'Accompagnement recherché',
        placeholder: 'Choisissez un accompagnement',
        kind: 'select',
        required: true,
        options: [
          'Diagnostic initial et analyse des écarts',
          'Accompagnement ISO',
          'Systèmes de management',
          'Lean Management',
          'Management stratégique',
          'Excellence organisationnelle',
          'Environnement et QHSE',
          'Continuité d’activité',
          'Cartographie des processus',
          'Analyse des risques et opportunités',
          'Documentation du système de management',
          'Accompagnement opérationnel des équipes',
          'Indicateurs de performance',
          'Préparation des audits internes',
          'Préparation à l’audit de certification',
          'Levée des non-conformités',
          'Suivi et amélioration continue',
          otherNeed,
          undecided,
        ],
      },
      {
        id: 'referentiel',
        label: 'Norme ou référentiel visé',
        placeholder: 'Choisissez un référentiel',
        kind: 'select',
        required: true,
        options: [
          ...isoCodes,
          'ISO 37301 — Management de la conformité',
          'ISO/IEC 17020 — Fonctionnement des organismes d’inspection',
          ...['iso-31000', 'iso-39001', 'iso-26001'].map(standardName),
          'Autre référentiel sectoriel',
          undecided,
        ],
      },
    ],
  },
  'audit-certification': {
    summary:
      'Audits internes, fournisseurs et HSE, préparation à la certification.',
    stepLabel: 'Votre audit',
    heading: 'Quel audit ou quelle certification recherchez-vous ?',
    introduction:
      'Sélectionnez la prestation d’audit ou de certification correspondant à votre besoin.',
    messageLabel: 'Vos besoins en audit ou certification',
    messagePlaceholder:
      'Indiquez les processus, sites ou fournisseurs à évaluer, le référentiel éventuel et les objectifs de l’intervention.',
    questions: [
      {
        id: 'prestation',
        label: 'Type d’intervention',
        placeholder: 'Choisissez une intervention',
        kind: 'select',
        required: true,
        options: [
          'Audit interne des systèmes de management',
          'Audit de conformité réglementaire',
          'Audit fournisseur et sous-traitant',
          'Audit seconde partie',
          'Audit de diagnostic ou audit à blanc',
          'Audit de processus',
          'Audit HSE et évaluation des risques',
          'Audit de performance des systèmes de management',
          'Audit QHSE intégré',
          'Audit de sécurité alimentaire',
          certificationRequest,
          'Marquage CE',
          'Certification de produits',
          otherNeed,
          undecided,
        ],
      },
      {
        id: 'certification',
        label: 'Certification souhaitée',
        placeholder: 'Choisissez une certification',
        kind: 'select',
        required: true,
        options: [
          ...isoCodes,
          'Autre référentiel disponible auprès de LL-C Certification',
          undecided,
        ],
        when: { question: 'prestation', value: certificationRequest },
      },
    ],
    notice:
      'NYXPERTISE HSE assure le conseil et l’audit. Les prestations et décisions de certification relèvent de LL-C Certification, organisme distinct.',
  },
  'formation-professionnelle': {
    summary:
      'Compétences ISO, audit, HSE et sécurité alimentaire de vos équipes.',
    stepLabel: 'Votre formation',
    heading: 'Quels sont vos besoins de formation ?',
    introduction:
      'Précisez le domaine, le format et les participants pour adapter la formation à vos équipes.',
    messageLabel: 'Vos objectifs de formation',
    messagePlaceholder:
      'Décrivez les compétences à développer, les fonctions des participants et les situations de travail à aborder.',
    questions: [
      {
        id: 'theme',
        label: 'Domaine de formation',
        placeholder: 'Choisissez un domaine de formation',
        kind: 'select',
        required: true,
        options: [
          'ISO 9001, ISO 14001 et ISO 45001',
          'ISO 22000 et HACCP',
          'ISO/IEC 27001',
          'ISO/IEC 17025',
          'ISO 22301',
          'ISO 37301',
          'Métrologie',
          'Gestion des non-conformités',
          'Veille réglementaire',
          'Formation sur mesure',
          'Auditeur interne',
          'Techniques d’audit et approche processus',
          'Analyse des risques professionnels',
          'Évaluation des risques environnementaux',
          'Réglementation HSE',
          'Sécurité industrielle',
          'BRCGS, IFS et FSSC 22000',
          'Gestion des situations d’urgence',
          'Maîtrise opérationnelle et amélioration continue',
          otherNeed,
          undecided,
        ],
      },
      {
        id: 'format',
        label: 'Format souhaité',
        placeholder: 'Choisissez un format de formation',
        kind: 'select',
        required: true,
        options: [
          'Intra-entreprise',
          'Interentreprises',
          'Programme sur mesure',
          undecided,
        ],
      },
      {
        id: 'participants',
        label: 'Nombre de participants envisagé',
        kind: 'number',
        placeholder: 'Ex. : 12 participants',
      },
    ],
  },
  'inspection-controle-reglementaire': {
    summary:
      'Équipements, installations et contrôle technique : pôle en développement.',
    stepLabel: 'Vos installations',
    heading: 'Quels équipements souhaitez-vous faire contrôler ?',
    introduction:
      'Précisez votre besoin pour examiner les conditions d’une éventuelle intervention.',
    messageLabel: 'Vos installations et équipements',
    messagePlaceholder:
      'Indiquez les équipements ou installations concernés, leur localisation et les informations recherchées sur leur contrôle.',
    questions: [
      {
        id: 'domaine',
        label: 'Domaine de contrôle envisagé',
        placeholder: 'Choisissez un domaine de contrôle',
        kind: 'select',
        required: true,
        options: [
          'Équipements et installations réglementés',
          'Équipements de travail',
          'Appareils et équipements de levage',
          'Installations industrielles',
          'Équipements sous pression',
          'Installations électriques',
          'Équipements de sécurité',
          'Installations présentant des risques particuliers',
          otherNeed,
          undecided,
        ],
      },
    ],
    notice:
      'Pôle en développement. Aucune accréditation ISO/IEC 17020 n’est présentée comme acquise. Les prestations dépendront des compétences, du périmètre et des autorisations requis.',
  },
  'veille-reglementaire-conformite': {
    summary:
      'Veille HSE, registres légaux et suivi de vos besoins de conformité.',
    stepLabel: 'Votre veille',
    heading: 'Quels sont vos besoins de conformité réglementaire ?',
    introduction:
      'Identifiez la prestation utile pour suivre vos obligations et organiser votre conformité.',
    messageLabel: 'Vos enjeux de conformité',
    messagePlaceholder:
      'Décrivez vos activités, vos sites et vos besoins en veille, registre des exigences ou évaluation de conformité.',
    questions: [
      {
        id: 'besoin',
        label: 'Besoin réglementaire prioritaire',
        placeholder: 'Choisissez votre priorité réglementaire',
        kind: 'select',
        required: true,
        options: [
          'Veille réglementaire HSE',
          'Veille juridique',
          'Gestion des obligations légales',
          'WORLDLEX',
          'WORLDLEXNET',
          'LEGANYX',
          'Identification des textes applicables',
          'Évaluation de la conformité réglementaire',
          'Élaboration ou actualisation du registre des exigences légales',
          'Suivi des évolutions réglementaires',
          'Identification des obligations des installations et activités',
          'Accompagnement à la mise en conformité',
          'Solution digitale de suivi des obligations',
          otherNeed,
          undecided,
        ],
      },
    ],
    notice:
      'Cette offre de veille et de conformité est développée en représentation de WORLDLEX. LEGANYX reste une application indépendante ; aucune intégration technique avec WORLDLEXNET n’est présumée.',
  },
  'expertise-laboratoires': {
    summary: 'ISO/IEC 17025, métrologie et préparation à l’accréditation.',
    stepLabel: 'Précisions',
    heading: 'Quels sont les besoins de votre laboratoire ?',
    introduction:
      'Précisez le domaine technique et l’accompagnement recherché pour votre laboratoire.',
    messageLabel: 'Vos activités et besoins de laboratoire',
    messagePlaceholder:
      'Décrivez vos essais ou étalonnages, les méthodes et équipements concernés, votre organisation actuelle et les points à améliorer.',
    questions: [
      {
        id: 'prestation',
        label: 'Accompagnement du laboratoire',
        placeholder: 'Choisissez une prestation laboratoire',
        kind: 'select',
        required: true,
        options: [
          'Accompagnement ISO/IEC 17025',
          'Préparation à l’accréditation SEMAC',
          'Métrologie',
          'Gestion des équipements',
          'Validation des méthodes',
          'Incertitudes de mesure',
          'Audit interne',
          'Comparaisons interlaboratoires',
          'Gestion des non-conformités',
          otherNeed,
          undecided,
        ],
      },
    ],
    notice:
      'NYXPERTISE HSE accompagne la préparation à l’accréditation ; la décision appartient au SEMAC ou à l’organisme compétent.',
  },
};

const additionalJourneys = [
  {
    slug: 'lean-management',
    heading: 'Quels sont vos besoins en Lean Management ?',
    messageLabel: 'Vos enjeux d’organisation et de performance',
    messagePlaceholder:
      'Décrivez les processus concernés, les difficultés rencontrées et les améliorations recherchées.',
  },
  {
    slug: 'environnement-qhse',
    heading: 'Quels sont vos enjeux environnementaux et QHSE ?',
    messageLabel: 'Vos activités et priorités QHSE',
    messagePlaceholder:
      'Précisez les sites concernés, les risques ou impacts identifiés et vos priorités en environnement, santé-sécurité ou qualité.',
  },
  {
    slug: 'marquage-ce',
    heading: 'Quel produit souhaitez-vous préparer au marquage CE ?',
    messageLabel: 'Votre produit et son usage prévu',
    messagePlaceholder:
      'Présentez le produit, sa destination, votre rôle dans sa mise sur le marché et les documents techniques disponibles.',
  },
  {
    slug: 'certification-produits',
    heading: 'Quels sont vos besoins en certification de produits ?',
    messageLabel: 'Votre produit et les exigences à satisfaire',
    messagePlaceholder:
      'Indiquez le produit, les marchés ou donneurs d’ordre concernés, le référentiel éventuel et les preuves de conformité disponibles.',
  },
];

for (const { slug, ...copy } of additionalJourneys) {
  const service = services.find((item) => item.slug === slug);
  if (!service) continue;
  heroJourneys[slug] = {
    ...copy,
    summary: service.description,
    stepLabel: 'Précisions',
    introduction: service.description,
    notice: service.note,
    questions: [
      {
        id: 'prestation',
        label: 'Prestation recherchée',
        placeholder: 'Choisissez une prestation',
        kind: 'select',
        required: true,
        options: [
          ...service.offerings.map((item) => item.title),
          otherNeed,
          undecided,
        ],
      },
    ],
  };
}

export function getHeroQuestions(
  journey: HeroJourney,
  answers: Record<string, string>,
) {
  return journey.questions.filter(
    (question) =>
      !question.when || answers[question.when.question] === question.when.value,
  );
}

/** The single standard named in the answers, or '' if there is none or several. */
export function heroStandard(
  serviceId: string,
  answers: Record<string, string>,
): string {
  const journey = heroJourneys[serviceId];
  if (!journey) return '';
  const text = getHeroQuestions(journey, answers)
    .map((question) => answers[question.id] ?? '')
    .join(' ');
  const found = standards.filter((item) => text.includes(item.code));
  return found.length === 1 ? (found[0]?.slug ?? '') : '';
}

/** Every answered question of the service, with the label the visitor saw. */
export function heroAnswers(
  serviceId: string,
  answers: Record<string, string>,
): InquiryDetail[] {
  const journey = heroJourneys[serviceId];
  if (!journey) throw new Error('Unknown hero service');
  return getHeroQuestions(journey, answers)
    .map(({ id, label }) => ({ label, value: answers[id]?.trim() ?? '' }))
    .filter(({ value }) => value);
}

export const heroServices = services.map((service) => ({
  id: service.slug,
  label: service.shortTitle,
  value: service.title,
  icon: service.icon,
  developing: service.number === '04',
}));
