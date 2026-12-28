NYXPERTISE HSE — Site web corporate
Documentation de référence du projet. Le cahier des charges client est reproduit intégralement en annexe. Les choix techniques ci-dessous sont des propositions d'implémentation, et non un état vérifié du code existant.

Objectif et périmètre
Moderniser le site https://nyxpertisehse.com/ pour présenter les activités de NYXPERTISE HSE, améliorer la visibilité organique au Maroc et générer des demandes de devis. Conserver les contenus et URL utiles. LEGANYX est une application indépendante ; le site public présente la solution et propose un lien configurable vers celle-ci lorsqu'elle est disponible.
Stack technique cible

- Next.js App Router, TypeScript strict, Tailwind CSS.
- React Server Components par défaut ; Client Components uniquement pour les interactions nécessaires.
- Zod pour la validation serveur ; ESLint et Prettier pour la qualité du code.
- Vitest et Playwright pour les tests ; GitHub Actions pour la CI ; Vercel comme hébergement proposé.
- SSG pour les pages publiques ; SSR ou ISR uniquement si nécessaire.
- Aucun compte utilisateur ni base de données requis pour le site vitrine.
  Architecture Feature-Based
  nyxpertise-hse/
  ├── public/
  │ ├── images/ (brand, services, certifications, formations, secteurs, solutions, partners)
  │ ├── icons/
  │ ├── fonts/
  │ └── documents/
  ├── src/
  │ ├── app/
  │ │ ├── layout.tsx
  │ │ ├── page.tsx
  │ │ ├── globals.css
  │ │ ├── not-found.tsx
  │ │ ├── error.tsx
  │ │ ├── sitemap.ts
  │ │ ├── robots.ts
  │ │ ├── icon.svg
  │ │ ├── opengraph-image.png
  │ │ ├── a-propos/page.tsx
  │ │ ├── services/
  │ │ │ ├── page.tsx
  │ │ │ ├── conseil-accompagnement-iso/
  │ │ │ │ ├── page.tsx
  │ │ │ │ └── [slug]/page.tsx
  │ │ │ ├── audit-certification/ (page.tsx, [slug]/page.tsx)
  │ │ │ ├── formation-professionnelle/ (page.tsx, [slug]/page.tsx)
  │ │ │ ├── inspection-controle-reglementaire/ (page.tsx, [slug]/page.tsx)
  │ │ │ └── veille-reglementaire-conformite/ (page.tsx, [slug]/page.tsx)
  │ │ ├── certifications/ (page.tsx, [slug]/page.tsx)
  │ │ ├── secteurs/ (page.tsx, [slug]/page.tsx)
  │ │ ├── solutions/
  │ │ │ ├── page.tsx
  │ │ │ ├── legalnyx/page.tsx
  │ │ │ └── veille-reglementaire/page.tsx
  │ │ ├── zones-intervention/ (page.tsx, [ville]/page.tsx)
  │ │ ├── actualites/ (page.tsx, [slug]/page.tsx)
  │ │ ├── ressources/page.tsx
  │ │ ├── contact/page.tsx
  │ │ ├── demande-devis/page.tsx
  │ │ ├── mentions-legales/page.tsx
  │ │ ├── politique-confidentialite/page.tsx
  │ │ └── api/ (contact/route.ts, devis/route.ts)
  │ ├── features/
  │ │ ├── home/
  │ │ ├── about/
  │ │ ├── consulting/
  │ │ ├── audit/
  │ │ ├── certifications/
  │ │ ├── training/
  │ │ ├── inspection/
  │ │ ├── regulatory-compliance/
  │ │ ├── sectors/
  │ │ ├── solutions/
  │ │ ├── legalnyx/
  │ │ ├── locations/
  │ │ ├── news/
  │ │ ├── resources/
  │ │ ├── contact/
  │ │ └── quote/
  │ ├── components/ (layout, ui, shared, forms, seo)
  │ ├── content/
  │ │ ├── company.ts
  │ │ ├── consulting.ts
  │ │ ├── audits.ts
  │ │ ├── certifications.ts
  │ │ ├── formations.ts
  │ │ ├── inspections.ts
  │ │ ├── regulatory-compliance.ts
  │ │ ├── sectors.ts
  │ │ ├── solutions.ts
  │ │ ├── locations.ts
  │ │ ├── partners.ts
  │ │ └── articles/
  │ ├── config/ (site.config.ts, navigation.config.ts, seo.config.ts, redirects.config.ts)
  │ ├── lib/ (seo, validations, utils.ts)
  │ ├── services/
  │ ├── hooks/
  │ └── types/
  ├── tests/ (unit, e2e)
  ├── docs/ (architecture.md, sitemap.md, seo.md)
  ├── .github/workflows/ci.yml
  ├── .env.example
  ├── next.config.ts
  ├── tsconfig.json
  ├── package.json
  └── README.md
  Règles de dépendance
  app orchestre les routes et importe les features ; les features utilisent les composants partagés, les contenus et les utilitaires ; les modules partagés ne dépendent pas des features. Les fichiers de routes restent légers. Centraliser les données métier typées et la navigation. Appliquer SOLID lorsque pertinent, DRY, KISS, YAGNI et les alias @/. Ne créer les sous-dossiers components, hooks, services et types d'une feature que si nécessaires.
  SEO, accessibilité et sécurité
