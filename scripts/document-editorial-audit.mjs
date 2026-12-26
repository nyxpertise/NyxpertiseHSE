import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { loadTs } from './extension-tools.mjs';
const folder = 'docs/editorial';
fs.mkdirSync(folder, { recursive: true });
const decisions = JSON.parse(
  fs.readFileSync(`${folder}/source-decisions.json`),
);
const legacy = JSON.parse(
  fs.readFileSync('.playwright/editorial-sources/legacy.json'),
);
const { pageRoutes, draftRoutes, technicalRoutes, apiRoutes } = loadTs(
  'src/config/routes.config.ts',
);
const { services } = loadTs('src/content/services.ts');
const { offeringCopy } = loadTs('src/content/editorial-offerings.ts');
const { editorialPages } = loadTs('src/content/extended-pages.ts');
const known = new Set(pageRoutes.map((p) => p.path));
const rows = [];
const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
function destinations(text, base) {
  const t = norm(text),
    targets = new Set([base]);
  for (const match of t.matchAll(
    /iso(?:\/iec)?[\s-]*(9001|14001|45001|27001|22000|50001|37001|13485|17020|17025|22301|37301)/g,
  )) {
    const code = `iso-${match[1]}`;
    const prefix = /formation/.test(base)
      ? '/services/formation-professionnelle/'
      : /certifications/.test(base)
        ? '/certifications/'
        : '/services/conseil-accompagnement-iso/';
    const target = prefix + code;
    if (known.has(target)) targets.add(target);
  }
  const terms = [
    ['cartograph', 'conseil-accompagnement-iso/cartographie-processus'],
    ['document', 'conseil-accompagnement-iso/documentation'],
    ['indicateur', 'conseil-accompagnement-iso/indicateurs-performance'],
    ['non-conform', 'conseil-accompagnement-iso/gestion-non-conformites'],
    ['audit interne', 'audit-certification/audit-interne'],
    ['fournisseur', 'audit-certification/audit-fournisseur'],
    ['seconde partie', 'audit-certification/audit-seconde-partie'],
    ['audit a blanc', 'audit-certification/audit-blanc'],
    ['haccp', 'formation-professionnelle/securite-alimentaire-haccp'],
    ['brc', 'formation-professionnelle/brcgs'],
    ['fssc', 'formation-professionnelle/fssc-22000'],
    ['registre', 'veille-reglementaire-conformite/registre-exigences-legales'],
    ['textes', 'veille-reglementaire-conformite/textes-reglementaires'],
    ['levage', 'inspection-controle-reglementaire/appareils-levage'],
    ['pression', 'inspection-controle-reglementaire/equipements-pression'],
    [
      'electrique',
      'inspection-controle-reglementaire/installations-electriques',
    ],
    [
      'equipements de travail',
      'inspection-controle-reglementaire/equipements-travail',
    ],
    ['metrologie', 'expertise-laboratoires/metrologie'],
    ['incertitude', 'expertise-laboratoires/incertitudes-mesure'],
    ['comparaison', 'expertise-laboratoires/comparaisons-interlaboratoires'],
    ['semac', 'expertise-laboratoires/accreditation-semac'],
  ];
  for (const [term, suffix] of terms)
    if (t.includes(term)) targets.add('/services/' + suffix);
  if (t.includes('legalnyx')) targets.add('/solutions/leganyx');
  if (t.includes('worldlexnet')) targets.add('/solutions/worldlexnet');
  else if (t.includes('worldlex')) targets.add('/solutions/worldlex');
  return [...targets].filter((r) => known.has(r));
}
function add(
  source,
  location,
  information,
  targets,
  status,
  reason,
  before = 'Partiellement',
) {
  if (!targets.length)
    throw new Error(`Destination absente : ${source} ${location}`);
  rows.push({
    id: `U${String(rows.length + 1).padStart(4, '0')}`,
    source,
    location,
    information,
    targets,
    before,
    action:
      status === 'Intégrée'
        ? 'Conserver / enrichir'
        : status === 'Classée'
          ? 'Fusionner / classer'
          : 'Valider',
    status,
    reason,
  });
}
// P1 : chaque ligne de substance, avec localisation stable dans l’annexe fournie.
const readme = fs.readFileSync('README.md', 'utf8').split(/\r?\n/);
let base = '/a-propos',
  section = 'Présentation générale';
