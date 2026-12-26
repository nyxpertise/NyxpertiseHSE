# Nouvelles activités — 14 décembre 2026

## Périmètre

Les 33 routes proposées ont été comparées à l’inventaire existant : aucune n’était présente. **32 pages supplémentaires sont publiées dans le code local ; SMETA reste en brouillon**. Aucune URL historique ni API n’est supprimée ou renommée.

Le total est de 162 pages HTML, 2 routes techniques et 3 API : 167 endpoints publiés, hors icône et ressources statiques. L’inventaire exact est dans [new-activity-routes.json](new-activity-routes.json) et les métadonnées extraites du build dans [NEW-ACTIVITIES-SEO.md](NEW-ACTIVITIES-SEO.md).

## Pages et contenus ajoutés

- Lean Management : rubrique principale et 4 fiches sur le management stratégique, l’excellence organisationnelle, l’optimisation des processus et la performance opérationnelle.
- Produits : 2 pages distinctes pour l’accompagnement au marquage CE et à la certification de produits, avec une distinction explicite entre accompagnement, évaluation et décision par les organismes compétents.
- Expertise laboratoires : rubrique principale et 8 fiches, dont ISO/IEC 17025, préparation SEMAC, métrologie, équipements, méthodes, incertitudes, audit interne et comparaisons interlaboratoires.
- Environnement/QHSE : rubrique principale et 4 fiches, couvrant déchets/rejets, impacts, risques opérationnels et continuité d’activité. Les liens avec les prélèvements, les analyses et la surveillance environnementale sont explicités.
- Normes : accompagnements ISO 22301 et ISO 37301 ; page de certification ISO 22301. ISO/IEC 17025 reste dans l’expertise laboratoires.
- Formations : ISO/IEC 17025, métrologie et gestion des non-conformités, avec objectifs, prérequis, publics, programme, exercices, simulations et formulaires.
- Secteurs : laboratoires d’essais/étalonnage, laboratoires environnementaux, organismes techniques et institutions publiques ; services, normes et formations associés et formulaires contextualisés.
- WORLDLEXNET : présentation distincte, usages de veille et conformité, FAQ, liens associés et formulaire de demande d’informations. LEGANYX est conservé, sans relation technique inventée avec WORLDLEXNET.

La méthodologie laboratoire comporte les six étapes demandées : diagnostic initial, coordination, accompagnement, audit interne, conseil en amélioration et préparation à l’évaluation externe. Le rôle d’accompagnement du cabinet est distingué de la décision du SEMAC.

## Éléments existants enrichis

L’accueil reprend les cinq nouvelles activités avec les cartes et la grille existantes. La section de présentation de l’approche est enrichie pour couvrir les environnements industriels et portuaires, les différentes tailles d’entreprises, les référentiels internationaux, l’expérience au Maroc et en Afrique et les partenariats.

La page À propos conserve les personnes, les photos et la signature principale. La nouvelle signature et les domaines laboratoire, métrologie, organisation, produits et organismes techniques sont ajoutés.

Les références affichées ISO/IEC 27001 ont été corrigées en conservant leurs slugs. Les recherches sur les autres erreurs typographiques listées dans la demande n’ont pas relevé d’autre occurrence incorrecte dans les sources du site. Aucun millésime de norme non vérifié n’est ajouté.

## Formulaire et navigation

Le formulaire Hero conserve exactement six cartes, ses styles, dimensions CSS, animations et trois étapes. Expertise laboratoires remplace uniquement la carte LEGANYX. LEGANYX, WORLDLEX et WORLDLEXNET figurent dans les options de Veille & conformité. Chaque catégorie comporte « Autre besoin ». L’inspection conserve « Pôle en développement » et sa réserve sur les autorisations et accréditations.

Les sous-services sont adaptés à chaque catégorie. Les coordonnées, les validations, les endpoints et le comportement de soumission sont conservés. Le champ facultatif `subservice`, limité à 200 caractères, est validé côté client et serveur puis inclus dans l’email ; les précisions restent aussi présentes dans le message. Les nouvelles normes sont acceptées dans `standard`.

Le méga-menu conserve son composant et son style. Les laboratoires sont placés en évidence ; les autres nouvelles activités sont regroupées pour limiter la surcharge. Les anciennes rubriques restent accessibles, les secteurs et ISO 22301 sont ajoutés automatiquement et WORLDLEXNET est ajouté aux solutions et au footer.

