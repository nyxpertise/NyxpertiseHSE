# Stratégie SEO

## Intentions et domaine

Configurer SITE_URL=https://nyxpertisehse.com en production. SITE_INDEXABLE reste false en prévisualisation. Les pages de certification expliquent le périmètre et l’évaluation indépendante ; les pages d’accompagnement traitent la mise en place ; les pages de formation traitent les compétences et le programme. Les H1, titres, descriptions et canonical sont distincts. Aucune année de norme ni clause précise n’est annoncée sans validation.

## Indexation

Sitemap issu du registre des pages indexables, sans API, paramètres ni lastmod artificiel. Les sept pages locales restent noindex jusqu’à validation de leur contenu local, la demande de démonstration et les trois pages légales sont noindex. En prévisualisation le sitemap est vide et robots interdit l’exploration. L’activation en production nécessite un rebuild.

## Maillage et données structurées

Parents vers enfants, prestations liées, certification vers accompagnement/formation/audits/LL-C, secteurs vers normes adaptées, articles vers prestations et villes vers secteurs. Plan HTML complet. Organization et WebSite ont des @id communs ; BreadcrumbList, Service, Course, Article, AboutPage et FAQPage correspondent au contenu visible. Pas de LocalBusiness supplémentaire, avis, prix ou accréditation inventés. L’inspection en développement n’annonce pas un Service immédiatement disponible.

## Références consultées

- [ISO — normes de systèmes de management](https://www.iso.org/management-system-standards.html) : domaines généraux des référentiels, sans reproduction de clauses.
- [ISO — ISO/IEC 17020](https://www.iso.org/standard/17020?browse=ics) : compétence, impartialité et fonctionnement des organismes d’inspection.
- [CNDP — conformité des sites web](https://www.cndp.ma/conformite-des-sites-web/) : vérifier information, consentement, formalités et prestataires avant mise en ligne.
- [Ministère de l’Industrie — Tanger Automotive City](https://industrial-estate.gov.ma/fiche-zone.php?area=0&id=226&lang=fr&nature_offer=-1) : contexte de la page Tanger. Les autres pages locales ne publient pas de chiffres économiques ou d’adresses non vérifiés.

## Performance

Images locales via next/image, dimensions explicites ou conteneurs fill et sizes, image hero prioritaire, police locale avec display swap. Les contenus et leurs templates restent côté serveur ; seuls les formulaires, la recherche FAQ et la navigation sont interactifs. Aucune dépendance supplémentaire. Aucun score Lighthouse ni résultat Core Web Vitals terrain n’est annoncé sans mesure. Les objectifs métier restent à vérifier en production.
