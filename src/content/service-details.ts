import { extensionRecords } from './service-extensions';
import type { Offering, Service } from './services';
import { laboratoryMethod } from './new-activities';
import { offeringCopy, trainingPractices } from './editorial-offerings';

const existingTopics: Record<string, [string, string]> = {
  'diagnostic-initial': [
    'Pratiques existantes|Écarts au référentiel|Priorités du projet',
    'Rapport de diagnostic|Matrice des écarts|Feuille de route',
  ],
  'systeme-management': [
    'Périmètre du système|Rôles et processus|Déploiement opérationnel',
    'Architecture du système|Fiches de responsabilités|Plan de déploiement',
  ],
  'management-risques': [
    'Contexte de l’organisation|Critères de risque|Plans de traitement',
    'Cartographie des risques|Matrice de priorisation|Plan de traitement',
  ],
  'preparation-certification': [
    'Maturité du système|Disponibilité des preuves|Préparation des équipes',
    'Bilan de préparation|Liste des preuves|Plan de traitement des écarts',
  ],
  'amelioration-continue': [
    'Opportunités de progrès|Causes des difficultés|Mesure de l’efficacité',
    'Portefeuille d’améliorations|Plan d’action|Tableau de suivi des résultats',
  ],
  'audit-interne': [
    'Programme d’audit|Pratiques et preuves|Suivi des écarts internes',
    'Plan d’audit interne|Rapport de constats|Synthèse pour la direction',
  ],
  'audit-fournisseur': [
    'Critères de sélection|Maîtrise des activités sous-traitées|Évaluation du risque fournisseur',
    'Grille fournisseur|Rapport d’évaluation|Recommandations de suivi',
  ],
  'audit-blanc': [
    'Simulation d’audit|Traçabilité des preuves|Écarts avant évaluation externe',
    'Plan de simulation|Rapport d’audit à blanc|Priorités de préparation',
  ],
  'audit-hse': [
    'Conditions de travail|Aspects environnementaux|Maîtrise opérationnelle HSE',
    'Rapport HSE|Constats de terrain|Plan de progrès proposé',
  ],
  'audit-securite-alimentaire': [
    'Maîtrise des dangers alimentaires|Pratiques d’hygiène|Traçabilité des denrées',
    'Plan d’audit alimentaire|Rapport de constats|Priorités de maîtrise',
  ],
  'systemes-management-iso': [
    'Principes des systèmes ISO|Approche processus|Déploiement des exigences',
    'Programme multi-référentiels|Exercices processus|Supports pédagogiques',
  ],
  'auditeur-interne': [
    'Préparation du plan d’audit|Entretien et observation|Restitution des constats',
    'Programme auditeur|Grille d’entretien|Cas pratique de restitution',
  ],
  'securite-alimentaire-haccp': [
    'Dangers alimentaires|Logique HACCP|Surveillance des mesures de maîtrise',
    'Programme HACCP|Étude de cas dangers|Supports pédagogiques',
  ],
  'prevention-risques-hse': [
    'Dangers au travail|Mesures de prévention|Sensibilisation des équipes',
    'Programme prévention HSE|Exercice de terrain|Supports de sensibilisation',
  ],
  'conformite-reglementaire': [
    'Organisation de la veille|Registre des exigences|Évaluation de la conformité',
    'Programme conformité|Exercice de registre|Supports pédagogiques',
  ],
  'equipements-travail': [
    'Inventaire du parc|Usages et conditions de travail|Historique des vérifications',
    'Qualification du besoin|Liste des documents techniques|Périmètre à examiner',
  ],
  'installations-industrielles': [
    'Description de l’installation|Conditions d’exploitation|Interfaces entre équipements',
    'Fiche de périmètre|Données techniques à réunir|Conditions à confirmer',
  ],
  'installations-electriques': [
    'Périmètre électrique|Accès et conditions de sécurité|Dossier technique disponible',
    'Inventaire des installations|Liste documentaire|Qualification de la demande',
  ],
  'equipements-pression': [
    'Identification des équipements|Conditions de service|Historique technique',
    'Fiche des équipements|Documents à réunir|Périmètre à confirmer',
  ],
  'veille-hse': [
    'Périmètre HSE|Sources de veille|Diffusion des informations',
    'Profil de veille|Circuit de diffusion|Trame de suivi',
  ],
  'registre-exigences-legales': [
    'Exigences identifiées|Applicabilité aux activités|Responsabilités de mise à jour',
    'Structure du registre|Matrice d’applicabilité|Règles d’actualisation',
  ],
  'evaluation-conformite': [
    'Critères d’évaluation|Collecte des preuves|Qualification des écarts',
    'Grille d’évaluation|État de conformité|Priorités d’action',
  ],
  'pilotage-digital': [
    'Organisation des données|Attribution des responsabilités|Suivi des obligations',
    'Analyse du besoin digital|Structure de suivi|Proposition de périmètre LEGANYX',
  ],
};

