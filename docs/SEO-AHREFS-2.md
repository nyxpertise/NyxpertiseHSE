# Deuxième passage SEO : rapport Ahrefs du 21 décembre 2026, 18 h 31

Vérifications faites sur le site en ligne, puis sur la version de production construite avec les corrections.

## Constats

| Point du rapport                            | Constat                                                                                                                                                                                              | Suite                                                              |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| HTML : 1 020 → 326                          | 1 020 = 2 × 510 : le site était compté avec et sans `www`, et 184 des 510 adresses étaient des variantes de `/contact`. Les 326 vraies pages d’avant existent toutes et répondent 200. Aucune perte. | Rien à corriger                                                    |
| 3 redirections                              | `http://` → `https://`, `http://www` → `https://www`, `https://www` → domaine sans www                                                                                                               | Nécessaires, conservées                                            |
| 1 chaîne                                    | `http://www` → `https://www` → `https://nyxpertisehse.com`. La première étape est faite par Hostinger avant d’atteindre le site.                                                                     | Pas corrigeable dans le code, voir plus bas                        |
| 22 pages `noindex, follow`                  | 11 par langue : 3 pages légales, démonstration LEGANYX, 7 zones                                                                                                                                      | 8 exclusions conservées, 14 pages de zones enrichies puis indexées |
| Canoniques, hreflang, sitemap, robots       | Chaque page a son adresse canonique, les langues se répondent, 318 adresses au sitemap (304 avant les zones), aucune page `noindex` dedans, aucun en-tête `X-Robots-Tag` en production               | Corrects                                                           |
| 120 titres et 178 descriptions modifiés     | Nos corrections précédentes. Titres de 60 caractères au plus, descriptions de 120 à 160, aucun doublon                                                                                               | Corrects                                                           |
| 292 pages modifiées non envoyées à IndexNow | IndexNow prévient Bing, Yandex et d’autres moteurs, pas Google                                                                                                                                       | Commande ajoutée                                                   |
| Machine Readability 17/100                  | Ahrefs indique que cette rubrique signale les pages sans données structurées adaptées ; il ne publie pas le calcul du score. 68 pages ne disaient pas leur type principal                            | Type ajouté sur ces pages                                          |

## Corrections

- **Données structurées** : accueil, listes, contact, devis, LEGANYX, veille, plan du site, pages légales, démonstration et inspection ont maintenant un type (`WebPage`, `AboutPage`, `CollectionPage`, `ContactPage`). La FAQ décrit ses questions (`FAQPage`), les zones leur prestation et leur ville (`Service`). L’inspection reste une page et non un `Service`, car l’activité est en développement.
- **Zones d’intervention** (7 pages, 2 langues) : H1, titre de recherche, contexte local, priorités, quatre prestations liées avec leur raison, référentiel, secteurs et questions propres à chaque zone. Un test refuse les textes répétés d’une ville à l’autre. Aucune agence, adresse ou référence client n’a été ajoutée.
- **IndexNow** : `npm run indexnow`, à lancer une fois la nouvelle version en ligne. La commande lit les pages du sitemap, n’annonce que celles dont le texte a changé et garde la liste dans `.indexnow.json` (non versionné). `npm run indexnow -- --dry-run` montre la liste sans rien envoyer. Le fichier de clé dans `public/` est public par principe.

Contexte local vérifié auprès de : [CRI Casablanca-Settat](https://www.casainvest.ma/fr), [ministère de l’Industrie, offshoring](https://mcinet.gov.ma/en/content/industry-0/offshoring), [Tanger Automotive City](https://industrial-estate.gov.ma/fiche-zone.php?area=0&id=226&lang=fr&nature_offer=-1), [CDG, Atlantic Free Zone](https://www.cdg.ma/fr/atlantic-free-zone), [La Vie éco, Agropole Souss-Massa](https://www.lavieeco.com/affaires/agropole-souss-massa-lancement-de-la-commercialisation-de-la-2eme-tranche/), [HCP, région de Marrakech](https://www.hcp.ma/region-marrakech/attachment/2853067).

## Indexation des zones

Le 21 décembre 2026, la couverture des 6 villes et des zones industrielles a été confirmée. Les 14 pages sont en `index, follow` et figurent dans le sitemap et `/llms.txt`. Pour retirer une zone des résultats, mettre `validated: false` dans `src/content/locations.ts` : les deux langues suivent.

## Reste à faire

- Client : relire les textes des zones.
- Chaîne `http://www` : sans danger. Pour la supprimer, il faudrait que Hostinger envoie directement `http://www` vers `https://nyxpertisehse.com` ; à demander à leur support.
- Score Machine Readability : effet à confirmer par une nouvelle analyse Ahrefs.
- Health Score : aucune page en erreur dans nos contrôles ; à confirmer aussi par Ahrefs.