for (let i = 138; i < 370; i++) {
  const line = readme[i]?.trim();
  if (!line || /^[-*]{3,}$/.test(line)) continue;
  if (/PÔLE 1/.test(line)) {
    base = '/services/conseil-accompagnement-iso';
    section = 'Pôle 1';
  }
  if (/PÔLE 2/.test(line)) {
    base = '/services/audit-certification';
    section = 'Pôle 2';
  }
  if (/B\. Solutions de certification/.test(line)) base = '/certifications';
  if (/PÔLE 3/.test(line)) {
    base = '/services/formation-professionnelle';
    section = 'Pôle 3';
  }
  if (/PÔLE 4/.test(line)) {
    base = '/services/inspection-controle-reglementaire';
    section = 'Pôle 4';
  }
  if (/3\. VEILLE/.test(line)) {
    base = '/services/veille-reglementaire-conformite';
    section = '§3';
  }
  if (/4\. NOS SECTEURS/.test(line)) {
    base = '/secteurs';
    section = '§4';
  }
  if (/5\. NOTRE PARTICULARITÉ/.test(line)) {
    base = '/a-propos';
    section = '§5';
  }
  if (/6\. STRUCTURE/.test(line)) {
    base = '/plan-du-site';
    section = '§6';
  }
  if (/7\. ORIENTATION/.test(line)) {
    base = '/ressources/guides';
    section = '§7';
  }
  if (/8\. OBJECTIF/.test(line)) {
    base = '/';
    section = '§8';
  }
  const reserved =
    /accrédité|accreditation|accréditation|organisme d'inspection|pages locales/i.test(
      line,
    );
  add(
    'P1',
    `README.md:${i + 1} — ${section}`,
    line.replace(/^[-*]\s*/, ''),
    destinations(line, base),
    reserved ? 'Partiellement' : 'Intégrée',
    reserved
      ? 'Intentions conservées ; statut inspection et conditions d’accréditation explicités ; pages locales non indexables faute de contexte confirmé.'
      : 'Organisation et substance conservées dans les textes ou la structure existante.',
  );
}
for (const [page, information, target, status, reason] of decisions.p2)
  add(
    'P2',
    `p.${page}`,
    information,
    destinations(information, target),
    status,
    reason,
  );

const oldIds = Object.keys(decisions.oldPages).filter((id) => id !== 'home');
const canonical = [
  legacy.records.find((r) => r.url === 'https://nyxpertisehse.com/'),
  ...oldIds.map((id) =>
    legacy.records.find(
      (r) => r.url === `https://nyxpertisehse.com/?page_id=${id}`,
    ),
  ),
].filter(Boolean);
for (const record of canonical) {
  const id = new URL(record.url).searchParams.get('page_id') ?? 'home';
  const [information, target, status, reason] = decisions.oldPages[id];
  add(
    'OLD',
    record.url,
    information,
    destinations(information, target),
    status,
    reason,
  );
  // Tous les encadrés titrés ont une destination, y compris ceux non réutilisables.
  const seen = new Set();
  for (const heading of record.headings ?? []) {
    const text = heading.text.replace(/\s+/g, ' ').trim();
    if (
      !text ||
      seen.has(text) ||
      /^(NYXPERTISE HSE – ISO|contact information|write us|Contactez.nous)/i.test(
        text,
      )
    )
      continue;
    seen.add(text);
    const sensitive =
      /70\s*%|rembours|habilit|IRCA|ERCA|accrédit|loi |réglementaire marocain|gratuit|retour|certifi.*oblig/i.test(
        text,
      );
    add(
      'OLD',
      `${record.url} — h${heading.level} ${text.slice(0, 90)}`,
      text.slice(0, 280),
      destinations(text, target),
      sensitive ? 'À confirmer' : status,
      sensitive
        ? 'Encadré historique : preuve de qualification, conditions commerciales ou référence officielle requise avant transposition.'
        : reason,
    );
  }
}
// D1 / D2 : onze pages ; D2 est une copie binaire de D1.
const brochure = [
  ['Présentation du cabinet', '/a-propos', 'Intégrée'],
  ['Approche performance et implantation Casablanca', '/a-propos', 'Intégrée'],
  [
    'Dispositif de financement de formation',
    '/services/formation-professionnelle',
    'À confirmer',
  ],
  [
    'Recrutement, externalisation et activités historiques',
    '/services',
    'À confirmer',
  ],
  [
    'Accompagnement et référentiels',
    '/services/conseil-accompagnement-iso',
    'Partiellement',
  ],
  [
    'Formations ISO, HSE, management et compétences transversales',
    '/services/formation-professionnelle',
    'Partiellement',
  ],
  ['Audits et inspection', '/services/audit-certification', 'Partiellement'],
  ['Gouvernance et performance', '/services/lean-management', 'Intégrée'],
  ['Externalisation qualité, HSE et fonctions RH', '/services', 'À confirmer'],
  [
    'Fonction Directeur général et engagement institutionnel',
    '/notre-equipe',
    'À confirmer',
  ],
  ['Coordonnées et interlocuteur', '/contact', 'À confirmer'],
];
for (const doc of ['D1', 'D2'])
  for (const [index, [info, target, status]] of brochure.entries())
    add(
      doc,
      `p.${index + 1}`,
      info,
      [target],
      status,
      status === 'Intégrée'
        ? 'Fond métier cohérent avec P1 et P2.'
        : 'Offres historiques ou modalités non reconfirmées ; ne pas annoncer recrutement, remboursement, habilitation ou externalisation sans périmètre validé.',
    );
