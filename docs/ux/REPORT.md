# Refonte UX/UI — NYXPERTISE HSE

Travail réalisé dans le dépôt le 14 décembre 2026, avec conservation des URLs, contenus métier, coordonnées, métadonnées et contrats API. La refonte couvre les composants partagés et toutes les familles de pages. Aucun déploiement distant n’a été effectué.

## Audit initial

Le projet a été lancé et les 159 pages publiques ont été associées à leur template. Une copie initiale du code et des captures a été conservée avant modification. L’inventaire des routes et fichiers est fourni dans [ROUTES.md](ROUTES.md).

La palette existante a été conservée : marine `#062d59`, bleu profond `#052446`, bleu `#0073b9`, cyan `#48b9ee`, texte `#142e4a`, texte secondaire `#607184`, bordures `#e1e8ef` et fond clair `#f4f8fc`. La police locale Geist, les icônes Lucide et les fichiers du logo restent en place. Aucune dépendance n’a été ajoutée.

Les principales difficultés observées étaient les petits libellés du formulaire Hero, les mots coupés sur ses trois colonnes à faible largeur, le menu de services très dense, les erreurs de formulaire peu localisées, les fiches longues sans accès rapide aux sections et les images de bâtiment répétées sur des sujets sans rapport. Le contrôle initial ne détectait pas de débordement horizontal ; les améliorations portent donc aussi sur la lisibilité et le parcours, au-delà de ce seul indicateur.

## Changements livrés

| Ensemble | Mise à jour |
| --- | --- |
| Système visuel | Conteneurs, hiérarchie des titres, largeur de lecture, espacements, rayons, bordures, cartes, boutons et focus harmonisés dans `src/app/ux.css`, en réutilisant la palette |
| Header et navigation | Accès direct aux dix grandes rubriques ; sous-services depuis les pages parentes ; menu mobile plus lisible, états actifs, clavier, Échap, clic extérieur et retour du focus |
| Footer | Groupes plus courts, accès direct au devis et au contact, coordonnées conservées, services et liens légaux accessibles au clavier |
| Accueil | Offre explicitée dès le premier écran ; CTA vers le formulaire ; composition et carte de demande rééquilibrées |
| Hero | Trois étapes conservées ; six catégories inchangées ; cartes à deux colonnes sur petit écran ; libellés plus grands ; progression lisible ; conservation des valeurs et nettoyage des réponses dépendantes devenues inapplicables |
| Formulaires | Coordonnées essentielles en premier ; labels visibles ; contrôles de 50 px ; erreurs près des champs et associations ARIA ; focus sur le premier champ erroné ; envoi désactivé pendant la requête ; retour d’état et conservation après échec |
| Introductions de pages | `PageHero` propose une présentation claire avec visuel contextuel facultatif ; retrait du grand marquage décoratif et des fonds photographiques systématiques |
| Prestations et formations | Accès rapide à objectif, public, méthode, livrables, FAQ et demande ; cartes, étapes, liens associés et bloc de contact harmonisés ; CTA de programme sur les formations |
| Certifications | Distinction entre accompagnement NYXPERTISE HSE et certification LL-C affichée avant l’argumentaire ; référentiels et contenu conservés |
| Laboratoires, Lean, QHSE et produits | Même système de lecture et de contact ; présentation sans photo lorsqu’aucune image pertinente n’est disponible |
| Inspection | Mention « Pôle en développement » et demandes d’informations conservées ; aucune disponibilité ou habilitation supplémentaire annoncée |
| Secteurs et zones | Styles et repères communs ; images d’introduction limitées aux contextes pertinents ; archive photographique entière sur les activités portuaires |
| Solutions, articles et ressources | Hiérarchie, listes, cartes d’articles, liens et accordéons harmonisés ; LEGANYX, WORLDLEX et WORLDLEXNET gardent leurs rôles et destinations |
| Contact, devis, démo, légal et 404 | Même système visuel ; trois sorties utiles depuis la 404 : accueil, services et contact |

Les fichiers applicatifs concernés sont listés dans [verification.json](verification.json). Les modifications passent notamment par `SiteHeader`, `SiteFooter`, `PageHero`, `ServiceCard`, `HomePageContent`, `HeroProjectForm`, `InquiryForm`, `ServiceDetail`, `OfferingDetail`, les templates certification/secteur et les nouveaux auxiliaires `FieldError` et `useFormValidation`. Les autres pages bénéficient des composants et styles partagés.

## Photographies

Trois fichiers du site historique ont été repris, optimisés en WebP et intégrés au stockage local existant :

- Prévention industrielle : prestations d’audit, de formation, d’inspection et QHSE, ainsi que le secteur industriel — 54 destinations.
- Travail en équipe : conseil ISO, veille, Lean Management et secteur tertiaire — 35 destinations.
- Rencontres de terrain : page des activités portuaires — 1 destination, photographie affichée entière avec une légende d’archive.

Les sources exactes, sujets, dimensions, poids et pages de destination sont dans [PHOTOS.md](PHOTOS.md) et [photos.json](photos.json). Les portraits sans association nominative établie, les visuels générés identifiables comme tels et les montages de qualifications n’ont pas été utilisés comme photos authentiques. Aucun nom ni rôle n’a été attribué aux personnes de la nouvelle archive. Les photographies existantes et le logo n’ont pas été remplacés.

