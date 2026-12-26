# Audit éditorial NYXPERTISE HSE

Audit et intégration locale du 14 décembre 2026. Les contenus utiles de l’ancien site et des deux présentations sont rattachés à une destination ou à une réserve explicite. Aucun déploiement en production n’a été effectué.

## Contenus intégrés

- Réécriture de **88 fiches de prestations** : introduction et contexte propres au sujet, quatre étapes spécifiques, bénéfice opérationnel et livrables existants débarrassés du texte de remplissage. Les fiches laboratoires conservent le parcours en six étapes et la distinction entre accompagnement et accréditation.
- **25 formations** disposent d’un exemple de mise en pratique adapté au thème. Le public, les prérequis à cadrer, les objectifs et les programmes existants restent présentés dans les emplacements prévus. Aucun tarif, calendrier ou certificat de personne n’a été inventé.
- Les **cinq pôles historiques** utilisent des méthodes différenciées : conseil, audit, formation, inspection et veille. Les cinq catégories complémentaires déjà intégrées ont été contrôlées, avec leurs textes et liens existants.
- Les **neuf pages de certification** précisent leurs publics et les éléments à préparer selon le référentiel. Les responsabilités du cabinet et de LL-C restent séparées.
- La page À propos exprime directement l’approche du cabinet. WORLDLEXNET conserve un parcours distinct de LEGANYX ; le texte destiné au visiteur ne décrit plus les opérations de migration du site.
- Le guide d’audit reprend un repère vérifié sur ISO 19011:2026. Les trois articles déjà publiés, les quinze secteurs et les sept pages locales ont été conservés. Aucune agence ni mission locale supplémentaire n’est revendiquée.

Les **huit fichiers source ajoutés ou modifiés** par cette phase sont listés dans [audit-summary.json](audit-summary.json). Deux fichiers de données éditoriales ont été ajoutés ; aucun nouveau composant, aucune route publique, aucun style ni aucune dépendance du projet n’ont été ajoutés. Les documents d’audit et scripts de vérification sont séparés des données publiques.

## Livrables et couverture

| Livrable | Contenu |
| --- | --- |
| [SOURCES.md](SOURCES.md) | Sources réellement consultées, identité du domaine, limites d’accès, cinq liens PDF et empreintes |
| [CONTENT-MATRIX.md](CONTENT-MATRIX.md) | 596 unités : présentations, pages anciennes, encadrés, références normatives et pages de brochures/catalogue |
| [ENDPOINTS.md](ENDPOINTS.md) | Vérification inverse par endpoint : template, fichiers de texte/données, sources, publication et réserves |
| [LEGACY-MIGRATION.md](LEGACY-MIGRATION.md) | 165 réponses/tentatives publiques, aliases, archives, erreurs et destinations recommandées |
| [SEO-METADATA.md](SEO-METADATA.md) | H1, titres, métadescriptions et canonical extraits des 159 pages du build |
| [CONFLICTS.md](CONFLICTS.md) | Versions contradictoires, décision appliquée et preuves précises à demander |
| [DRAFTS.md](DRAFTS.md) | Certification ISO 37301, reprise des articles, SMETA et ressources historiques non publiées |
| [verification.json](verification.json) | Résultats des contrôles automatisés du contenu généré et de la préservation des fichiers |

Les versions JSON permettent de filtrer et reprendre chaque ligne. La matrice compte **261 unités intégrées**, **185 partiellement reprises**, **143 à confirmer**, **5 en brouillon** et **2 classées sans contenu métier supplémentaire**. Les répétitions et les doubles exemplaires PDF restent identifiables ; ces nombres ne représentent pas autant de pages ou de prestations distinctes.

Les **165 endpoints convenus** ont tous un statut : **164 servis** (159 pages HTML, 2 routes techniques et 3 API) et **SMETA en brouillon**. La candidature commerciale ISO 37301 constitue une entrée supplémentaire du rapport, sans création d’URL publique. Les URLs publiées ont été préservées ; les correspondances anciennes sont des recommandations, sans redirection appliquée.

## Sources et réserves métier

P1 est disponible dans l’annexe du README et dans le texte fourni par le client. P2 est le PDF de onze pages transmis dans Downloads, avec des métadonnées du 13 décembre 2026. L’ancien site identifié est **nyxpertisehse.com**, encore servi par WordPress/Colibri et distinct du site Next.js local. Le domaine expertisehse.com n’a pas pu être identifié comme une source accessible du cabinet.