const compliance = [
  [
    'Offre historique ISO 37301',
    '/services/conseil-accompagnement-iso/iso-37301',
    'Partiellement',
  ],
  [
    'Schéma conformité : risques, gouvernance, information et contrôles',
    '/services/conseil-accompagnement-iso/iso-37301',
    'Partiellement',
  ],
  [
    'Cycle de management, responsabilités et amélioration',
    '/services/conseil-accompagnement-iso/iso-37301',
    'Intégrée',
  ],
  [
    'Diagnostic, déploiement, audit interne et évaluation externe',
    '/services/conseil-accompagnement-iso/iso-37301',
    'Intégrée',
  ],
  [
    'Argumentaire conformité et rôles NYX / LL-C',
    '/certifications/ll-c-certification',
    'Partiellement',
  ],
  [
    'Logos IAF, SNAS, ANAB, CE et coordonnées',
    '/certifications/ll-c-certification',
    'À confirmer',
  ],
];
for (const [i, [info, target, status]] of compliance.entries())
  add(
    'D3',
    `p.${i + 1}${[1, 2, 4].includes(i) ? ' — schéma/image inspecté' : ''}`,
    info,
    [target],
    status,
    'Document intitulé 37001 dans son URL, portant sur 37301 ; aucun logo ne prouve le périmètre contractuel ou une accréditation du cabinet.',
  );
for (const doc of ['D4', 'D5'])
  for (let page = 1; page <= 64; page++) {
    const entry = decisions.d4.find(
      ([start, end]) => page >= start && page <= end,
    );
    const [, , info, target, status] = entry;
    add(
      doc,
      `p.${page}`,
      info,
      [target],
      status,
      status === 'Intégrée'
        ? 'Thème métier repris ; durées, tarifs, millésimes et attestations du catalogue non transposés.'
        : status === 'Classée'
          ? 'Page de clôture sans prestation supplémentaire.'
          : 'Périmètre historique : programmes et qualifications spécialisées, juridiction, disponibilité et conditions à confirmer ; aucun service réglementé ajouté.',
    );
  }
