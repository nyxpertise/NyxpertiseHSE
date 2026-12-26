# Rapport de livraison — extension NYXPERTISE HSE

## Architecture et technologies

Le projet existant a été étendu avec Next.js App Router 16.5.1, React 19.3.1, TypeScript strict, Tailwind CSS 4, les styles CSS existants, Zod, Vitest et Playwright. La réception des demandes réutilise Resend côté serveur. Aucun changement de stack ni nouvelle dépendance.

Les catégories et les fiches de services utilisent les routes dynamiques existantes. Les villes ont un segment dynamique dédié, limité aux sept slugs déclarés. Les templates et les contenus sont séparés ; les pages sont générées statiquement. Détails : [ARCHITECTURE.md](ARCHITECTURE.md).

## Périmètre livré

- 65 pages historiques conservées et vérifiées par requêtes HTTP.
- 62 nouvelles pages HTML : 44 prestations, 2 pages entreprise, 2 pages certification, 2 pages solutions/démonstration, 7 pages locales, 3 pages ressources, 1 politique cookies et 1 plan HTML.
- 2 routes techniques complétées : sitemap.xml et robots.txt. Elles existaient déjà dans le code, même si elles figurent dans la liste des nouvelles routes du cahier des charges.
- 3 API, dont la nouvelle POST /api/demande-demo.
- Total du périmètre : 129 routes hors API, 132 endpoints. /icon.svg et les ressources statiques sont hors de ce décompte.

La comparaison automatique des URL uniques avec la demande ne relève aucun manque ni ajout dans ce périmètre : [requested-routes.json](requested-routes.json). La liste exhaustive, le template et la politique d’indexation sont dans [ROUTES.md](ROUTES.md).

## Composants et fonctionnalités

Composants créés : OfferingDetail, EditorialPage, RelatedLinks, FaqList et FaqDirectory. Composants étendus : PageHero/Breadcrumbs, InquiryForm, SiteHeader, SiteFooter et SiteShell.

Les fiches distinguent conseil, audit, formation, veille et inspection en développement. Elles présentent des objectifs, publics, méthodes, livrables proposés, FAQ et liens complémentaires. Les pages de certification distinguent la préparation et la décision indépendante de LL-C Certification. Les secteurs disposent de risques et de référentiels associés. WORLDLEX et LEGANYX ont des rôles distincts.

Le formulaire de démonstration est relié à l’adaptateur d’envoi existant. Les demandes transmettent la fonction, la ville, le secteur, le service, la norme, la page source et le type de demande. Les paramètres de présélection sont filtrés. Les états d’erreur préservent la saisie ; le succès n’est confirmé qu’après une réponse positive du fournisseur. Les formulaires ont validation Zod, honeypot, limite de taille sur le flux, contrôle d’origine, limitation des demandes et protection contre les soumissions simultanées.

Le méga-menu présente cinq familles et des liens vers les catalogues complets. Sur mobile, les familles sont des accordéons. Les menus supportent clavier, Escape et restitution du focus. La FAQ dispose d’une recherche et d’un filtre par catégorie. La demande de documentation remplace tout téléchargement fictif.

## SEO, performance et contenu

Titres, descriptions, H1 et canonical sont propres aux pages. Les nouvelles pages s’insèrent dans le maillage des parents, secteurs, référentiels et articles. Organization et WebSite ont des identifiants communs, sans duplication sur l’accueil. Les données structurées spécialisées correspondent aux contenus visibles. Le sitemap filtre les pages noindex, les API et les paramètres. Le [mapping SEO](SEO-MAPPING.md) est extrait du HTML de production.

Les pages locales restent noindex jusqu’à vérification de leur contexte et des modalités d’intervention. Les pages légales et la demande de démonstration ont aussi leur politique noindex. L’environnement de prévisualisation reste globalement non indexable.

Les templates utilisent le rendu serveur, les images locales optimisées de Next.js et la police locale existante. Aucun script tiers, média distant ni bibliothèque supplémentaire n’a été ajouté. Aucune mesure Lighthouse ou Core Web Vitals de production n’est annoncée. Les contrôles réels et leurs limites figurent dans [TEST-REPORT.md](TEST-REPORT.md).

La [stratégie éditoriale](CONTENT-STRATEGY.md) comprend 15 sujets, slugs, mots-clés, intentions, plans H2/H3, prestations, CTA et sources à vérifier. Ces sujets ne sont pas publiés automatiquement.

## Fichiers concernés par cette extension

Les modifications déjà présentes avant cette demande sont conservées. La liste suivante décrit le périmètre de cette intervention, pas toutes les différences préexistantes avec Git.