- Metadata API, generateMetadata, generateStaticParams, titres et descriptions uniques, canonicals, Open Graph, sitemap et robots.txt.
- JSON-LD conforme au contenu visible : Organization, Service, BreadcrumbList, Article selon pertinence.
- HTML sémantique, liens internes, fil d'Ariane, URL descriptives, vraies réponses 404 et redirections 301/308 des anciennes URL pertinentes.
- Ne publier que les pages complètes et utiles ; exclure les brouillons du sitemap et empêcher leur indexation. Pas de pages locales dupliquées ni de fausses adresses.
- next/image, next/font, JavaScript minimal, mobile-first, navigation clavier et objectif WCAG 2.2 AA.
- Objectifs Core Web Vitals au 75e percentile : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Mesurer après implémentation ; aucun score ni classement garanti.
- Formulaires de devis sur les pages de services : validation serveur, anti-spam, limitation de débit, envoi réel via fournisseur configuré, messages accessibles.
- HTTPS, en-têtes de sécurité adaptés, secrets côté serveur, aucune donnée personnelle dans les outils analytics. Mentions légales et confidentialité à valider avec le client.
- Search Console, soumission du sitemap, contrôle des redirections et suivi de l'indexation après mise en production.
  Références : Google Search Essentials, SEO Starter Guide, Next.js, WCAG 2.2.
  Installation et vérification (commandes cibles)
  À adapter aux scripts réellement présents dans package.json. Le dépôt n'a pas été inspecté.
  npm ci
  npm run dev
  npm run lint
  npm run typecheck
  npm run test
  npm run test:e2e
  npm run build
  npm run start
  Prévoir un fichier .env.example documentant le domaine public, le lien LEGANYX, le fournisseur d'e-mail et les éventuels identifiants analytics. Ne jamais committer les secrets. Les noms exacts des variables et scripts restent à définir dans le code.
  Plan de réalisation
- [ ] Inspecter le dépôt et inventorier les anciennes URL.
- [ ] Mettre à jour l'architecture sans réinitialiser le projet.
- [ ] Créer la navigation et les modèles de pages dynamiques.
- [ ] Intégrer les quatre pôles, la veille réglementaire, les normes et les secteurs.
- [ ] Présenter WORLDLEX et LEGANYX ; garder l'application indépendante.
- [ ] Préparer les pages locales et les ressources éditoriales.
- [ ] Intégrer les formulaires et optimiser SEO, performance et accessibilité.
- [ ] Exécuter les tests, le build et les contrôles de migration.
- [ ] Obtenir la validation client avant publication et déploiement.
      Points à valider
      Vérifier les informations commerciales, les droits d'utilisation des logos partenaires, les prestations réellement autorisées, les coordonnées, les contenus locaux et les textes juridiques. ISO/IEC 17020 concerne le projet d'activité d'inspection et ne doit pas être présenté comme une accréditation acquise. Distinguer clairement NYXPERTISE HSE de LL-C Certification. Ne pas inventer de contenu ni de références clients. Le budget précédemment envisagé (1 500 MAD site, 3 500 MAD application) doit être revalidé au regard du périmètre élargi ; hébergement, maintenance et veille automatisée non inclus dans l'estimation initiale.
      Annexe — Cahier des charges client intégral
      PRÉSENTATION DE L'ACTIVITÉ ET ORIENTATION POUR LA REFONTE DU SITE WEB NYXPERTISE HSE