Les images utilisent `next/image`, des tailles adaptées et un chargement différé sous le premier écran. Les visuels principaux disposent d’un préchargement. Aucun visuel de laboratoire n’a été inventé : la page fonctionne sans photo d’introduction.

## Animations

Les transitions de cartes, boutons et sélections utilisent principalement l’opacité et les transformations. Le changement d’étape du Hero et l’ouverture du menu mobile sont animés sur environ 180 ms. Les FAQ des fiches et du répertoire bénéficient d’une transition d’ouverture et de fermeture lorsque le navigateur prend en charge les propriétés CSS correspondantes ; leur fonctionnement natif ne dépend pas de cette animation.

Le contenu essentiel n’est pas masqué dans l’attente d’un script de révélation. `prefers-reduced-motion` supprime les animations et le défilement animé. Aucune nouvelle bibliothèque d’animation ni animation permanente n’a été ajoutée.

## Vérifications

| Contrôle | Résultat observé |
| --- | --- |
| Build de production | Réussi ; génération des pages statiques et TypeScript validés |
| `npm run typecheck` | Réussi |
| `npm run lint` | Réussi, zéro avertissement |
| `npm test` | 36 tests unitaires réussis |
| E2E | 53 contrôles distincts réussis après correction de la synchronisation de deux tests ; 3 exclusions prévues |
| Routes et SEO | 159 pages contrôlées ; H1, titre, métadescription et canonical préservés pour chacune |
| Liens | 26 222 occurrences de liens internes et 875 ancres contrôlées dans le build ; aucune destination absente |
| Responsive | 31 pages représentatives × 7 largeurs, avant et après ; aucun débordement horizontal ni image cassée détectés |
| Accessibilité | Contrôles axe sur les templates représentatifs et les états interactifs ; clavier, menus, formulaires, accordéons et footer exercés |
| Variantes | Titres longs, pages sans photo, photographie non recadrée, erreurs, chargement, succès et réduction du mouvement vérifiés |
| Reflow | Contrôle à 720 px CSS avec DPR 2, correspondant à la géométrie d’un affichage 1440 px à 200 % ; ce n’est pas un essai manuel sur téléphone physique |

Les largeurs contrôlées sont **320, 375, 390, 768, 1024, 1440 et 1920 px**. Les routes non échantillonnées directement dans les captures ont été contrôlées par le crawl HTTP/SEO et rattachées à leur famille de templates. Aucune route publique enregistrée n’est restée inaccessible.

Les quatre parcours suivants ont été exercés sur desktop et mobile, depuis la navigation jusqu’au retour d’envoi : accompagnement ISO 9001 ; préparation à l’accréditation SEMAC ; formation aux risques professionnels ; découverte de LEGANYX et demande de démonstration. Les échecs simulés, la conservation des saisies, les paramètres de demande et la confirmation ont été vérifiés. Un test complémentaire vérifie le téléphone invalide, l’état de chargement, le focus du retour d’envoi et la navigation du footer au clavier.

Deux tests de parcours ont initialement cliqué sur le CTA de la page parente avant la fin de la navigation vers la fiche. Une attente explicite de l’URL cible a été ajoutée au test. Les 14 contrôles ciblés ont ensuite tous réussi. Le détail des exécutions est conservé dans [e2e-results.json](e2e-results.json) ; le bilan ci-dessus est un bilan de contrôles distincts, pas une présentation de la première passe comme entièrement réussie.

## Comparaisons et performances

Les comparaisons sont fournies avec l’état initial à gauche et le nouvel état à droite : [accueil mobile](screenshots/compare-home.webp), [prestation](screenshots/compare-offering.webp), [laboratoires](screenshots/compare-laboratory.webp), [contact](screenshots/compare-contact.webp) et [FAQ](screenshots/compare-faq.webp). La [planche des 31 variantes](screenshots/overview.webp) permet de vérifier la cohérence des familles. Les captures complètes restent disponibles dans `.playwright/ux-before` et `.playwright/ux-after`.

Les mesures locales avant/après, leurs conditions et limites sont détaillées dans [PERFORMANCE.md](PERFORMANCE.md), avec leurs données brutes dans [performance.json](performance.json). La mesure finale a été effectuée hors exécution des tests navigateur. Le tableau présente le LCP, le CLS, les ressources et les images pour l’accueil, ISO 9001, les laboratoires et le contact. Les variations du LCP restent des observations locales, sans conclusion sur le terrain.

## Points restant ouverts

La livraison réelle des courriels n’a pas été déclenchée : les tests de parcours interceptent les réponses API. Ils valident les états et les contrats, sans démontrer la délivrabilité de la configuration de messagerie. Les constats métier antérieurs concernant les coordonnées, qualifications, chiffres et périmètres commerciaux restent dans le [registre éditorial](../editorial/CONFLICTS.md) ; la refonte visuelle ne les transforme pas en informations confirmées.

La prévisualisation conserve sa configuration d’indexation et aucun déploiement n’a été lancé. Les mesures ne sont pas des scores Lighthouse ni des données de réseau mobile réel. Le site reste accessible sur http://localhost:3000.
