# Indexation de NYXPERTISE HSE : causes, corrections et tests

28 décembre 2026.

## Résumé

Le site en ligne est de nouveau explorable et indexable. Le blocage venait des réglages de Vercel, pas du code. Une protection empêche maintenant un déploiement de production sans ces réglages.

## Cause

Le site est passé de Hostinger à Vercel. `SITE_URL` et `SITE_INDEXABLE` n’y étaient pas définies. Le site a donc utilisé ses valeurs par défaut, prévues pour les tests : `http://localhost:3000` et « ne pas indexer ». Tous les symptômes en découlent :

| Symptôme                  | Origine                     |
| ------------------------- | --------------------------- |
| `Disallow: /`             | `SITE_INDEXABLE` absente    |
| Sitemap vide              | `SITE_INDEXABLE` absente    |
| `noindex, nofollow`       | `SITE_INDEXABLE` absente    |
| Canonique sur `localhost` | `SITE_URL` absente          |
| Ahrefs limité à deux URL  | Conséquence de `robots.txt` |

La redirection 308 n’est pas une erreur : elle réunit les deux formes du domaine.

## Domaine principal : sans www

Le domaine principal est `https://nyxpertisehse.com`. `SITE_URL` ne doit donc **pas** contenir www. Avec `https://www.nyxpertisehse.com`, le site et Vercel se redirigeraient l’un vers l’autre et le site ne s’ouvrirait plus.

## Variables

| Variable                     | Production (Vercel)         | Absente                         |
| ---------------------------- | --------------------------- | ------------------------------- |
| `SITE_URL`                   | `https://nyxpertisehse.com` | `http://localhost:3000`         |
| `SITE_INDEXABLE`             | `true`                      | `false`                         |
| `SMTP_USER`, `SMTP_PASSWORD` | secrets                     | Les formulaires répondent 503   |
| `CONTACT_TO_EMAIL`           | adresse de réception        | Les demandes vont à `SMTP_USER` |

Les pages, les redirections et les en-têtes sont fixés pendant le build : une variable modifiée n’agit qu’après un nouveau déploiement. En préproduction, ne pas définir les deux premières : le site reste hors de Google.

## Corrections

Dans Vercel (faites, en ligne) : ajout des deux variables, redéploiement, `nyxpertisehse.com` relié à Production et www redirigé vers lui.

Dans le projet :

| Fichier                           | Changement                                                                                     |
| --------------------------------- | ---------------------------------------------------------------------------------------------- |
| `src/config/deployment.config.ts` | Nouveau. Arrête un déploiement de production Vercel si une variable manque ou vise `localhost` |
| `next.config.ts`                  | Appelle ce contrôle au début du build                                                          |
| `tests/unit/deployment.test.ts`   | Nouveau. 6 tests : protection, robots, sitemap, canonique, absence de `localhost`              |
| `README.md`, `.env.example`       | Réglages Vercel expliqués                                                                      |

Design, textes, images, animations, formulaires et pages : aucun changement.

## Vérifications en ligne

- `robots.txt` : 200, pages publiques autorisées, seul `/api/` exclu, adresse du sitemap présente.
- Sitemap : 318 adresses françaises et anglaises, toutes sur le domaine principal.
- Les 318 pages : 200, `index, follow`, canonique correcte, aucun `X-Robots-Tag`, aucun `localhost`.
- hreflang et Open Graph corrects sur les trois pages contrôlées en ligne, et sur tout le site en local.
- `http://` → `https://` et www → sans www : 308.
- 200 avec les noms Googlebot et AhrefsBot. Seuls Search Console et Ahrefs peuvent confirmer le passage des vrais robots.

| Ancienne adresse                                       | Réponse |
| ------------------------------------------------------ | ------- |
| `/shop/plumming/college01219674430`                    | 410     |
| `/shop/ententive/attempering011406031901`              | 410     |
| `/index.php?rest_route=/sureforms/v1/submit-form`      | 404     |
| `/index.php?rest_route=/sureforms/v1/log-client-error` | 404     |

Elles ne sont ni redirigées, ni dans le sitemap.

## Tests du projet

- Build de production sans les variables : arrêté, avec un message clair. Avec les variables : réussi.
- 89 tests unitaires, TypeScript et ESLint : réussis.
- `seo:check` en local : 326 pages, 0 erreur, 16 points à relire.
- Navigateur : 49 tests réussis, 1 ignoré, 2 échecs au premier passage, puis relancés deux fois :
  - Demande de devis ISO 9001 : réussi les deux fois (ordinateur ralenti au premier passage).
  - Accessibilité de `/solutions/leganyx` : réussi une fois sur deux. Le test mesure parfois la page pendant l’animation d’entrée. Animation finie : 0 problème de contraste, trois fois sur trois. Le test reste instable ; il n’est pas lié à ces changements.

## Reste à faire

- [ ] Envoyer un vrai message depuis le site et confirmer sa réception. L’envoi réel n’a pas été testé ; les formulaires l’ont été avec un envoi simulé.
- [ ] Search Console : tester l’accueil en direct, demander l’indexation, renvoyer le sitemap.
- [ ] Ahrefs : relancer l’exploration sur `https://nyxpertisehse.com`.
