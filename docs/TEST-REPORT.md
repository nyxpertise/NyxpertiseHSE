# Rapport de vérification — 13 décembre 2026

## Résultats réellement obtenus

| Contrôle                                                   | Résultat                                                                                                                                          |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Comparaison avec les URL des sections 4 et 5 de la demande | 132 URL uniques, aucun manque ni ajout dans le périmètre                                                                                          |
| Lint — npm run lint                                        | Réussi, aucune erreur ni avertissement ESLint                                                                                                     |
| TypeScript — npm run typecheck                             | Réussi ; le dernier build a aussi exécuté TypeScript                                                                                              |
| Tests unitaires — npm test                                 | 7 fichiers, 32 tests réussis                                                                                                                      |
| Build — npm run build                                      | Réussi, génération des pages statiques terminée                                                                                                   |
| Tests navigateur Playwright                                | 34 réussis, 2 ignorés intentionnellement, aucun échec final                                                                                       |
| Crawl HTTP hors API                                        | Les 127 pages HTML et les 2 routes techniques répondent 200                                                                                       |
| Trois API                                                  | JSON invalide : 400 ; GET : 405 ; validation/livraison démo testées avec mocks                                                                    |
| Slugs inconnus                                             | 7 cas retournent une vraie réponse 404                                                                                                            |
| Titres et descriptions                                     | Uniques et non vides sur les 127 pages                                                                                                            |
| H1 et canonical                                            | Un H1 par page, canonical cohérent avec le chemin                                                                                                 |
| Liens internes                                             | Tous les liens de pages pointent vers les routes connues ; aucune page orpheline même en excluant le plan HTML comme source de lien               |
| Données structurées                                        | JSON valide, contexte Schema.org ; pas de test d’éligibilité Google revendiqué                                                                    |
| Responsive                                                 | Absence de débordement sur 8 nouveaux templates aux 9 largeurs demandées                                                                          |
| Accessibilité automatisée                                  | Aucun résultat axe sur les critères WCAG 2/2.1/2.2 A/AA exécutés sur les templates testés, desktop et mobile                                      |
| Navigation                                                 | Clavier, tactile, Escape, retour du focus, méga-menu desktop et accordéons mobiles réussis                                                        |
| Formulaires                                                | Erreur fournisseur sans faux succès, saisie préservée, succès mocké suivi d’une réinitialisation, présélection ville/secteur et contexte vérifiés |
| Régression accueil                                         | Les tests de la hero et de son parcours en trois étapes passent sur desktop et mobile                                                             |

Les deux tests ignorés correspondent au second passage mobile du crawl HTTP, indépendant du viewport, et de la matrice responsive déjà exécutée explicitement aux neuf tailles. Ils ne représentent pas une fonctionnalité laissée sans test.

## Périmètre de l’affichage

Les largeurs 320, 375, 390, 430, 768, 1024, 1280, 1440 et 1920 px ont été parcourues pour les pages équipe, accompagnement ISO 45001, formation BRCGS, inspection levage, demande de démonstration, Tanger, FAQ et plan du site. Axe a été exécuté sur ces templates à 390 et 1440 px, ainsi que sur les pages historiques sélectionnées et les menus.

Les captures du service ISO 45001 et des méga-menus desktop/mobile ont été examinées visuellement. Le navigateur interactif fourni par l’environnement était indisponible ; les captures et interactions proviennent des tests Chromium locaux autorisés pour ce projet. Elles ne constituent pas une revue manuelle exhaustive de chacune des 127 pages.

Captures conservées dans [review](review/) : service-desktop.png, service-mobile.png, mega-menu-desktop.png et mega-menu-mobile.png.

## Corrections issues des tests

Une assertion de recherche FAQ utilisait un mot présent dans plusieurs réponses ; elle a été rendue spécifique. Le test de clic hors menu visait une zone couverte par le panneau ; il vise maintenant une zone réellement extérieure. Le test du méga-menu a révélé une fermeture involontaire des sous-groupes : la gestion des événements distingue maintenant les groupes internes et les panneaux principaux. Les groupes sont ouverts sur desktop et présentés comme accordéons sur mobile. La suite finale passe après correction.

Les premières exécutions avec lancement et arrêt automatique de Next via npm sont restées en attente à la fermeture sous Windows. La suite finale a utilisé un serveur de production local lancé séparément et le même fichier de configuration avec PLAYWRIGHT_EXTERNAL_SERVER=true ; elle s’est terminée avec un code de sortie 0. Aucun service externe n’est utilisé par les tests.

## Reproduction sous PowerShell

Après `npm run build`, lancer dans un terminal :

```powershell
node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3100
```

Puis dans un autre terminal :

```powershell
$env:PLAYWRIGHT_EXTERNAL_SERVER = 'true'
$env:PLAYWRIGHT_BROWSERS_PATH = "$PWD\.playwright"
$env:PLAYWRIGHT_JSON_OUTPUT_NAME = "$PWD\.playwright\extension-report.json"
node node_modules/@playwright/test/cli.js test --reporter=list,json
```

Le chemin de navigateur suppose que Chromium est installé dans .playwright, comme dans cet environnement. Sinon installer les navigateurs Playwright ou utiliser leur installation existante. `npm run test:e2e` conserve le lancement automatique par défaut lorsque PLAYWRIGHT_EXTERNAL_SERVER n’est pas défini.

## Limites explicites

- Aucun envoi réel Resend n’a été effectué. Les succès sont mockés ; l’absence de fournisseur et les échecs sont vérifiés sans confirmer un faux envoi.
- Le blocage des doubles soumissions est implémenté par verrou synchrone côté client. Aucun test de charge distribué, audit de sécurité externe ou preuve d’anti-spam à grande échelle.
- Les formulaires n’enregistrent pas les saisies dans localStorage. Aucune vérification juridique définitive ni preuve d’accréditation n’est produite par ces tests.
- Aucun score Lighthouse, LCP, INP ou CLS terrain mesuré ; les objectifs restent à contrôler sur l’hébergement final. Aucun score inventé.
- Axe et les tests clavier ne prouvent pas à eux seuls la conformité WCAG complète. Une revue humaine avec lecteur d’écran et zoom navigateur 200 % reste à faire. Le zoom 200 % n’a pas été testé.
- Pas de test Safari, Firefox, de matériel mobile physique ni de qualité des emails après réception.
- La vérification de sitemap inclut la disponibilité et les tests unitaires des règles de prévisualisation/production. L’environnement local reste volontairement noindex.

Les informations métier et juridiques à confirmer sont listées dans [BUSINESS-VALIDATION.md](BUSINESS-VALIDATION.md).
