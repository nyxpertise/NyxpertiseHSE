# Vérifications des nouvelles activités — 14 décembre 2026

| Contrôle réellement exécuté              | Résultat                                                                                                                                                         |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inventaire des 33 routes supplémentaires | 32 publiques, 1 brouillon SMETA ; aucune existante auparavant, aucun manque                                                                                      |
| TypeScript — npm run typecheck           | Réussi                                                                                                                                                           |
| Lint — npm run lint                      | Réussi, aucune erreur ni avertissement                                                                                                                           |
| Unitaires — npm test                     | 8 fichiers, 36 tests réussis                                                                                                                                     |
| Build de production — npm run build      | Réussi ; 167 entrées générées, y compris les routes techniques et internes de Next.js                                                                            |
| Playwright sur le build de production    | 39 tests réussis, 3 ignorés intentionnellement, aucun échec                                                                                                      |
| Crawl des pages publiées                 | 159 pages HTML et 2 routes techniques accessibles ; un H1, titre et description uniques, canonical cohérent, Open Graph et Twitter présents                      |
| Liens internes et pages orphelines       | Aucun lien de page inconnu ni page orpheline détecté, même sans compter le plan HTML comme source de lien                                                        |
| Formulaires                              | Six choix Hero, sous-service laboratoire dans le payload, LEGANYX sous Veille, conservation de la saisie en cas d’erreur et réinitialisation après succès mocké |
| Backend                                  | Nouveau service, sous-service et norme ISO/IEC 17025 acceptés et transmis à l’adaptateur mocké ; endpoints inchangés                                             |
| Publication                              | SMETA et /certifications/iso-37301 répondent 404, absents des offres et du sitemap                                                                               |
| Statistiques                             | Données présentes en configuration, désactivées et absentes de l’accueil                                                                                         |
| Méthode laboratoire                      | Six étapes présentes et testées                                                                                                                                  |
| Responsive et accessibilité automatisée  | Pas de débordement et aucun résultat axe sur les critères exécutés pour les templates testés                                                                     |

Les trois tests ignorés correspondent à des secondes exécutions mobiles d’un crawl HTTP indépendant du viewport et de deux matrices responsive qui exercent déjà explicitement les largeurs mobiles et desktop. Ils ne masquent aucun échec.

Les nouveaux templates laboratoire, incertitudes, marquage CE, formation ISO/IEC 17025, laboratoire environnemental et WORLDLEXNET ont été parcourus à 320, 390, 768, 1280 et 1440 px. Les tests historiques conservent leurs neuf largeurs sur les templates représentatifs, les contrôles clavier, tactile et Escape, et le parcours de la Hero. Les captures laboratoire desktop/mobile et le méga-menu ont été examinés visuellement. Les captures sont conservées dans `docs/review/new-activities/`.

L’inventaire est reproductible avec `node scripts/audit-activities.mjs --seo` après un build. Le compte rendu machine est conservé dans [new-activities-test-summary.json](new-activities-test-summary.json). Le test de crawl porte sur la liste réelle `pageRoutes` ; son ancien libellé « 129 routes » dans le rapport machine provenait de la première extension et a été renommé dans le code, sans modification de sa logique.

La suite Playwright a utilisé le serveur Next de production lancé séparément sur le port 3100, `PLAYWRIGHT_EXTERNAL_SERVER=true`, Chromium installé dans `.playwright`, et les paramètres existants du projet. Elle s’est terminée avec le code 0.

Les règles de sitemap sont vérifiées avec un environnement d’indexation simulé dans les tests unitaires. Le serveur local reste volontairement non indexable. Aucun secret ni configuration de production n’a été modifié.

Limites : aucun envoi commercial réel, tous les succès d’envoi des tests sont mockés. Aucun audit de sécurité externe, score Lighthouse, résultat Core Web Vitals terrain, test Safari/Firefox ni conformité WCAG complète n’est revendiqué. Les contrôles automatisés ne remplacent pas la validation métier, la revue des périmètres partenaires ou une revue humaine approfondie d’accessibilité.
