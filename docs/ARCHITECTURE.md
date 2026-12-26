# Architecture de l’extension

## Socle conservé

Next.js 16.5.1 App Router, React 19.3.1, TypeScript strict, Tailwind CSS 4 et CSS existant, Zod 4, Lucide, Vitest 5 et Playwright 1.66. Node 24 / npm 11. Aucun CMS, compte, SaaS ou base de données ajouté.

Les modifications préexistantes dans le workspace ont été conservées. La hero d’accueil conserve son rendu ; seul le contexte invisible transmis par son formulaire a été complété. Logo, coordonnées et typographie sont conservés.

## Données et présentation

- src/content/services.ts : catégories et prestations historiques, complétées par service-extensions.ts.
- service-extensions.ts : nouvelles offres, sujets, livrables proposés et publics.
- service-details.ts : détails historiques, méthodes et FAQ ; validation de la complétude.
- extended-pages.ts : entreprise, partenaires, certification, WORLDLEX, guides, documents et cookies.
- locations.ts : sept zones, besoins différenciés, noindex en attente de validation locale.
- sector-links.ts : risques et référentiels par secteur ; faq.ts : recherche et catégories.
- src/config/routes.config.ts : registre typé de 127 pages, 2 routes techniques et 3 API.
- OfferingDetail : variante conseil/audit/veille, formation et inspection en développement.
- EditorialPage, RelatedLinks, FaqList, FaqDirectory : composants réutilisables ; PageHero et Breadcrumbs étendus.

## Routage

Les routes existantes restent en place. Les offres utilisent /services/[category]/[slug], les secteurs /secteurs/[slug], les villes /zones-intervention/[ville]. generateStaticParams et dynamicParams=false limitent les slugs autorisés ; notFound protège la résolution des données. Les quelques pages éditoriales ont des entrées App Router dédiées. Les pages publiques sont prérendues ; les trois API restent exécutées sur le serveur Node.

## Interactions et limites

Navigation details/summary, Escape, retour du focus et accordéons mobiles. FAQ filtrable, formulaires sous Suspense pour conserver le prérendu. Aucun stockage local de données personnelles. Le limiteur est en mémoire par instance : pour une infrastructure distribuée, configurer une protection partagée au proxy/hébergeur avant production.

## Maintenance

Modifier les contenus typés, vérifier les routes dans le registre, puis lancer les contrôles. node scripts/document-extension.mjs régénère les inventaires à partir du dernier build. Les documents historiques ne sont pas écrasés.