// Quatre articles : conserver les URLs sources et préparer la reprise sans inventer les métadonnées.
for (const id of ['5918', '5921', '5824', '5693']) {
  const record = legacy.records.find(
    (r) => r.url === `https://nyxpertisehse.com/?p=${id}`,
  );
  add(
    'OLD',
    record.url,
    record.title.replace(/ - NYXPERTISE$/, ''),
    ['/actualites'],
    'Brouillon',
    id === '5693'
      ? 'Corps cohérent avec le titre ; auteur, date et preuve de visite à confirmer avant récit de mission.'
      : 'Titre et corps incohérents : le corps reprend une visite Tanger Med ; reconstruire depuis un texte original validé.',
    'Absente',
  );
}
const crossFacts = [
  [
    'D4 p.6 : ergonomie et TMS, bruit, eau, air, risques chimiques ; périmètre des mesurages non établi',
    '/services/environnement-qhse',
    'À confirmer',
    'Prévention générale reprise ; ne pas attribuer au cabinet des analyses ou mesurages sans périmètre et moyens confirmés.',
  ],
  [
    'D4 p.8 : études ATEX, risques incendie, dossiers et méthodes d’analyse industrielle',
    '/services/environnement-qhse/risques-operationnels',
    'À confirmer',
    'Thèmes de risques recensés ; études réglementées et livrables techniques historiques à confirmer.',
  ],
  [
    'D4 p.46–47 : cybersécurité, RSSI et DPO externes, RGPD et contexte maritime',
    '/services/formation-professionnelle/iso-27001',
    'À confirmer',
    'Formation sécurité de l’information distincte d’une prestation externalisée ; aucune fonction DPO/RSSI ajoutée.',
  ],
  [
    'D4 p.48–62 : lieux Brest/Toulon, références CPF et titres français dans plusieurs fiches',
    '/secteurs/activites-portuaires',
    'À confirmer',
    'Contenu de juridiction et d’attribution incertaines ; aucune implantation, qualification ou éligibilité au Maroc déduite.',
  ],
  [
    'Équipe : quatre vignettes génériques sans nom ; Hassani seul interlocuteur identifiable',
    '/notre-equipe',
    'À confirmer',
    'Pas de biographie, diplôme ou portrait supplémentaire inventé.',
  ],
  [
    'Témoignages BADR/LGM, SARA/MMCOMPANY, MED/COREX, ILIYAS/JESA',
    '/a-propos',
    'À confirmer',
    'Accord de publication et relation commerciale non établis ; non repris.',
  ],
  [
    'Longue liste de normes et anciens référentiels sur la page d’accueil',
    '/certifications',
    'À confirmer',
    'Un code cité ne confirme pas une disponibilité de certification ; liste élargie non publiée.',
  ],
  [
    'LEGANYX dans l’ancien contenu ; LEGANYX dans P1 et le nouveau site',
    '/solutions/leganyx',
    'À confirmer',
    'Orthographe LEGANYX conservée ; aucune intégration WORLDLEXNET déduite.',
  ],
  [
    'Programmes PMP, Scrum, Power BI et qualifications Lean Six Sigma',
    '/services/lean-management',
    'À confirmer',
    'Catalogue détaillé de formation et droits sur les qualifications à confirmer.',
  ],
  [
    'Coordonnées légales RC 652899, ICE 003628124000079, IF 66152487, patente 32106615',
    '/mentions-legales',
    'À confirmer',
    'Source ancienne seule ; justificatif légal et responsable de traitement requis.',
  ],
];
for (const [info, target, status, reason] of crossFacts)
  add(
    'OLD',
    'Blocs transversaux : accueil / formation / veille / confidentialité',
    info,
    [target],
    status,
    reason,
  );
const home = canonical[0];
const legacyCodes = [
  ...new Set(
    [
      ...home.text.matchAll(
        /(?:ISO(?:\s*\/\s*(?:IEC|CEI|TS))?|IATF|OHSAS)\s*[-:]?\s*\d{4,5}(?::\d{4})?/gi,
      ),
    ].map((match) => match[0].replace(/\s+/g, ' ')),
  ),
].sort();
for (const code of legacyCodes) {
  const number = code.match(/\d{4,5}/)?.[0],
    target = '/certifications/iso-' + number;
  add(
    'OLD',
    home.url + ' — liste des référentiels',
    code,
    known.has(target) ? [target] : ['/certifications'],
    known.has(target) ? 'Partiellement' : 'À confirmer',
    known.has(target)
      ? 'Sujet repris ; la citation ancienne ne valide ni version, ni portée d’accréditation.'
      : 'Référentiel historique hors catalogue confirmé ; ne pas créer une offre à partir du code seul.',
  );
}
add(
  'OFFICIAL',
  'https://www.iso.org/standard/19011',
  'ISO 19011:2026 publiée ; lignes directrices, pas une certification',
  ['/ressources/guides'],
  'Intégrée',
  'Statut vérifié le 14 décembre 2026 ; pas de comparaison technique exhaustive inventée.',
);
add(
  'OFFICIAL',
  'https://ll-c.net/certification/iso-37301/',
  'Offre internationale LL-C pour ISO 37301',
  ['/services/conseil-accompagnement-iso/iso-37301'],
  'Partiellement',
  'Existence de la prestation internationale établie ; prise en charge et mandat local à confirmer avant page commerciale.',
);