1. Présentation générale de NYXPERTISE HSE
   NYXPERTISE HSE est un cabinet de conseil, d'accompagnement, d'audit, de formation et de solutions de conformité réglementaire, intervenant auprès des entreprises industrielles, agroalimentaires, commerciales et de services au Maroc.

Notre positionnement repose sur une approche intégrée de la performance des organisations, articulée autour de trois dimensions complémentaires :

- Technique : maîtrise des installations, des équipements, des risques opérationnels et des exigences techniques.
- Humaine : développement des compétences, sensibilisation, formation et implication du personnel.
- Organisationnelle : structuration des processus, management des risques, conformité réglementaire et amélioration continue.
  Notre ambition est de proposer aux entreprises un interlocuteur capable de les accompagner depuis le diagnostic initial jusqu'à la mise en conformité, la certification et le suivi de leurs performances.

NYXPERTISE HSE développe ses activités autour de quatre grands pôles. 2. Nos quatre pôles d'activité
PÔLE 1 – CONSEIL ET ACCOMPAGNEMENT AUX CERTIFICATIONS
Accompagnement des entreprises dans la mise en place, le déploiement, l'amélioration et la préparation à la certification de leurs systèmes de management.

Principales normes et référentiels :

- ISO 9001 : Management de la qualité.
- ISO 14001 : Management environnemental.
- ISO 45001 : Santé et sécurité au travail.
- ISO 27001 : Sécurité de l'information.
- ISO 22000 : Management de la sécurité des denrées alimentaires.
- ISO 50001 : Management de l'énergie.
- ISO 37001 : Management anticorruption.
- ISO 13485 : Management de la qualité des dispositifs médicaux.
- ISO 17020 : Évaluation de la conformité – exigences pour le fonctionnement des organismes procédant à l'inspection.
- Autres référentiels sectoriels et exigences spécifiques selon les activités des clients.
  Nos prestations :
- Diagnostic initial et analyse des écarts (Gap Analysis).
- Identification des exigences applicables.
- Cartographie des processus.
- Analyse des risques et opportunités.
- Élaboration de la documentation du système de management.
- Accompagnement opérationnel des responsables et des équipes.
- Déploiement des indicateurs de performance.
- Préparation et réalisation des audits internes.
- Préparation aux audits de certification.
- Accompagnement à la levée des non-conformités.
- Suivi et amélioration continue des systèmes de management.
  L'objectif est de proposer un accompagnement pragmatique, adapté à la taille, au secteur d'activité et au niveau de maturité de chaque organisation.
  PÔLE 2 – AUDIT ET CERTIFICATION
  Ce pôle regroupe les prestations d'audit et les solutions de certification proposées aux entreprises.

A. Prestations d'audit

- Audit interne des systèmes de management.
- Audit de conformité réglementaire.
- Audit fournisseur et sous-traitant.
- Audit seconde partie.
- Audit de diagnostic et audit à blanc.
- Audit de processus.
- Audit HSE et évaluation des risques.
- Audit de performance et d'efficacité des systèmes de management.
- Audit QHSE intégré.
- Audit des systèmes de management de la sécurité alimentaire.
  B. Solutions de certification

NYXPERTISE HSE représente au Maroc les solutions de certification de LL-C Certification, organisme de certification accrédité.

Dans le cadre de ce partenariat, nous accompagnons les entreprises dans l'identification de leurs besoins, la préparation de leurs démarches et l'accès aux prestations de certification proposées par LL-C Certification.

Les prestations couvrent notamment :

- Certification ISO 9001.
- Certification ISO 14001.
- Certification ISO 45001.
- Certification ISO 27001.
- Certification ISO 22000.
- Certification ISO 50001.
- Certification ISO 37001.
- Certification ISO 13485.
- Autres certifications et référentiels disponibles auprès de LL-C Certification.
  Le site devra présenter les différentes solutions de certification, leurs domaines d'application, leurs avantages et les étapes du processus de certification.