export const inspectionNotice =
  'NYXPERTISE HSE développe une activité d’inspection technique structurée conformément aux exigences de la norme ISO/IEC 17020. Les prestations proposées dépendront du périmètre technique retenu et des autorisations ou accréditations applicables.';

export function serviceDetails(service: Service, offering: Offering) {
  const copy = offeringCopy[service.slug]?.[offering.slug];
  if (!copy)
    throw new Error(`Texte métier manquant : ${service.slug}/${offering.slug}`);
  const record = extensionRecords[service.slug]?.find(
    ([slug]) => slug === offering.slug,
  );
  const fallback = existingTopics[offering.slug];
  if (!record && !fallback)
    throw new Error(`Contenu manquant : ${service.slug}/${offering.slug}`);
  const triple = (value: string | undefined): [string, string, string] => {
    const items = value?.split('|');
    if (!items || items.length !== 3)
      throw new Error(`Trois éléments requis : ${offering.slug}`);
    return items as [string, string, string];
  };
  const topics = triple(record?.[3] ?? fallback?.[0]);
  const deliverables = triple(record?.[4] ?? fallback?.[1]);
  const training = service.number === '03';
  const trainingCases: Record<
    string,
    { prerequisites: string; practice: string }
  > = {
    'iso-17025': {
      prerequisites:
        'Une connaissance des activités d’essais ou d’étalonnage facilite les échanges. Le niveau et les besoins des participants sont examinés avant la session.',
      practice:
        'Exercices sur les enregistrements d’un laboratoire, analyse d’un écart technique et simulation d’entretien d’audit à partir d’une situation professionnelle.',
    },
    metrologie: {
      prerequisites:
        'Des notions de mesure et une connaissance des équipements utilisés sont recommandées. Le programme est ajusté au niveau réel du groupe.',
      practice:
        'Exploitation d’un résultat d’étalonnage, construction d’une fiche de suivi et discussion d’une décision technique à partir de données d’exercice.',
    },
    'gestion-non-conformites': {
      prerequisites:
        'Une connaissance des processus de l’entreprise ou des activités techniques constitue un point de départ utile. Aucun titre préalable non confirmé n’est exigé.',
      practice:
        'Formulation d’un constat, atelier d’analyse des causes et simulation de revue d’action corrective sur un cas de production ou de laboratoire.',
    },
  };
  const inspection = service.number === '04';
  const audience =
    record?.[5] ??
    (training
      ? 'Responsables métiers, équipes qualité et HSE, collaborateurs concernés par le programme'
      : inspection
        ? 'Exploitants, responsables techniques, maintenance et HSE'
        : 'Directions, responsables qualité, HSE et pilotes des activités concernées');
  const steps =
    service.slug === 'expertise-laboratoires'
      ? laboratoryMethod.map((step) => [step.title, step.text])
      : training
        ? [
            [
              'Qualifier les attentes',
              `Préciser le niveau des participants et les situations rencontrées sur le thème « ${topics[0].toLowerCase()} ».`,
            ],
            [
              'Construire le programme',
              `Articuler les séquences autour des thèmes suivants : ${topics.join(', ').toLowerCase()}. Les cas sont adaptés au public.`,
            ],
            [
              'Mettre en pratique',
              'Associer apports, échanges et exercices. Le format et les modalités d’évaluation sont définis dans la proposition.',
            ],
            [
              'Préparer le transfert',
              'Identifier les actions que les participants pourront reprendre dans leur poste et les besoins complémentaires.',
            ],
          ]
        : inspection
          ? [
              [
                'Décrire le besoin',
                `Rassembler les informations sur le thème « ${topics[0].toLowerCase()} ».`,
              ],
              [
                'Examiner le périmètre',
                `Étudier les points suivants : ${topics.slice(1).join(', ').toLowerCase()}, ainsi que les critères techniques de la demande.`,
              ],
              [
                'Vérifier les conditions',
                'Examiner les compétences, les moyens et les autorisations ou accréditations applicables avant toute proposition.',
              ],
              [
                'Répondre sur la faisabilité',
                'Confirmer uniquement les prestations effectivement disponibles. La demande ne vaut ni commande ni réservation d’un contrôle.',
              ],
            ]
          : [
              [
                'Cadrer la mission',
                `Définir les sites, les interlocuteurs et les objectifs liés au thème « ${topics[0].toLowerCase()} ».`,
              ],
              [
                'Examiner les pratiques',
                `Croiser les documents, les entretiens et les observations sur le thème « ${topics[1].toLowerCase()} ».`,
              ],
              [
                'Construire les actions',
                `Travailler avec les équipes sur le thème « ${topics[2].toLowerCase()} » et attribuer les responsabilités.`,
              ],
              [
                'Restituer et suivre',
                `Présenter le livrable « ${deliverables[0].toLowerCase()} », convenir des suites et des modalités de suivi.`,
              ],
            ];
  return {
    introduction: copy[0].split(/(?<=\.)\s+/)[0],
    context:
      copy[0]
        .split(/(?<=\.)\s+/)
        .slice(1)
        .join(' ') || offering.description,
    benefit: copy[2],
    topics,
    deliverables,
    audience,
    steps: steps.map(([title, text], index) => {
      const position =
        service.slug === 'expertise-laboratoires'
          ? [0, undefined, 1, undefined, 2, 3][index]
          : index;
      return [
        title,
        position === undefined ? text : copy[1].split('|')[position],
      ];
    }),
    training,
    trainingContent: training
      ? {
          prerequisites:
            trainingCases[offering.slug]?.prerequisites ??
            'Le niveau de départ et les situations professionnelles des participants sont examinés pour définir les prérequis du programme.',
          practice: trainingPractices[offering.slug],
        }
      : undefined,
    inspection,
    faq: [
      {
        question: `À qui s’adresse la prestation « ${offering.title} » ?`,
        answer: `${audience}. Le périmètre est adapté à la taille de l’entreprise et aux activités concernées, après un premier échange.`,
      },
      {
        question: training
          ? 'Comment le programme est-il adapté ?'
          : inspection
            ? 'Cette prestation est-elle immédiatement disponible ?'
            : `Comment préparer la prestation « ${offering.title} » ?`,
        answer: training
          ? `Le programme tient compte du niveau des participants et des thèmes suivants : ${topics.join(', ').toLowerCase()}. Dates, durée, prérequis et modalités d’évaluation sont confirmés dans la proposition ; aucune certification de personne n’est annoncée.`
          : inspection
            ? inspectionNotice
            : `Préparez les informations sur vos activités, vos attentes et les documents relatifs au thème « ${topics[0].toLowerCase()} ». Les livrables et les limites de l’intervention sont fixés dans la proposition.`,
      },
      {
        question: 'Comment obtenir une proposition adaptée ?',
        answer: `Utilisez le formulaire ci-dessous en précisant vos sites et votre besoin. ${inspection ? 'Votre demande sera traitée comme une demande d’informations.' : 'Le calendrier, les modalités et le budget sont étudiés après qualification ; aucun résultat de certification n’est garanti.'}`,
      },
    ],
  };
}