## Architecture et composants

Aucune dépendance ni technologie n’a été ajoutée. Les routes dynamiques, ServiceDetail, OfferingDetail, EditorialPage, PageHero, InquiryForm, FaqList, RelatedLinks et ServiceCard sont réutilisés.

- `new-activities.ts` : activités, contenus, méthode laboratoire et brouillon SMETA.
- `service-extensions.ts` et `service-details.ts` : prestations, méthodes, pédagogie et cas pratiques.
- `standards.ts` : références utilisables et orientation vers la bonne rubrique.
- `services.ts`, `certifications.ts`, `sectors.ts`, `sector-links.ts`, `extended-pages.ts` : données et relations.
- `hero-project-journeys.ts` et `hero-project-form.tsx` : six catégories et transmission du sous-service.
- `navigation.config.ts`, `site-footer.tsx`, accueil, À propos, pages secteur et solutions : intégration dans les interfaces existantes.
- `inquiry.ts`, `email.ts` : contexte supplémentaire, sans changement d’API.
- `routes.config.ts` : registre public complété ; sitemap et plan HTML en bénéficient automatiquement.

Les styles du site et de la Hero n’ont pas été modifiés. Les nouvelles fiches réutilisent les sections et classes déjà disponibles.

## Brouillon et confirmations

SMETA est préparé dans `draftActivities` : enjeux sociaux, conditions de travail, santé-sécurité, environnement, éthique des affaires, préparation, objectifs, livrables et FAQ. La route `/services/audit-certification/audit-smeta` reste en 404 publique ; elle ne figure ni dans le menu, ni dans le formulaire, ni dans le sitemap. Sa publication dépend de la confirmation de la nature et du périmètre de la prestation. SMETA n’est pas présenté comme une certification ISO.

Les quatre statistiques sont centralisées dans `companyStatistics`, avec `enabled: false`. Leur attribution à l’entreprise, au fondateur ou à l’équipe doit être confirmée avant activation.

La qualification « représentant non exclusif » de LL-C Certification n’est pas ajoutée sans preuve contractuelle. Les périmètres effectivement disponibles, dont ISO 22301, restent à confirmer avec l’organisme. Aucune page de certification ISO 37301 n’est publiée. Aucun statut d’organisme notifié CE, d’organisme d’accréditation ou de laboratoire accrédité n’est attribué au cabinet.

Les modalités exactes du relais WORLDLEX, la couverture pays/textes et les fonctionnalités contractuelles WORLDLEXNET doivent être validées avec le partenaire. Aucun prix, date, durée, attestation individuelle IRCA ou garantie de résultat n’est inventé.

La configuration Resend reste nécessaire pour les envois réels. Les tests utilisent des mocks, sans transmettre de demandes commerciales.

## Sources de vérification

- [Ministère de l’Industrie — accréditation et SEMAC](https://mcinet.gov.ma/fr/content/qualite-et-surveillance-des-marches/accreditation) : rôle d’accréditation et domaines des laboratoires.
- [ISO — liste des normes de systèmes de management](https://www.iso.org/management-system-standards-list.html) : références ISO 22301 et ISO 37301 ; consultation via les résultats disponibles, accès direct limité dans l’environnement.
- [Union européenne — marquage CE](https://europa.eu/youreurope/business/product-rules-compliance/general-product-compliance/ce-marking/indexamp_fr.htm) : distinguer exigences du produit, évaluation et responsabilités.
- [WORLDLEX](https://www.worldlex.net/) et [présentation des usages de conformité](https://www.worldlex.net/fr/conformite-penale/) : existence de WorldlexNet et finalité de gestion des exigences ; périmètre présenté complété par les éléments fournis par le client.
- [Sedex — SMETA](https://www.sedex.com/what-we-do-at-sedex/) : audit social et éthique, distinct d’une certification.

## Vérifications

Les résultats détaillés de la dernière exécution sont consignés dans NEW-ACTIVITIES-TESTS.md. Le lint, TypeScript, les tests unitaires et le build ont été exécutés. Les vérifications navigateur couvrent le routage, les métadonnées, les liens, les formulaires, les menus et le responsive. Les scores Lighthouse et la conformité WCAG complète ne sont pas revendiqués sans mesure et revue dédiées.