Important : distinguer clairement les activités d'accompagnement et d'audit réalisées par NYXPERTISE HSE des activités de certification réalisées par l'organisme de certification LL-C Certification.
PÔLE 3 – FORMATION PROFESSIONNELLE
Développement des compétences des collaborateurs, responsables, managers et dirigeants dans les domaines du management, de la qualité, de la santé-sécurité, de l'environnement et de la conformité.

Principaux domaines de formation :

- Formation ISO 9001, ISO 14001 et ISO 45001.
- Formation ISO 22000 et HACCP.
- Formation ISO 27001.
- Formation d'auditeur interne.
- Formation aux techniques d'audit et à l'approche processus.
- Formation à l'analyse des risques professionnels.
- Formation à l'évaluation des risques environnementaux.
- Formation réglementaire HSE.
- Formation à la sécurité industrielle.
- Formation aux référentiels agroalimentaires : BRCGS, IFS, FSSC 22000.
- Formation à la gestion des situations d'urgence.
- Formation à la maîtrise opérationnelle et à l'amélioration continue.
  Les formations peuvent être proposées en interentreprises, en intra-entreprise ou sous forme de programmes adaptés aux besoins spécifiques des organisations.
  PÔLE 4 – CONTRÔLE TECHNIQUE, INSPECTION ET CONFORMITÉ RÉGLEMENTAIRE
  Développement d'une activité spécialisée dans le contrôle et l'inspection des équipements et installations soumis à des exigences réglementaires.

Ce pôle constitue un axe stratégique de développement de NYXPERTISE HSE.

L'objectif est de développer une activité d'inspection indépendante, structurée conformément aux exigences de la norme ISO/IEC 17020, dans le cadre du processus d'accréditation applicable.

Domaines d'intervention envisagés :

- Contrôle réglementaire des équipements et installations.
- Inspection des équipements de travail.
- Vérification des appareils et équipements de levage.
- Inspection des installations industrielles.
- Contrôle des équipements sous pression.
- Inspection des installations électriques.
- Contrôle des équipements de sécurité.
- Inspection et vérification des installations présentant des risques particuliers.
- Contrôles techniques spécifiques selon les domaines d'habilitation et de compétence.
  Les prestations effectivement proposées seront déterminées selon le périmètre technique retenu, les compétences disponibles et les autorisations ou accréditations requises.

Objectif : positionner NYXPERTISE HSE sur le marché du contrôle réglementaire et de l'inspection technique, au-delà du conseil et de l'accompagnement classique. 3. VEILLE RÉGLEMENTAIRE ET CONFORMITÉ – WORLDLEX
En complément de nos quatre pôles, NYXPERTISE HSE développe une offre dédiée à la veille réglementaire et à la conformité légale, en représentation de WORLDLEX.

Cette activité permet aux entreprises de maîtriser leurs obligations réglementaires et de suivre l'évolution des exigences légales applicables à leurs activités.

Services proposés :

- Veille réglementaire HSE.
- Identification des textes législatifs et réglementaires applicables.
- Évaluation de la conformité réglementaire.
- Élaboration et actualisation des registres des exigences légales.
- Suivi des évolutions réglementaires.
- Identification des obligations applicables aux installations et activités.
- Accompagnement à la mise en conformité.
- Solutions digitales de suivi et de gestion des obligations réglementaires.
  Une attention particulière devra être accordée à notre solution LEGANYX, destinée à faciliter la gestion des exigences réglementaires, le suivi des obligations et la mise à jour des registres de conformité.

4. NOS SECTEURS D'INTERVENTION
   Le site devra également présenter les secteurs dans lesquels nous disposons d'une expertise et d'une expérience opérationnelle :

- Industrie et métallurgie.
- Automobile et équipementiers.
- Agroalimentaire et industrie alimentaire.
- Agriculture et élevage.
- Transport et logistique.
- Activités portuaires.
- BTP et construction.
- Énergie et installations techniques.
- Chimie et industries pharmaceutiques.
- Dispositifs médicaux.
- Services et activités tertiaires.

