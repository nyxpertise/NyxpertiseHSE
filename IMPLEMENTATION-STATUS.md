# Extension NYXPERTISE HSE

- [x] Lecture du cahier des charges et audit de la stack, routes, composants, API et SEO.
- [x] Identification des modifications déjà présentes : elles sont conservées.
- [x] Inventaire automatique : 65 pages existantes + 62 pages nouvelles + 2 routes techniques + 3 API = 132 endpoints, sans écart.
- [x] Données éditoriales et templates spécialisés.
- [x] Pages entreprise, services, certification, formation, inspection, veille.
- [x] Solutions, démonstration, pages locales, ressources et FAQ.
- [x] Formulaires contextualisés et API démonstration.
- [x] Navigation, footer, SEO et maillage.
- [x] Tests : 32 tests unitaires, 34 tests navigateur réussis, 2 doublons ignorés ; lint, TypeScript et build réussis.
- [x] Captures desktop/mobile et menu examinées ; neuf largeurs vérifiées automatiquement sur huit templates.
- [x] Documentation et rapport : docs/DELIVERY.md et docs/TEST-REPORT.md.

Contraintes : aucune modification de la hero d’accueil, aucune identité d’équipe ou habilitation inventée, aucune livraison email simulée. Les variables Resend et les validations métier restent nécessaires avant production.

## Reprise avant publication

- [ ] Valider les éléments de docs/BUSINESS-VALIDATION.md.
- [ ] Configurer Resend et réaliser un test de réception autorisé avec le client.
- [ ] Adapter la protection partagée au nombre d’instances de l’hébergement.
- [ ] Valider le contexte local avant levée des noindex des villes.
- [ ] Effectuer une revue juridique, des mesures Lighthouse/CWV et une revue manuelle approfondie d’accessibilité avant publication.
- [ ] Déployer uniquement après validation du client.