Les menus, sous-menus, archives et liens internes accessibles ont été parcourus ; les cinq PDF liés répondent et représentent trois fichiers distincts. Les données de sitemap/API anciennes renvoient souvent la page d’accueil en HTML, malgré un statut 200. L’archive auteur répond 403, et un aperçu Colibri répond 500. Aucun contournement ni accès privé n’a été utilisé. La comparaison des contenus exclusivement chargés par un script tiers n’est pas établie ; les textes métier analysés sont présents dans le HTML collecté.

Les chiffres de P2 restent désactivés faute d’attribution. L’inspection reste un **pôle en développement**. Les variantes d’adresse, de courriel, de fonction et d’identité juridique sont consignées ; les données du dépôt ont été conservées sans prétendre les avoir nouvellement authentifiées. Les qualifications individuelles, témoignages, programmes réglementés et conditions de financement historiques n’ont pas été convertis en promesses commerciales.

La page officielle [LL-C ISO 37301](https://ll-c.net/certification/iso-37301/) confirme une offre internationale. Le périmètre local et le mandat de NYXPERTISE HSE restent à établir avant une nouvelle page commerciale. Le statut d’[ISO 19011:2026](https://www.iso.org/standard/19011) et le domaine des [dispositifs médicaux d’ISO 13485](https://www.iso.org/standard/13485) ont été vérifiés auprès d’ISO. Aucune obligation légale précise issue des anciens textes n’a été publiée sans cette validation.

## Vérifications observées

| Contrôle | Résultat |
| --- | --- |
| `npm run lint` | Réussi, zéro avertissement |
| `npm run typecheck` | Réussi |
| `npm test` | 36 tests réussis, 8 fichiers |
| `npm run build` | Réussi ; toutes les pages statiques générées |
| Contenu et liens du build | 159 pages ; 35 870 occurrences de liens internes ; 346 ancres ; aucune destination ou ancre manquante |
| Métadonnées | Un H1 par page ; aucun titre ni aucune métadescription dupliqués |
| Préservation | 14 fichiers protégés identiques à la copie initiale ; structure des balises JSX et classes identique sur les 4 fichiers TSX modifiés |
| PDF | 5 réponses 200 lors de la collecte ; signature PDF vérifiée ; D1=D2 et D4=D5 par SHA-256 |
| Rendu | 14 captures avant et 14 après : 7 templates, largeurs 1440 et 390 px ; aucun débordement horizontal détecté |
| E2E | 39 contrôles distincts réussis après reprise isolée ; 3 exclusions prévues ; incidents initiaux consignés ci-dessous |

Les captures ont été comparées visuellement sur l’accueil, une prestation ISO, le pôle laboratoires, une certification, un secteur, WORLDLEXNET et les guides, en desktop et mobile. Les déplacements verticaux observés suivent la longueur des textes ; les classes, styles, images, boutons et structures restent identiques. Le badge de développement visible dans certaines captures initiales ne fait pas partie du site et n’existe pas dans le rendu de production.

L’instance locale est configurée avec **SITE_INDEXABLE=false** : le sitemap servi est donc vide et les pages sont en noindex. Le registre SEO contient **148 pages éligibles** à l’indexation lorsque la configuration de production l’autorisera ; les brouillons et sept pages locales ne deviennent pas indexables. Cette protection locale n’a pas été modifiée.

La suite E2E initiale a obtenu **38 réussites, 3 exclusions prévues et 1 échec** : le crawl global a dépassé son délai lors du POST invalide de contrôle. Une reprise sur la même instance a rencontré **429** après les sollicitations successives. Des requêtes indépendantes, dont un nouveau contexte Playwright, ont confirmé une réponse **400** au corps invalide ; les trois API ont répondu 400 au contrôle direct. Aucun changement n’a été apporté à leur code ou à leur limitation.

**Reprise isolée après redémarrage de l’instance locale : réussie en 2,7 minutes.** Le même test a validé les 159 pages, leurs métadonnées et liens, les routes techniques, les trois réponses API 400/405 et les vraies 404. Le bilan cumulé est de **39 contrôles distincts réussis et 3 exclusions prévues**, avec les deux incidents initiaux conservés dans le compte rendu ; il ne s’agit pas d’affirmer que la première exécution complète était entièrement verte. Voir [e2e-results.json](e2e-results.json).

Les tests d’interaction de formulaire simulent les réponses de livraison ; ils ne démontrent pas une délivrabilité réelle des courriels. Les API, validations, étapes de formulaire et mécanismes d’envoi sont inchangés. Le serveur de développement reste disponible sur http://localhost:3000 ; aucune publication distante n’a été lancée.