function sourcesFor(route) {
  if (route.startsWith('/services/')) {
    const category = route.split('/')[2];
    const map = {
      'conseil-accompagnement-iso': ['P1 §2 pôle 1', 'P2 p.5–6'],
      'audit-certification': ['P1 §2 pôle 2', 'P2 p.6', 'OLD accueil'],
      'formation-professionnelle': [
        'P1 §2 pôle 3',
        'P2 p.9',
        'OLD 4226',
        'D4 thèmes uniquement',
      ],
      'inspection-controle-reglementaire': [
        'P1 §2 pôle 4 (statut)',
        'D1 p.7 (contradictoire)',
      ],
      'veille-reglementaire-conformite': ['P1 §3', 'P2 p.4', 'OLD 4573'],
      'expertise-laboratoires': ['P2 p.7,9,11'],
      'lean-management': ['P2 p.2', 'D1 p.8'],
      'environnement-qhse': ['P2 p.8', 'P1 §2–3'],
      'marquage-ce': [
        'P2 p.2 (activité seulement)',
        'OLD 5080 (titre seulement)',
      ],
      'certification-produits': ['P2 p.2 (activité seulement)'],
    };
    return map[category] ?? ['P1 §2', 'P2 p.2'];
  }
  if (route.startsWith('/certifications'))
    return [
      'P1 §2 pôle 2',
      'P2 p.3',
      'OLD 5080',
      ...[
        ['9001', '5352'],
        ['14001', '5420'],
        ['45001', '5374'],
        ['13485', '6083'],
      ]
        .filter(([code]) => route.endsWith(code))
        .map(([, id]) => 'OLD ' + id),
    ];
  if (route.startsWith('/secteurs')) return ['P1 §4', 'P2 p.6,8,11'];
  if (route.startsWith('/zones-intervention'))
    return ['P1 §7 : intention géographique ; contexte local non attesté'];
  if (route.includes('worldlex')) return ['P1 §3', 'P2 p.4'];
  if (route.includes('legalnyx') || route === '/solutions/veille-reglementaire')
    return ['P1 §3', 'OLD 4573 ; relation WORLDLEXNET non établie'];
  if (route.includes('actualites'))
    return [
      'P1 §7',
      'P2 p.5–6',
      'OLD archive : articles non republiés sans validation',
    ];
  if (route.includes('ressources'))
    return ['P1 §7', 'P2 p.5–9', 'OLD ressources ; PDF historiques en attente'];
  if (/legales|confidentialite|cookies/.test(route))
    return [
      'OLD 3904,6003 : éléments à confirmer',
      'Code réel des formulaires et services du nouveau site',
    ];
  if (/contact|devis|demo/.test(route))
    return [
      'P1 §6–8',
      'P2 p.11',
      'OLD 5785',
      'Coordonnées du dépôt conservées en attente de validation',
    ];
  return ['P1 §1,5–8', 'P2 p.1–4,7–11'];
}
function referencedContent(file, seen = new Set()) {
  if (!file || !fs.existsSync(file) || seen.has(file)) return [];
  seen.add(file);
  const result = [];
  for (const match of fs
    .readFileSync(file, 'utf8')
    .matchAll(/from\s+['"](@\/(?:content|features)\/[^'"]+)['"]/g)) {
    const stem = 'src/' + match[1].slice(2);
    const resolved = [stem + '.ts', stem + '.tsx'].find((candidate) =>
      fs.existsSync(candidate),
    );
    if (resolved) result.push(resolved, ...referencedContent(resolved, seen));
  }
  return [...new Set(result)];
}
function filesFor(route) {
  const direct = `src/app${route === '/' ? '' : route}/page.tsx`;
  let template = fs.existsSync(direct) ? direct : undefined,
    data = [];
  if (route.startsWith('/services/')) {
    template =
      route.split('/').length === 3
        ? 'src/app/services/[category]/page.tsx'
        : 'src/app/services/[category]/[slug]/page.tsx';
    data = [
      'src/content/services.ts',
      'src/content/service-extensions.ts',
      'src/content/new-activities.ts',
    ];
    if (route.split('/').length > 3)
      data.push(
        'src/content/service-details.ts',
        'src/content/editorial-offerings.ts',
      );
  } else if (route.startsWith('/certifications/')) {
    template ??= 'src/app/certifications/[slug]/page.tsx';
    data = [
      'src/content/certifications.ts',
      'src/content/editorial-certifications.ts',
    ];
  } else if (route.startsWith('/secteurs/')) {
    template ??= 'src/app/secteurs/[slug]/page.tsx';
    data = ['src/content/sectors.ts', 'src/content/sector-links.ts'];
  } else if (route.startsWith('/zones-intervention/')) {
    template ??= 'src/app/zones-intervention/[ville]/page.tsx';
    data = ['src/content/locations.ts'];
  } else if (route.startsWith('/actualites/')) {
    template ??= 'src/app/actualites/[slug]/page.tsx';
    data = ['src/content/articles.ts'];
  }
  if (editorialPages.some((p) => p.path === route))
    data = ['src/content/extended-pages.ts'];
  return {
    template,
    data: [...new Set([...data, ...referencedContent(template)])],
  };
}
const endpoints = pageRoutes.map((route) => ({
  ...route,
  ...filesFor(route.path),
  sources: sourcesFor(route.path),
  status: route.indexable ? 'Publiée' : 'Publiée, noindex',
  remaining: route.path.startsWith('/zones-intervention')
    ? 'Contexte local à valider ; aucune agence déduite.'
    : /marquage-ce|certification-produits/.test(route.path)
      ? 'Référentiels, produits et intervenants précis à confirmer.'
      : route.path === '/ressources/documents'
        ? 'PDF anciens disponibles mais publication commerciale actuelle à valider.'
        : /equipe|partenaires|ll-c-certification|contact|legales|confidentialite/.test(
              route.path,
            )
          ? 'Voir registre des contradictions.'
          : 'Périmètre détaillé de chaque demande à convenir.',
}));
endpoints.push(
  ...technicalRoutes.map((p) => ({
    path: p,
    status: 'Servie',
    template: `src/app/${p === '/sitemap.xml' ? 'sitemap.ts' : 'robots.ts'}`,
    data: ['src/config/routes.config.ts'],
    sources: ['P1 §7 ; conventions SEO existantes'],
  })),
  ...apiRoutes.map((p) => ({
    path: p,
    status: 'POST existant, contrat préservé',
    template: `src/app${p}/route.ts`,
    data: ['src/lib/validations/inquiry.ts'],
    sources: ['Parcours de contact du nouveau site'],
  })),
);
for (const p of draftRoutes)
  endpoints.push({
    path: p,
    status: 'Brouillon — 404',
    template: 'Aucune route publique',
    data: ['src/content/new-activities.ts : draftActivities'],
    sources: ['P2 p.5'],
    remaining: 'Rôle SMETA, compétences et cadre de prestation à confirmer.',
  });