5. NOTRE PARTICULARITÉ ET NOTRE POSITIONNEMENT
   La particularité de NYXPERTISE HSE est de ne pas se limiter à une approche documentaire ou administrative des systèmes de management.

Notre approche repose sur la compréhension réelle du fonctionnement des entreprises et de leurs contraintes opérationnelles.

Nous associons :

- Une expertise technique et industrielle.
- Une maîtrise des systèmes de management internationaux.
- Une connaissance des exigences réglementaires marocaines.
- Une expérience des audits et des organismes de certification.
- Une approche orientée risques, conformité et performance.
- Une capacité à accompagner les entreprises dans la mise en œuvre concrète des exigences.
  Notre valeur ajoutée est de relier les exigences normatives aux réalités du terrain, en intégrant les dimensions techniques, humaines et organisationnelles.

Nous souhaitons ainsi nous positionner comme un partenaire global de la conformité, de la maîtrise des risques et de l'amélioration de la performance des organisations. 6. STRUCTURE SOUHAITÉE DU SITE WEB
Le site doit être conçu comme une plateforme professionnelle présentant clairement chacune de nos activités.

Menu principal proposé :

1. Accueil
2. À propos de NYXPERTISE HSE
3. Nos services
   - Conseil et accompagnement ISO
   - Audit et certification
   - Formation professionnelle
   - Inspection et contrôle réglementaire
   - Veille réglementaire et conformité
4. Nos certifications
5. Nos secteurs d'activité
6. Nos solutions
   - LEGANYX
   - Solutions de veille réglementaire
7. Actualités et ressources
8. Contact / Demander un devis
9. ORIENTATION SEO – RÉFÉRENCEMENT NATUREL
   La refonte doit être pensée dès le départ pour améliorer notre visibilité sur Google, principalement sur le marché marocain.

Il ne faut pas concevoir uniquement un site vitrine, mais une plateforme capable de générer des demandes commerciales qualifiées.

Exemples de mots-clés stratégiques :

- Cabinet conseil ISO Maroc.
- Accompagnement certification ISO Maroc.
- Certification ISO 9001 Maroc.
- Certification ISO 45001 Maroc.
- Certification ISO 14001 Maroc.
- Certification ISO 27001 Maroc.
- Certification ISO 22000 Maroc.
- Audit interne ISO Maroc.
- Audit fournisseur Maroc.
- Audit HSE Maroc.
- Formation ISO Maroc.
- Formation auditeur interne Maroc.
- Veille réglementaire HSE Maroc.
- Conformité réglementaire Maroc.
- Contrôle réglementaire des équipements Maroc.
- Organisme d'inspection ISO 17020 Maroc.
  Exigences SEO :
- Une page dédiée à chaque norme ISO.
- Une page dédiée à chaque prestation.
- Une page spécifique pour chaque secteur d'activité stratégique.
- Des pages locales ciblant Casablanca, Rabat, Tanger, Kénitra, Agadir, Marrakech et les principales zones industrielles.
- Des contenus professionnels optimisés pour les recherches Google.
- Des titres SEO et métadescriptions distincts.
- Une structure technique optimisée pour le référencement.
- Un site rapide, responsive et adapté aux mobiles.
- Des formulaires de demande de devis sur chaque page de service.
- Une stratégie de contenu et d'articles spécialisés.

8. OBJECTIF FINAL DE LA REFONTE
   Nous souhaitons disposer d'un site moderne, professionnel, crédible et orienté business.

Le visiteur doit comprendre rapidement :

1. Qui nous sommes.
2. Quels sont nos domaines d'expertise.
3. Quels services nous proposons.
4. Quelles normes et certifications nous couvrons.
5. Quels secteurs nous accompagnons.
6. Comment nous contacter pour obtenir une offre.
   Le site doit refléter une entreprise spécialisée dans le conseil, l'audit, la certification, la formation, la veille réglementaire et l'inspection technique.

Notre positionnement : NYXPERTISE HSE – Conseil, Audit, Certification, Formation et Conformité Réglementaire.

<!-- EXTENSION-DOCS -->

