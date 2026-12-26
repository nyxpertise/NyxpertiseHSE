# Tableau de validation SEO

22 décembre 2026. **Done** : vérifié par un test. **In Review** : prêt en local, attend la validation et le déploiement. **In Progress** : commencé, incomplet. **Blocked** : demande un accès ou une information.

| #   | Tâche                                             | Statut      | Preuve ou suite                                    |
| --- | ------------------------------------------------- | ----------- | -------------------------------------------------- |
| 2   | Audit du code, des routes et de la configuration  | Done        | Rapport, sections 1 à 6                            |
| 3   | Classer les anciennes URL                         | Done        | 1 000 URL lues : 100 % spam                        |
| 3   | 410 pour les anciennes URL                        | In Review   | Tests unitaires et navigateur ; 404 en ligne       |
| 3   | Analyser les 20 632 et 10 714 autres URL          | Blocked     | Exports Search Console à fournir                   |
| 4   | Sécurité du code et des adresses publiques        | Done        | Rapport, section 6                                 |
| 4   | Dépendances vulnérables                           | In Review   | `npm audit` : 0                                    |
| 4   | Fichiers, cron, comptes et permissions du serveur | Blocked     | Accès Hostinger                                    |
| 5   | Redirections du site                              | Done        | Aucune boucle, aucun lien interne redirigé         |
| 5   | Chaîne `http://www`                               | Blocked     | Première étape faite par Hostinger                 |
| 5   | Anciennes pages légitimes                         | Blocked     | Liste à demander au client                         |
| 6   | Canonical                                         | Done        | 326 pages sur 326                                  |
| 6   | Page avec une autre canonical choisie par Google  | Blocked     | URL à fournir                                      |
| 7   | Paramètres et doublons                            | Done        | Aucun lien interne avec paramètre                  |
| 8   | Exclusions volontaires                            | Done        | 8 pages en `noindex, follow`                       |
| 8   | Indexation des 14 pages de zones                  | In Review   | Textes à relire par le client                      |
| 9   | Production et préproduction                       | Done        | Vercel bloque l’exploration                        |
| 10  | Sitemap                                           | Done        | En ligne : 304 URL ; 318 après déploiement         |
| 10  | Dates `lastmod`                                   | Done        | Non publiées : aucune date réelle fiable par page  |
| 11  | robots.txt                                        | Done        | Règles correctes                                   |
| 11  | Accès réel de Googlebot                           | Blocked     | Test en direct dans Search Console                 |
| 12  | Maillage, fil d’Ariane, pages orphelines          | Done        | Aucune page orpheline                              |
| 13  | Français et anglais                               | Done        | hreflang réciproques sur 326 pages                 |
| 14  | Titres et descriptions                            | Done        | Tous présents et uniques                           |
| 14  | Pages courtes                                     | Blocked     | 15 pages, contenu à fournir par le client          |
| 15  | Pages prioritaires à soumettre                    | Done        | Rapport, section 10                                |
| 16  | Données structurées                               | In Review   | JSON-LD lisible sur 326 pages                      |
| 16  | Schema Markup Validator et Rich Results Test      | Blocked     | À lancer sur le site après déploiement             |
| 17  | Lisibilité par les moteurs IA                     | In Review   | Effet à mesurer avec Ahrefs                        |
| 18  | Images principales prioritaires                   | In Review   | LCP mobile en baisse sur 4 pages sur 5             |
| 18  | LCP mobile sous 2,5 s partout                     | In Progress | Accueil à 3,2 s sur mobile ralenti                 |
| 18  | Lighthouse, PageSpeed, INP réel                   | Blocked     | Quota dépassé ; données réelles à venir            |
| 19  | IndexNow                                          | In Review   | À lancer après déploiement                         |
| 20  | Vérifications hPanel                              | Blocked     | Accès Hostinger                                    |
| 21  | Procédure Search Console                          | Done        | Rapport, section 10                                |
| 21  | Actions dans Search Console                       | Blocked     | À faire par le responsable du site                 |
| 22  | Formulaires, prérempli, langues, navigation       | Done        | Tests de navigateur, sans vrai envoi               |
| 22  | Envoi réel d’un e-mail                            | Blocked     | À faire après déploiement                          |
| 23  | Tests automatiques contre les régressions         | Done        | `npm run seo:check`, tests unitaires et navigateur |
| 24  | Rapport et tableau                                | Done        | Ces deux fichiers                                  |
| 25  | Déploiement                                       | In Review   | Attend votre validation                            |