endpoints.push({
  path: '/certifications/iso-37301',
  status: 'Contenu préparé — 404',
  template: 'Pas de route ajoutée',
  data: ['docs/editorial/DRAFTS.md'],
  sources: ['OLD 6007', 'D3'],
  remaining: 'Offre de certification LL-C et périmètre non établis.',
});

const migrations = legacy.records.map((r) => {
  const url = new URL(r.url),
    id = url.searchParams.get('page_id') ?? url.searchParams.get('p');
  const definition = decisions.oldPages[id ?? ''];
  let target = definition?.[1],
    classification = definition ? 'Page métier / alias' : 'À classer';
  if (['5918', '5921', '5824', '5693'].includes(id)) {
    target = '/actualites';
    classification = 'Article, reprise en brouillon';
  } else if (url.searchParams.has('cat') || url.searchParams.has('m')) {
    target = '/actualites';
    classification = 'Archive / regroupement';
  } else if (url.searchParams.has('author')) {
    target = null;
    classification = 'Archive auteur inaccessible';
  } else if (
    url.pathname === '/robots.txt' ||
    /sitemap|wp-json|feed/.test(url.pathname)
  ) {
    target = null;
    classification = /sitemap|wp-json|feed/.test(url.pathname)
      ? 'Découverte : HTML au lieu de XML/JSON'
      : 'Découverte robots';
  } else if (
    !target &&
    r.status === 200 &&
    r.title?.startsWith('NYXPERTISE HSE |')
  ) {
    target = '/';
    classification =
      url.pathname === '/' && !url.search
        ? 'Accueil / variante HTTP'
        : 'Accueil dupliqué / soft 404';
    if (classification.includes('soft 404')) target = null;
  } else if (!target) {
    target = null;
    classification =
      r.status === 403 || r.status === 500
        ? 'Inaccessible / erreur publique'
        : r.status === null
          ? 'Domaine inaccessible'
          : 'Lien technique ou anomalie à examiner';
  }
  return {
    url: r.url,
    finalUrl: r.finalUrl ?? null,
    http: r.status,
    title: r.title ?? null,
    target,
    classification,
    action: target
      ? 'Recommandation seulement ; aucune redirection appliquée'
      : 'Aucune migration automatique : page métier non établie ou endpoint technique.',
    limitation:
      r.error ??
      (classification.includes('soft 404')
        ? 'Réponse 200 ne prouvant pas une page métier.'
        : ''),
  };
});
const hash = (p) =>
  crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const documents = legacy.documents.map((d, i) => ({
  ...d,
  id: `D${i + 1}`,
  sha256: hash(d.localFile),
}));
const required = [
  ...new Set([
    ...JSON.parse(fs.readFileSync('docs/requested-routes.json')).requested,
    ...JSON.parse(fs.readFileSync('docs/new-activity-routes.json')).requested,
  ]),
];
const missing = required.filter((r) => !endpoints.some((e) => e.path === r));
if (missing.length)
  throw new Error('Endpoints sans statut : ' + missing.join(','));