| Ensemble                                   | Fichiers                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Configuration et suivi                     | .env.example, package.json, playwright.config.ts, README.md, IMPLEMENTATION-STATUS.md                                                                                                                                                                                                                                                                                                                   |
| Données nouvelles                          | src/content/service-extensions.ts, service-details.ts, extended-pages.ts, locations.ts, faq.ts, sector-links.ts                                                                                                                                                                                                                                                                                         |
| Données enrichies                          | src/content/services.ts                                                                                                                                                                                                                                                                                                                                                                                 |
| Routes et navigation                       | src/config/routes.config.ts, seo.config.ts, navigation.config.ts                                                                                                                                                                                                                                                                                                                                        |
| Templates créés                            | src/features/services/components/offering-detail.tsx, src/features/content/components/editorial-page.tsx, src/features/resources/components/faq-directory.tsx                                                                                                                                                                                                                                           |
| Template enrichi                           | src/features/services/components/service-detail.tsx                                                                                                                                                                                                                                                                                                                                                     |
| Composants partagés                        | src/components/shared/page-hero.tsx, faq-list.tsx, related-links.tsx                                                                                                                                                                                                                                                                                                                                    |
| Mise en page                               | src/components/layout/site-header.tsx, site-header.module.css, site-footer.tsx, site-shell.tsx, src/app/site.css                                                                                                                                                                                                                                                                                        |
| Formulaires et envoi                       | src/components/forms/inquiry-form.tsx, src/hooks/use-inquiry-submit.ts, src/lib/validations/inquiry.ts, src/features/inquiries/services/handle-inquiry.ts, src/services/email.ts                                                                                                                                                                                                                        |
| Contexte invisible du formulaire d’accueil | src/features/home/components/hero-project-form.tsx                                                                                                                                                                                                                                                                                                                                                      |
| Pages historiques enrichies                | src/app/page.tsx (déduplication JSON-LD uniquement), a-propos/page.tsx, certifications/page.tsx, certifications/[slug]/page.tsx, secteurs/[slug]/page.tsx, actualites/[slug]/page.tsx, services/[category]/[slug]/page.tsx, solutions/page.tsx, solutions/leganyx/page.tsx, ressources/page.tsx, zones-intervention/page.tsx, politique-confidentialite/page.tsx                                       |
| Entrées de pages créées                    | src/app/notre-equipe/page.tsx, nos-partenaires/page.tsx, certifications/ll-c-certification/page.tsx, certifications/processus-certification/page.tsx, solutions/worldlex/page.tsx, solutions/leganyx/demande-demo/page.tsx, zones-intervention/[ville]/page.tsx, ressources/guides/page.tsx, ressources/documents/page.tsx, ressources/faq/page.tsx, politique-cookies/page.tsx, plan-du-site/page.tsx |
| Nouvelle API                               | src/app/api/demande-demo/route.ts                                                                                                                                                                                                                                                                                                                                                                       |
| Tests                                      | tests/unit/extension.test.ts, tests/e2e/extension.spec.ts, tests/e2e/header.spec.ts, tests/e2e/website.spec.ts                                                                                                                                                                                                                                                                                          |
| Outils de documentation                    | scripts/extension-tools.mjs, scripts/document-extension.mjs                                                                                                                                                                                                                                                                                                                                             |
| Documentation                              | docs/ARCHITECTURE.md, ROUTES.md, SEO-STRATEGY.md, SEO-MAPPING.md, CONTENT-STRATEGY.md, API.md, TEST-REPORT.md, BUSINESS-VALIDATION.md, DELIVERY.md, requested-routes.json                                                                                                                                                                                                                               |

Les fiches dynamiques créent les URL supplémentaires sans dupliquer un fichier de page pour chaque prestation.

## Validation métier et limites

L’envoi réel nécessite les trois variables Resend et un domaine expéditeur vérifié. Sans configuration, les API renvoient 503. Aucun envoi commercial réel n’a été effectué pendant les tests. Le limiteur en mémoire doit être complété par une protection partagée pour un hébergement multi-instance.

Les photos nominatives d’équipe, les documents téléchargeables, les preuves d’habilitation/accréditation, les périmètres LL-C, les fonctionnalités contractuelles LEGANYX et les informations juridiques manquent dans les ressources fournies. Ils ne sont pas inventés. Voir [BUSINESS-VALIDATION.md](BUSINESS-VALIDATION.md). L’inspection est présentée comme activité en développement, sans réservation de contrôle ni promesse d’accréditation.

## Lancement et mise en production

Utiliser Node 24 et npm 11, puis `npm ci` si nécessaire et `npm run dev`. Pour la production locale : `npm run build`, puis `npm start`. Les variables sont documentées dans `.env.example` et [API.md](API.md).

Après validation métier, configurer `SITE_URL=https://nyxpertisehse.com`, `SITE_INDEXABLE=true` et les variables Resend dans l’hébergement, puis reconstruire et déployer via le processus du client. Les noindex propres aux pages doivent être levés seulement après leur validation. Aucun déploiement ni changement de service externe n’a été effectué.
