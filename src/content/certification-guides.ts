/** Longer guide shown on the page of a standard. General information only: no
 * price, no promised duration, no client result. */
export type CertificationGuide = {
  reasons: { title: string; text: string; items: string[] };
  edition: { title: string; paragraphs: string[]; source: string; url: string };
  steps: {
    title: string;
    items: { title: string; text: string; href?: string }[];
  };
  documents: { title: string; text: string; items: string[] };
  effort: { title: string; text: string; items: string[]; note: string };
  mistakes: { title: string; items: { title: string; text: string }[] };
  faq: { question: string; answer: string }[];
};

export const certificationGuides: Partial<Record<string, CertificationGuide>> =
  {
    'iso-9001': {
      reasons: {
        title: 'Quand engager un projet ISO 9001 ?',
        text: 'La norme ISO 9001 s’applique à toutes les tailles d’entreprise et à tous les secteurs. Le projet a du sens lorsqu’il répond à un besoin concret :',
        items: [
          'un client ou un appel d’offres demande un système qualité certifié ;',
          'les mêmes réclamations ou les mêmes défauts reviennent ;',
          'l’entreprise grandit et les pratiques changent d’une équipe à l’autre ;',
          'la direction veut suivre la qualité avec des indicateurs fiables.',
        ],
      },
      edition: {
        title: 'ISO 9001:2026 : ce que la nouvelle édition change pour vous',
        paragraphs: [
          'La norme ISO 9001:2026 a été publiée le 16 septembre 2026. Elle remplace l’édition 2015, insiste davantage sur le rôle de la direction, la culture qualité et les responsabilités, et clarifie la prise en compte des risques et des opportunités.',
          'Si vous commencez votre projet, préparez-le directement avec l’édition 2026 : à partir du 31 mars 2028, les nouvelles certifications accréditées ne pourront plus suivre l’édition 2015. Si vous êtes déjà certifié selon l’édition 2015, la transition est prévue jusqu’au 30 septembre 2029. Confirmez votre calendrier avec votre organisme de certification.',
        ],
        source: 'Source : calendrier de transition de Global ACI (en anglais)',
        url: 'https://global-aci.org/en/news/global-aci-publishes-transition-requirements-for-iso-90012026/',
      },
      steps: {
        title: 'Les étapes d’un projet ISO 9001',
        items: [
          {
            title: 'Faire le point sur l’existant',
            text: 'Un diagnostic compare vos pratiques aux exigences de la norme et fait ressortir les écarts à traiter en premier.',
            href: '/services/conseil-accompagnement-iso/diagnostic-initial',
          },
          {
            title: 'Fixer le périmètre et les objectifs',
            text: 'Vous choisissez les sites, les produits et les services concernés, puis des objectifs qualité que l’on peut mesurer.',
          },
          {
            title: 'Organiser les processus',
            text: 'Chaque processus a un responsable, des étapes connues, des risques identifiés et des indicateurs utiles.',
            href: '/services/conseil-accompagnement-iso/systeme-management',
          },
          {
            title: 'Appliquer et garder des preuves',
            text: 'Les équipes travaillent avec les pratiques définies. Les enregistrements montrent que le système fonctionne au quotidien.',
          },
          {
            title: 'Vérifier avant l’évaluation',
            text: 'L’audit interne et la revue de direction permettent de corriger les écarts avant la venue de l’organisme de certification.',
            href: '/services/audit-certification/audit-interne',
          },
          {
            title: 'Passer l’audit de certification',
            text: 'Un organisme indépendant examine le système, puis prend sa décision. Le cabinet qui vous accompagne n’intervient pas dans cette décision.',
          },
        ],
      },
      documents: {
        title: 'Les documents et les preuves à préparer',
        text: 'ISO 9001 ne demande pas un nombre précis de procédures. Le volume dépend de votre taille et de la complexité de vos activités. Un auditeur s’appuie en général sur :',
        items: [
          'le périmètre du système et la politique qualité ;',
          'les objectifs qualité et le suivi des indicateurs ;',
          'la description des processus et de leurs responsables ;',
          'les preuves de compétence et de formation ;',
          'l’évaluation et le suivi des fournisseurs ;',
          'les réclamations, les non-conformités et les actions correctives ;',
          'les résultats des audits internes et de la revue de direction.',
        ],
      },
      effort: {
        title: 'Ce qui influence la durée et le coût',
        text: 'Il n’existe pas de durée ni de prix unique. Ces éléments font varier le projet :',
        items: [
          'le nombre de salariés, de sites et d’activités dans le périmètre ;',
          'les pratiques et les documents déjà en place ;',
          'la disponibilité de la direction et des responsables de processus ;',
          'les activités sous-traitées à maîtriser ;',
          'un autre système à intégrer, comme ISO 14001 ou ISO 45001.',
        ],
        note: 'Distinguez toujours deux budgets : l’accompagnement, qui prépare votre entreprise, et l’audit, facturé séparément par l’organisme de certification.',
      },
      mistakes: {
        title: 'Les erreurs qui ralentissent un projet',
        items: [
          {
            title: 'Écrire trop de documents.',
            text: 'Une procédure que personne n’utilise ne prouve rien. Mieux vaut un document court et appliqué.',
          },
          {
            title: 'Laisser le responsable qualité seul.',
            text: 'La direction et les responsables de processus doivent porter les objectifs et les décisions.',
          },
          {
            title: 'Faire l’audit interne au dernier moment.',
            text: 'Il faut du temps pour corriger les écarts et vérifier que les actions sont efficaces.',
          },
          {
            title: 'Suivre trop d’indicateurs.',
            text: 'Quelques mesures reliées aux objectifs aident plus qu’un long tableau peu consulté.',
          },
        ],
      },
      faq: [
        {
          question: 'La certification ISO 9001 est-elle obligatoire ?',
          answer:
            'Non, ISO 9001 est une norme volontaire. Un client, un donneur d’ordre ou un appel d’offres peut toutefois la demander.',
        },
        {
          question: 'Une petite entreprise peut-elle être certifiée ISO 9001 ?',
          answer:
            'Oui. L’application des exigences dépend de la taille et des activités de l’entreprise. Une petite structure peut avoir un système simple, à condition qu’il soit appliqué et suivi.',
        },
        {
          question: 'Combien de temps un certificat ISO 9001 est-il valable ?',
          answer:
            'Un cycle de certification dure généralement trois ans, avec des audits de surveillance entre deux renouvellements. L’organisme de certification précise le calendrier et les conditions.',
        },
      ],
    },
  };
