import fs from 'node:fs';
import path from 'node:path';
import { loadTs } from './extension-tools.mjs';
const { pageRoutes, technicalRoutes, apiRoutes } = loadTs(
  'src/config/routes.config.ts',
);
const decode = (value = '') =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
const clean = (value = '') =>
  decode(
    value
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim(),
  ).replace(/\|/g, '\\|');
const write = (name, value) =>
  fs.writeFileSync(path.join('docs', name), `${value}\n`);
const all = pageRoutes.map((page) => {
  const file = path.join(
    '.next/server/app',
    page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`,
  );
  const html = fs.readFileSync(file, 'utf8');
  return {
    ...page,
    h1: clean(html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1]),
    seoTitle: clean(html.match(/<title>(.*?)<\/title>/s)?.[1]),
    meta: clean(html.match(/<meta name="description" content="([^"]*)"/)?.[1]),
    canonical: decode(
      html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? '',
    ),
    links: [
      ...new Set(
        [...html.matchAll(/<a\s[^>]*href="(\/[^"?#]*)(?:[^\"]*)"/g)].map(
          (match) => match[1],
        ),
      ),
    ].filter(
      (href) =>
        ![
          '/',
          '/contact',
          '/mentions-legales',
          '/politique-confidentialite',
          '/politique-cookies',
          '/plan-du-site',
        ].includes(href),
    ),
  };
});
const requestPath = process.argv[2];
if (requestPath) {
  const request = fs.readFileSync(requestPath, 'utf8');
  const sections = request.slice(
    request.indexOf('# 4.'),
    request.indexOf('# 6.'),
  );
  const requested = [
    ...new Set(
      [...sections.matchAll(/^(?:POST )?(\/[a-z0-9/.\-]*)\s*$/gm)].map(
        (match) => match[1],
      ),
    ),
  ];
  const implemented = [
    ...pageRoutes.map((page) => page.path),
    ...technicalRoutes,
    ...apiRoutes,
  ];
  const missing = requested.filter((route) => !implemented.includes(route));
  const extra = implemented.filter((route) => !requested.includes(route));
  fs.writeFileSync(
    'docs/requested-routes.json',
    JSON.stringify({ requested, missing, extra }, null, 2),
  );
  if (missing.length || extra.length || requested.length !== 132)
    throw new Error(
      JSON.stringify({ requested: requested.length, missing, extra }),
    );
}
write(
  'ROUTES.md',
  `# Inventaire des routes\n\n65 pages existantes conservées + 62 nouvelles pages + 2 routes techniques = 129 routes hors API. Avec 3 API : **132 endpoints**. Les deux fichiers techniques existaient déjà dans le code ; ils sont classés dans les 64 nouvelles routes du périmètre demandé. L’icône /icon.svg et les fichiers statiques sont hors de ce périmètre.\n\nLe rapprochement automatisé avec les sections 4 et 5 de la demande est enregistré dans requested-routes.json. Aucun écart.\n\nL’indexation indiquée est la politique éditoriale. SITE_INDEXABLE=false bloque globalement l’indexation en prévisualisation.\n\n| URL | Nom | Catégorie | Origine | Template | Développement | Indexation après validation |\n|---|---|---|---|---|---|---|\n${all.map((page) => `| ${page.path} | ${clean(page.h1)} | ${page.category} | ${page.existing ? 'Existante' : 'Nouvelle'} | ${page.template} | Implémentée, générée au build | ${page.indexable ? 'Autorisée' : 'Noindex'} |`).join('\n')}\n${technicalRoutes.map((route) => `| ${route} | Fichier technique | Technique | Déjà présent, demandé dans la nouvelle liste | MetadataRoute | Implémenté | Selon environnement |`).join('\n')}\n${apiRoutes.map((route) => `| POST ${route} | Réception des demandes | API | ${route.includes('demo') ? 'Nouvelle' : 'Existante'} | handleInquiry | Implémentée, envoi selon configuration | Hors sitemap |`).join('\n')}`,
);
write(
  'SEO-MAPPING.md',
  `# Mapping SEO issu du HTML de production\n\nLes H1, titres et descriptions ci-dessous sont extraits du build réel, pas déduits du nom des routes. Les URL canoniques reproduisent l’environnement du build ; en production définir SITE_URL=https://nyxpertisehse.com puis reconstruire. Les liens recensés peuvent inclure la navigation commune.\n\n| URL | H1 | SEO Title | Meta description | Mot-clé principal | Secondaires | Intention | Liens internes | CTA | Canonical | Indexation |\n|---|---|---|---|---|---|---|---|---|---|---|\n${all.map((page) => `| ${page.path} | ${page.h1} | ${page.seoTitle} | ${page.meta} | ${clean(page.title)} | Maroc, ${clean(page.category)} | ${page.path.includes('formation') ? 'Programme et compétences' : page.path.includes('/certifications/') ? 'Évaluation indépendante' : page.path.includes('demande') ? 'Prise de contact' : 'Information et qualification du besoin'} | ${page.links.join(', ')} | ${page.path.includes('inspection') ? 'Demander des informations' : page.path.includes('legalnyx') ? 'Demander une démonstration' : 'Contacter un expert / demander un devis'} | ${page.canonical} | ${page.indexable ? 'Autorisée sous SITE_INDEXABLE=true' : 'Noindex'} |`).join('\n')}`,
);
write(
  'ARCHITECTURE.md',
  `# Architecture de l’extension\n\n## Socle conservé\n\nNext.js 16.5.1 App Router, React 19.3.1, TypeScript strict, Tailwind CSS 4 et CSS existant, Zod 4, Lucide, Vitest 5 et Playwright 1.66. Node 24 / npm 11. Aucun CMS, compte, SaaS ou base de données ajouté.\n\nLes modifications préexistantes dans le workspace ont été conservées. La hero d’accueil conserve son rendu ; seul le contexte invisible transmis par son formulaire a été complété. Logo, coordonnées et typographie sont conservés.\n\n## Données et présentation\n\n- src/content/services.ts : catégories et prestations historiques, complétées par service-extensions.ts.\n- service-extensions.ts : nouvelles offres, sujets, livrables proposés et publics.\n- service-details.ts : détails historiques, méthodes et FAQ ; validation de la complétude.\n- extended-pages.ts : entreprise, partenaires, certification, WORLDLEX, guides, documents et cookies.\n- locations.ts : sept zones, besoins différenciés, noindex en attente de validation locale.\n- sector-links.ts : risques et référentiels par secteur ; faq.ts : recherche et catégories.\n- src/config/routes.config.ts : registre typé de 127 pages, 2 routes techniques et 3 API.\n- OfferingDetail : variante conseil/audit/veille, formation et inspection en développement.\n- EditorialPage, RelatedLinks, FaqList, FaqDirectory : composants réutilisables ; PageHero et Breadcrumbs étendus.\n\n## Routage\n\nLes routes existantes restent en place. Les offres utilisent /services/[category]/[slug], les secteurs /secteurs/[slug], les villes /zones-intervention/[ville]. generateStaticParams et dynamicParams=false limitent les slugs autorisés ; notFound protège la résolution des données. Les quelques pages éditoriales ont des entrées App Router dédiées. Les pages publiques sont prérendues ; les trois API restent exécutées sur le serveur Node.\n\n## Interactions et limites\n\nNavigation details/summary, Escape, retour du focus et accordéons mobiles. FAQ filtrable, formulaires sous Suspense pour conserver le prérendu. Aucun stockage local de données personnelles. Le limiteur est en mémoire par instance : pour une infrastructure distribuée, configurer une protection partagée au proxy/hébergeur avant production.\n\n## Maintenance\n\nModifier les contenus typés, vérifier les routes dans le registre, puis lancer les contrôles. node scripts/document-extension.mjs régénère les inventaires à partir du dernier build. Les documents historiques ne sont pas écrasés.`,
);
write(
  'SEO-STRATEGY.md',
  `# Stratégie SEO\n\n## Intentions et domaine\n\nConfigurer SITE_URL=https://nyxpertisehse.com en production. SITE_INDEXABLE reste false en prévisualisation. Les pages de certification expliquent le périmètre et l’évaluation indépendante ; les pages d’accompagnement traitent la mise en place ; les pages de formation traitent les compétences et le programme. Les H1, titres, descriptions et canonical sont distincts. Aucune année de norme ni clause précise n’est annoncée sans validation.\n\n## Indexation\n\nSitemap issu du registre des pages indexables, sans API, paramètres ni lastmod artificiel. Les sept pages locales restent noindex jusqu’à validation de leur contenu local, la demande de démonstration et les trois pages légales sont noindex. En prévisualisation le sitemap est vide et robots interdit l’exploration. L’activation en production nécessite un rebuild.\n\n## Maillage et données structurées\n\nParents vers enfants, prestations liées, certification vers accompagnement/formation/audits/LL-C, secteurs vers normes adaptées, articles vers prestations et villes vers secteurs. Plan HTML complet. Organization et WebSite ont des @id communs ; BreadcrumbList, Service, Course, Article, AboutPage et FAQPage correspondent au contenu visible. Pas de LocalBusiness supplémentaire, avis, prix ou accréditation inventés. L’inspection en développement n’annonce pas un Service immédiatement disponible.\n\n## Références consultées\n\n- [ISO — normes de systèmes de management](https://www.iso.org/management-system-standards.html) : domaines généraux des référentiels, sans reproduction de clauses.\n- [ISO — ISO/IEC 17020](https://www.iso.org/standard/17020?browse=ics) : compétence, impartialité et fonctionnement des organismes d’inspection.\n- [CNDP — conformité des sites web](https://www.cndp.ma/conformite-des-sites-web/) : vérifier information, consentement, formalités et prestataires avant mise en ligne.\n- [Ministère de l’Industrie — Tanger Automotive City](https://industrial-estate.gov.ma/fiche-zone.php?area=0&id=226&lang=fr&nature_offer=-1) : contexte de la page Tanger. Les autres pages locales ne publient pas de chiffres économiques ou d’adresses non vérifiés.\n\n## Performance\n\nImages locales via next/image, dimensions explicites ou conteneurs fill et sizes, image hero prioritaire, police locale avec display swap. Les contenus et leurs templates restent côté serveur ; seuls les formulaires, la recherche FAQ et la navigation sont interactifs. Aucune dépendance supplémentaire. Aucun score Lighthouse ni résultat Core Web Vitals terrain n’est annoncé sans mesure. Les objectifs métier restent à vérifier en production.`,
);
write(
  'API.md',
  `# API des demandes\n\n## Méthodes\n\nPOST /api/contact, POST /api/devis, POST /api/demande-demo. GET retourne 405. Corps JSON, maximum 16 384 octets contrôlé sur le flux même sans Content-Length ; réponse Cache-Control: no-store.\n\n## Champs\n\n| Champ | Validation |\n|---|---|\n| name | Requis, 2–120 caractères |\n| company | Requis, 2–160 caractères |\n| email | Requis, email valide, maximum 254 |\n| phone | Facultatif, caractères téléphoniques et 7–15 chiffres si renseigné |\n| role, city | Facultatifs, maximum 120 |\n| sector | Facultatif, maximum 160 |\n| service | Facultatif, maximum 200 ; LEGANYX imposé par l’API démo |\n| standard | Vide ou identifiant d’une norme déclarée |\n| source | Chemin local sans hôte, query ou fragment, maximum 300 |\n| requestType | contact, devis, demo, information-inspection, programme-formation |\n| need | Vide ou une des quatre priorités de conformité ; requis pour démo |\n| message | Requis, 20–6000 caractères |\n| consent | true obligatoire, case non précochée |\n\nLes champs facultatifs absents sont normalisés pour préserver les anciens clients. Les paramètres de présélection sont validés par liste déclarée côté formulaire. Le contexte ne constitue jamais une autorisation d’accès.\n\n## Exemple\n\n\`\`\`json\n${JSON.stringify({ name: 'Test Person', company: 'Test Company', email: 'test@example.com', phone: '+212600000000', role: 'Responsable HSE', city: 'Tanger', sector: 'automobile', source: '/solutions/leganyx/demande-demo', need: 'Registres de conformité', message: 'Nous souhaitons étudier la gestion de nos registres.', consent: true }, null, 2)}\n\`\`\`\n\nSuccès réel après acceptation par le fournisseur : 200, {"ok":true}. Échec : {"ok":false}. Codes : 400 validation/JSON/démo sans besoin, 403 origine étrangère, 413 taille excessive, 415 type de contenu, 429 limitation (Retry-After: 600), 503 fournisseur indisponible/configuration absente. Le 200 signifie que le fournisseur a accepté la transmission, pas que le destinataire a lu l’email.\n\n## Protection et livraison\n\nContrôle Origin, JSON obligatoire, validation Zod frontend et backend, blocage des soumissions concurrentes, validation de réponse {ok:true} côté client, délai fournisseur 10 secondes, message texte sans injection HTML et sujet normalisé. Les saisies restent présentes en cas d’échec et sont réinitialisées après succès réel. Aucun secret n’est envoyé au navigateur.\n\nLimitation 5 demandes par 10 minutes et par empreinte réseau, partagée entre les endpoints sur une même instance. Le proxy doit écraser les en-têtes IP ; installer une limitation partagée ou WAF pour plusieurs instances. Cette protection applicative ne remplace pas les limites de taille et débit du proxy.\n\n## Configuration\n\nSMTP_USER et SMTP_PASSWORD sont nécessaires (mot de passe d’application pour Gmail). CONTACT_TO_EMAIL est facultative (SMTP_USER par défaut), comme SMTP_HOST et SMTP_PORT (smtp.gmail.com et 465 par défaut). SITE_URL définit l’origine. LEGALNYX_URL est facultative. Sans identifiants SMTP, les formulaires répondent 503, sans faux succès. Les tests utilisent des mocks et des données fictives et n’expédient pas de demandes commerciales.`,
);
write(
  'BUSINESS-VALIDATION.md',
  `# Informations à valider avant publication\n\n- Identité juridique, forme sociale, immatriculations, responsable de publication et hébergeur. Aucun numéro n’a été inventé.\n- Responsable de traitement, destinataires, durées, sous-traitance du prestataire de messagerie, transferts éventuels et formalités CNDP. Les pages légales restent préparatoires et noindex.\n- Coordonnées reprises du projet : Hassani Mohammed, Auditeur Senior, M.hassani@nyxpertise.com, deux téléphones et adresse Casablanca. Confirmer leur publication et leur exactitude.\n- Aucune photo nominative d’équipe n’était disponible. Seul l’interlocuteur existant est présenté, avec un monogramme ; les photos générales restent des illustrations. Autres personnes, fonctions, qualifications et profils LinkedIn à fournir.\n- LL-C Certification : représentation, référentiels, périmètres, conditions des audits, logos et usages de marques à confirmer. Les décisions restent sous sa responsabilité, sans garantie d’obtention.\n- WORLDLEX : modalités contractuelles, contenu et fréquence de veille, accès et logos autorisés.\n- LEGANYX : fonctionnalités opérationnelles, intégrations, captures réelles, modalités de démonstration et URL d’accès. Les visuels restent des maquettes identifiées ; aucune fonction contractuelle n’est promise.\n- Inspection : activité en développement. Périmètre, compétences, moyens, autorisations et accréditations doivent être prouvés avant d’annoncer une disponibilité. Les demandes sont qualifiées comme informations.\n- Prestations et formations : valider les programmes proposés, prérequis, livrables, évaluations, modalités, disponibilité et compétences intervenantes ; aucun prix, calendrier, durée ou certificat de personne non confirmé. Versions BRCGS/IFS/FSSC et référentiels exacts à confirmer selon le projet.\n- Villes : valider modalités d’intervention et contexte local avant levée du noindex. Aucune nouvelle agence ni fausse adresse annoncée.\n- Documents : aucune brochure réelle fournie. Le lien fonctionnel de demande remplace le téléchargement.\n- Vérifier les droits des photographies existantes et l’autorisation du logo avant publication. Aucun nouveau média externe n’a été ajouté.\n- Configurer les identifiants SMTP et effectuer un envoi réel contrôlé avec l’accord du client. Définir la protection partagée en fonction de l’hébergement.\n- Vérifier les services éventuellement ajoutés par l’hébergeur : le code ne charge aucun traceur optionnel. Un gestionnaire de consentement deviendra nécessaire si de tels traceurs sont ajoutés.\n\nRéférences de vérification : [CNDP](https://www.cndp.ma/conformite-des-sites-web/), [ISO](https://www.iso.org/management-system-standards.html). Aucune activation de l’indexation ni aucun déploiement de production n’est effectué automatiquement.`,
);
const subjects = [
  [
    'Comment obtenir la certification ISO 9001 au Maroc ?',
    'certification-iso-9001-maroc',
    'Certification ISO 9001 Maroc',
    'iso-9001',
    'Définir le périmètre|Préparer le système|Faire évaluer le système',
  ],
  [
    'Les étapes de mise en place de la norme ISO 45001',
    'etapes-mise-en-place-iso-45001',
    'Accompagnement ISO 45001 Maroc',
    'iso-45001',
    'Identifier les situations de travail|Associer les équipes|Suivre la prévention',
  ],
  [
    'Comment préparer un audit interne ISO ?',
    'preparer-audit-interne-iso',
    'Audit interne ISO Maroc',
    'audit-interne',
    'Définir les critères|Préparer les entretiens|Restituer les constats',
  ],
  [
    'Comment réaliser une analyse des écarts ISO ?',
    'analyse-ecarts-iso',
    'Diagnostic ISO Maroc',
    'diagnostic-initial',
    'Décrire les pratiques|Comparer au référentiel|Prioriser les écarts',
  ],
  [
    'Pourquoi mettre en place une veille réglementaire HSE ?',
    'pourquoi-veille-reglementaire-hse',
    'Veille réglementaire HSE Maroc',
    'veille-hse',
    'Définir le besoin|Qualifier les sources|Organiser les suites',
  ],
  [
    'Comment construire un registre des exigences légales ?',
    'construire-registre-exigences-legales',
    'Registre exigences légales Maroc',
    'registre-exigences-legales',
    'Définir le périmètre|Analyser l’applicabilité|Actualiser le registre',
  ],
  [
    'Comment préparer un audit fournisseur ?',
    'preparer-audit-fournisseur',
    'Audit fournisseur Maroc',
    'audit-fournisseur',
    'Définir les critères d’achat|Préparer les preuves|Suivre les écarts',
  ],
  [
    'ISO 22000 et HACCP, quelles différences ?',
    'iso-22000-haccp-differences',
    'ISO 22000 HACCP Maroc',
    'iso-22000',
    'Situer les deux démarches|Relier dangers et système|Former les équipes',
  ],
  [
    'Comment améliorer la performance environnementale avec ISO 14001 ?',
    'performance-environnementale-iso-14001',
    'ISO 14001 Maroc',
    'iso-14001',
    'Identifier les impacts|Construire les objectifs|Suivre les indicateurs',
  ],
  [
    'Les enjeux de la sécurité de l’information avec ISO 27001',
    'enjeux-securite-information-iso-27001',
    'ISO 27001 Maroc',
    'iso-27001',
    'Définir le périmètre|Apprécier les risques|Organiser le traitement',
  ],
  [
    'Comment préparer son entreprise à un audit de certification ?',
    'preparer-entreprise-audit-certification',
    'Préparation audit certification Maroc',
    'preparation-certification',
    'Examiner la maturité|Rassembler les preuves|Préparer les équipes',
  ],
  [
    'Comment gérer les non-conformités après un audit ?',
    'gerer-non-conformites-apres-audit',
    'Gestion non-conformités audit',
    'gestion-non-conformites',
    'Qualifier les constats|Analyser les causes|Vérifier l’efficacité',
  ],
  [
    'Comprendre les principes de la norme ISO/IEC 17020',
    'principes-iso-17020',
    'ISO 17020 Maroc',
    'iso-17020',
    'Situer l’inspection|Compétence et impartialité|Distinguer accréditation et certification',
  ],
  [
    'Comment digitaliser la gestion de la conformité réglementaire ?',
    'digitaliser-conformite-reglementaire',
    'Logiciel conformité réglementaire Maroc',
    'pilotage-digital',
    'Définir les données|Attribuer les responsabilités|Évaluer les usages disponibles',
  ],
  [
    'Comment choisir une formation d’auditeur interne ?',
    'choisir-formation-auditeur-interne',
    'Formation auditeur interne Maroc',
    'auditeur-interne',
    'Qualifier le public|Comparer les objectifs|Préparer le transfert au poste',
  ],
];
const { services } = loadTs('src/content/services.ts');
write(
  'CONTENT-STRATEGY.md',
  `# Calendrier éditorial proposé\n\nQuinze créneaux successifs après validation métier, sans dates commerciales promises. Tous les sujets ci-dessous sont des brouillons non publiés. L’architecture articles.ts conserve les trois articles existants ; ajouter un article complet et vérifié avant d’ajouter son slug au registre.\n\n${subjects
    .map(([title, slug, keyword, offeringSlug, headings], index) => {
      const links = services.flatMap((service) =>
        service.offerings
          .filter((offering) => offering.slug === offeringSlug)
          .map((offering) => `/services/${service.slug}/${offering.slug}`),
      );
      return `## Créneau ${index + 1} — ${title}\n\n- Slug proposé : /actualites/${slug}\n- Mot-clé : ${keyword}\n- Intention : ${index === 0 || index === 10 ? 'Préparer un projet de certification et comprendre l’évaluation indépendante' : 'Comprendre une démarche et préparer sa mise en pratique'}\n- Plan H2 : ${headings.split('|').join(' ; ')}\n- H3 dans chaque partie : questions à se poser ; preuves ou supports à préparer ; limites et points de vigilance.\n- Prestations associées : ${links.join(', ')}\n- CTA : ${offeringSlug === 'pilotage-digital' ? 'Demander une démonstration LEGANYX' : 'Échanger sur le périmètre de votre projet'}\n- Sources à vérifier avant rédaction : ${[4, 5, 13].includes(index) ? 'sources officielles marocaines et CNDP selon le sujet, validation WORLDLEX/LEGANYX' : 'catalogue ISO et référentiel officiel concerné, documentation métier autorisée, validation du responsable technique'}.\n- Statut : plan uniquement, non publié.\n`;
    })
    .join('\n')}`,
);
const readmeMarker = '<!-- EXTENSION-DOCS -->';
let readme = fs.readFileSync('README.md', 'utf8');
if (!readme.includes(readmeMarker)) {
  readme += `\n\n${readmeMarker}\n\n## Extension du site\n\nL’extension conserve les 65 pages existantes et porte le périmètre à 132 endpoints : 127 pages HTML, robots.txt, sitemap.xml et 3 API. Voir [architecture](docs/ARCHITECTURE.md), [routes](docs/ROUTES.md), [mapping SEO](docs/SEO-MAPPING.md), [API](docs/API.md), [validations métier](docs/BUSINESS-VALIDATION.md) et [rapport de tests](docs/TEST-REPORT.md).\n\nNode 24 / npm 11. Installation : npm ci. Développement : npm run dev. Vérifications : npm run lint, npm run typecheck, npm test. Production locale : npm run build puis npm start. Tests navigateur : npm run test:e2e après le build (Chromium doit être installé ; PLAYWRIGHT_BROWSERS_PATH peut viser .playwright).\n\nCopier .env.example vers .env.local, configurer les variables SMTP pour l’envoi réel. Sans fournisseur configuré les formulaires répondent 503. Pour la production validée : SITE_URL=https://nyxpertisehse.com et SITE_INDEXABLE=true, puis reconstruire. Les pages locales et légales conservent leur noindex propre. Aucun déploiement automatique.\n\nRégénérer les documents : node scripts/document-extension.mjs après un build. La checklist de reprise est dans IMPLEMENTATION-STATUS.md.\n`;
  fs.writeFileSync('README.md', readme);
}
console.log(
  JSON.stringify({
    pages: all.length,
    existing: all.filter((page) => page.existing).length,
    newPages: all.filter((page) => !page.existing).length,
    technical: technicalRoutes.length,
    api: apiRoutes.length,
    total: all.length + technicalRoutes.length + apiRoutes.length,
  }),
);