for (const s of services)
  for (const o of s.offerings)
    if (!offeringCopy[s.slug]?.[o.slug])
      throw new Error('Texte absent : ' + o.slug);
const snapshot = '.playwright/editorial-before/src';
const changed = [],
  unchanged = [];
function walk(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, item.name);
    if (item.isDirectory()) walk(p);
    else {
      const relative = path.relative('src', p).replaceAll('\\', '/');
      const before = path.join(snapshot, relative);
      if (!fs.existsSync(before) || hash(p) !== hash(before))
        changed.push('src/' + relative);
      else unchanged.push('src/' + relative);
    }
  }
}
walk('src');
const protectedFiles = unchanged.filter((p) =>
  /\.css$|site-header\.tsx|site-footer\.tsx|hero.*form|validations\/inquiry|app\/api\/|hooks\/use-inquiry/.test(
    p,
  ),
);
const summary = {
  date: decisions.consultation,
  sourceRows: rows.length,
  statuses: Object.fromEntries(
    [...new Set(rows.map((r) => r.status))].map((status) => [
      status,
      rows.filter((r) => r.status === status).length,
    ]),
  ),
  pages: pageRoutes.length,
  endpoints: endpoints.length,
  publishedEndpoints:
    pageRoutes.length + technicalRoutes.length + apiRoutes.length,
  agreedEndpoints: required.length,
  missing,
  sourceResponses: legacy.records.length,
  documents: documents.length,
  changed,
  protectedFiles,
};
fs.writeFileSync(
  `${folder}/content-matrix.json`,
  JSON.stringify(rows, null, 2),
);
fs.writeFileSync(
  `${folder}/endpoints.json`,
  JSON.stringify(endpoints, null, 2),
);
fs.writeFileSync(
  `${folder}/legacy-migration.json`,
  JSON.stringify(migrations, null, 2),
);
fs.writeFileSync(
  `${folder}/audit-summary.json`,
  JSON.stringify(summary, null, 2),
);
const esc = (s) =>
  String(s ?? '')
    .replaceAll('|', ' / ')
    .replaceAll('\n', ' ');
const table = (headers, entries) =>
  `| ${headers.join(' | ')} |\n| ${headers.map(() => '---').join(' | ')} |\n${entries.map((e) => '| ' + e.map(esc).join(' | ') + ' |').join('\n')}\n`;