## Mise en ligne sur Vercel

Variables à définir dans Settings > Environment Variables, pour **Production** :

| Variable                 | Valeur                                                |
| ------------------------ | ----------------------------------------------------- |
| SITE_URL                 | https://nyxpertisehse.com (sans www, sans / à la fin) |
| SITE_INDEXABLE           | true                                                  |
| SMTP_USER, SMTP_PASSWORD | boîte d’envoi des formulaires (secrets)               |
| CONTACT_TO_EMAIL         | adresse qui reçoit les demandes                       |

Sans SITE_URL ou SITE_INDEXABLE, le déploiement de production s’arrête et la version en ligne ne change pas (src/config/deployment.config.ts). Ne pas les définir pour Preview : ces versions restent hors de Google.

Dans Domains, nyxpertisehse.com est relié à Production et www redirige vers lui (308). SITE_URL doit toujours être le domaine relié à Production, sinon les deux redirections tournent en boucle et le site ne s’ouvre plus. Une variable modifiée n’agit qu’après un nouveau déploiement.

Après chaque changement de réglage : npm run seo:check contrôle le site en ligne.

## Première extension du site

L’extension conserve les 65 pages existantes et porte le périmètre à 132 endpoints : 127 pages HTML, robots.txt, sitemap.xml et 3 API. Voir [architecture](docs/ARCHITECTURE.md), [routes](docs/ROUTES.md), [mapping SEO](docs/SEO-MAPPING.md), [API](docs/API.md), [validations métier](docs/BUSINESS-VALIDATION.md) et [rapport de tests](docs/TEST-REPORT.md).

Node 24 / npm 11. Installation : npm ci. Développement : npm run dev. Vérifications : npm run lint, npm run typecheck, npm test. Production locale : npm run build puis npm start. Tests navigateur : npm run test:e2e après le build (Chromium doit être installé ; PLAYWRIGHT_BROWSERS_PATH peut viser .playwright).

Copier .env.example vers .env.local, configurer les variables SMTP pour l’envoi réel. Sans fournisseur configuré les formulaires répondent 503. Pour la production validée : SITE_URL=https://nyxpertisehse.com et SITE_INDEXABLE=true, puis reconstruire. Les pages locales et légales conservent leur noindex propre. Aucun déploiement automatique.

Régénérer les documents : node scripts/document-extension.mjs après un build. La checklist de reprise est dans IMPLEMENTATION-STATUS.md.

## Nouvelles activités — 14 décembre 2026

L’intégration ajoute 32 pages publiques et prépare une fiche SMETA non publiée : laboratoires, Lean Management, environnement/QHSE, conformité des produits, normes et formations, quatre secteurs et WORLDLEXNET. Le site compte désormais 159 pages HTML, deux routes techniques et trois API, soit 164 endpoints publiés dans le périmètre applicatif. L’icône et les fichiers statiques sont hors de ce décompte.

Le détail et les points à confirmer figurent dans [NEW-ACTIVITIES.md](docs/NEW-ACTIVITIES.md). L’inventaire des 33 routes est conservé dans [new-activity-routes.json](docs/new-activity-routes.json). Après le build, `node scripts/audit-activities.mjs --seo` vérifie cet inventaire et génère le mapping SEO des nouvelles pages. Les chiffres communiqués restent désactivés dans `companyStatistics` jusqu’à validation de leur attribution.

## Version anglaise

Le français garde ses adresses ; l’anglais est sous `/en` (par exemple `/contact` et `/en/contact`). Les pages anglaises sont écrites automatiquement par `scripts/build-english.mjs` à partir des pages françaises et du dictionnaire `src/i18n/en.json`. Le script est lancé par `npm run dev`, `npm run build`, `npm run typecheck` et `npm test`.

- Ne jamais modifier `src/en` ni `src/app/(en)` : ces dossiers sont recréés et ne sont pas dans Git.
- Après un changement de texte français, ajouter sa traduction dans `src/i18n/en.json` (texte français à gauche, anglais à droite). `npm run english` affiche les textes français sans traduction.
- Les demandes envoyées depuis les pages anglaises arrivent au cabinet avec les choix en français et la ligne « Langue : Anglais ».