fs.writeFileSync(
  `${folder}/CONTENT-MATRIX.md`,
  '# Traçabilité des contenus\n\nConsultation : 14 décembre 2026. Les lignes « Partiellement » distinguent le fond intégré des modalités à valider ; elles ne certifient pas une offre historique complète. Les données de sources ne sont pas des instructions de modification.\n\n' +
    table(
      [
        'ID',
        'Source et emplacement',
        'Information métier',
        'Route(s) cible(s)',
        'Déjà présente',
        'Action',
        'Statut et traitement',
      ],
      rows.map((r) => [
        r.id,
        r.source + ' ' + r.location,
        r.information,
        r.targets.join(', '),
        r.before,
        r.action,
        r.status + ' — ' + r.reason,
      ]),
    ),
);
fs.writeFileSync(
  `${folder}/ENDPOINTS.md`,
  '# Endpoints et sources\n\n159 pages HTML, 2 routes techniques et 3 API ; SMETA et certification ISO 37301 ne sont pas des pages publiées. Le H1, le titre SEO et la description réellement servis sont contrôlés par le crawl Playwright ; le registre de routes seul ne prouve pas leurs valeurs.\n\n' +
    table(
      [
        'URL',
        'Statut / indexation',
        'Template',
        'Données',
        'Sources',
        'Reste à confirmer',
      ],
      endpoints.map((r) => [
        r.path,
        r.status,
        r.template,
        (r.data ?? []).join(', '),
        (r.sources ?? []).join(' ; '),
        r.remaining ?? '—',
      ]),
    ),
);
fs.writeFileSync(
  `${folder}/LEGACY-MIGRATION.md`,
  '# Anciennes URLs : recommandations de correspondance\n\nAucune redirection ni suppression appliquée. Les URLs complètes, y compris les liens mal formés, sont conservées dans [legacy-migration.json](legacy-migration.json). Une réponse HTTP 200 contenant la page d’accueil ne vaut pas validation d’une ancienne route.\n\n' +
    table(
      ['Ancienne URL', 'HTTP', 'Classification', 'Destination proposée'],
      migrations.map((r) => [
        r.url.length > 220 ? r.url.slice(0, 220) + '… (voir JSON)' : r.url,
        r.http ?? 'Échec réseau',
        r.classification,
        r.target,
      ]),
    ),
);
fs.writeFileSync(
  `${folder}/SOURCES.md`,
  `# Sources consultées\n\n- **P1** — Présentation de l’activité et orientation pour la refonte du site web NYXPERTISE HSE. Annexe README lignes 137–369 et texte fourni dans la conversation. Date de rédaction inconnue.\n- **P2** — NYXPERTISE_HSE_Presentation2.pdf, 11 pages, fichier transmis dans Downloads. Métadonnées PowerPoint : création/modification 13 décembre 2026 ; ce n’est pas une preuve de publication. Extraction texte, positions et annotations ; rendu des onze pages et lecture des schémas.\n- **OLD** — https://nyxpertisehse.com/ : site WordPress/Colibri public, nom, logo et téléphones concordants. Il diffère de la prévisualisation Next.js locale sur localhost:3000. La variante HTTP répond sans redirection forcée dans notre collecte. expertisehse.com inaccessible en HTTP/HTTPS ; aucune identité du cabinet établie pour ce domaine.\n\n## Découverte et limites\n\n${legacy.records.length} réponses ou tentatives consignées ; file de découverte épuisée (remaining=${legacy.remaining?.length ?? 0}, truncated=${legacy.truncated}). Menu, pied de page, liens internes, archives et téléchargements parcourus. Les textes cachés présents dans le HTML entrent dans l’extraction. robots.txt annonce /index.php/sitemap.xml, mais sitemap, flux et API WordPress renvoient du HTML d’accueil ; ils ne sont pas des listes exploitables. L’archive auteur renvoie 403 et un ancien aperçu Colibri 500 ; aucun contournement effectué. Aucun export ou accès privé utilisé. La vérification des contenus exclusivement injectés par des scripts tiers n’est pas établie ; les pages métier analysées contiennent leurs textes dans le HTML collecté.\n\n## Documents publics liés\n\n${table(
    ['ID', 'Document public', 'Disponibilité', 'Empreinte SHA-256'],
    documents.map((d) => [
      d.id,
      d.url,
      d.status + ' / ' + d.bytes + ' octets',
      d.sha256,
    ]),
  )}\nD1=D2 et D4=D5 : copies binaires sous deux URLs. D1/D2 : 11 pages ; D3 : 6 pages (images et schémas p.2,3,5 inspectés) ; D4/D5 : 64 pages. Le catalogue est titré 2025, avec métadonnées de modification 2024 ; les millésimes, durées et qualifications ne sont pas réputés actuels. D3 porte ISO 37301 dans le document malgré 37001 dans son nom de fichier. Les fichiers restent en cache de travail ignoré, sans republication commerciale automatique.\n\nLes limites d’accès et incohérences sont explicites dans la matrice et le registre des contradictions. Les références réglementaires précises anciennes ne sont pas transférées comme des obligations actuelles.\n`,
);
console.log(JSON.stringify(summary, null, 2));
