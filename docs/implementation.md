# NYXPERTISE HSE — implémentation

Le cahier des charges du client est conservé dans `README.md`. Le logo et les
coordonnées ont été fournis par le client. Aucun site existant n’a été analysé.

## Démarrage

Node.js 24 et npm 11 sont requis. Installer avec `npm ci`, copier `.env.example`
vers `.env.local`, puis lancer `npm run dev`. La commande `npm run build` génère
le site et `npm start` démarre la version de production.

## Architecture

- `src/app` : routes, génération des paramètres statiques et métadonnées.
- `src/features` : accueil, présentation des prestations, secteurs, contact,
  présentation de la solution et traitement des demandes.
- `src/components` : composants visuels partagés, navigation, formulaires et SEO.
- `src/content` : données commerciales, coordonnées, référentiels, secteurs et
  guides éditoriaux. Modifier ces fichiers pour faire évoluer le contenu.
- `src/services/email.ts` : adaptation au fournisseur d’envoi, isolée côté serveur.
- `src/lib` : validation Zod, limitation des demandes et utilitaires SEO.

Les pages publiques sont statiques. Seuls la navigation interactive, le filtre
des secteurs, les formulaires et la frontière d’erreur utilisent du JavaScript
client. La page d’accueil reçoit l’aperçu de la solution depuis la route pour
éviter une dépendance entre les features accueil et solutions.

## Contenus et images

La palette reprend les bleus du logo ; les couleurs de texte sont ajustées pour
le contraste. Les photographies sont des illustrations, sans référence à de
vrais clients ou à des missions réalisées. Le panneau LEGANYX est un aperçu
illustratif, distinct d’une application opérationnelle. Les guides constituent
des propositions éditoriales à faire relire avant publication.

Le logo se trouve dans `public/images/brand/nyxpertise-logo.jpeg`. Les images de
démonstration sont hébergées localement dans `public/images`. Sources :

- Chantier : https://images.unsplash.com/photo-1504307651254-35680f356dfd.
- Bureau : https://images.unsplash.com/photo-1497366811353-6870744d04b2.
- Architecture : https://images.unsplash.com/photo-1486406146926-c627a92ad1ab.
- Secteurs (`public/images/sectors/`, licence Unsplash, WebP 1920 px) :
  - industrie-metallurgie : https://images.unsplash.com/photo-1565954786194-d22abeaac3ae
  - automobile : https://images.unsplash.com/photo-1589320012458-ce28bd1c86b1
  - agroalimentaire : https://images.unsplash.com/photo-1622122328143-8e2269e8d3ff
  - chimie-pharmaceutique : https://images.unsplash.com/photo-1551884170-09fb70a3a2ed
  - dispositifs-medicaux : https://images.unsplash.com/photo-1784864535284-fc27093e5863
  - laboratoires-essais-etalonnage : https://images.unsplash.com/photo-1638875729378-e2221f0ec7bd
  - laboratoires-environnementaux : https://images.unsplash.com/photo-1617155092918-480ef0b17330
  - organismes-techniques : https://images.unsplash.com/photo-1581094480465-4e6c25fb4a52

Remplacer ces images avant publication si le client préfère ses propres photos.
Aucun logo de partenaire ni témoignage client n’a été fabriqué. L’inspection est
explicitement présentée comme une activité en développement. Les prestations de
NYXPERTISE HSE et les certifications de LL-C Certification sont distinguées.

## Envoi des formulaires

Les routes POST `/api/contact` et `/api/devis` valident les données avec Zod,
contrôlent l’origine, le type et la taille du contenu, utilisent un champ
anti-robot et limitent les envois à cinq demandes par fenêtre de dix minutes.
La protection est locale à chaque instance ; un stockage partagé et une
configuration fiable des en-têtes IP sont nécessaires pour un déploiement à
plusieurs instances. L’adresse réseau est transformée en empreinte avant son
stockage temporaire en mémoire. Aucun contenu de formulaire n’est journalisé.

Configurer `SMTP_USER` et `SMTP_PASSWORD` (mot de passe d’application pour
Gmail). `CONTACT_TO_EMAIL`, `SMTP_HOST` et `SMTP_PORT` sont facultatives : par
défaut, les demandes arrivent à `SMTP_USER` via Gmail. Sans identifiants, le serveur retourne 503 et le formulaire propose de contacter le cabinet
directement. Il n’affiche un succès qu’après acceptation de l’envoi par le
fournisseur. Les tests d’envoi utilisent des réponses simulées et ne transmettent
aucun e-mail réel. Les secrets ne sont jamais exposés dans le JavaScript client.

Le fournisseur, le domaine d’expédition et les conditions de traitement des
données doivent être validés avant activation. Le code ne crée ni compte de
fournisseur, ni compte utilisateur, ni base de données.

### Devis express dans la Hero

La carte de la Hero propose trois étapes : choix d’une expertise parmi les cinq
domaines existants et LEGANYX, précision du secteur et du projet, puis coordonnées
et consentement. Les saisies sont conservées lors des retours et des échecs
d’envoi. Le secteur est validé et transmis dans le même e-mail que le devis.
Les états d’envoi sont partagés avec les autres formulaires via
`useInquirySubmit` ; aucune nouvelle intégration externe n’est ajoutée.

La carte reprend le principe du formulaire multiétape de la référence fournie,
avec une réalisation propre à NYXPERTISE : styles CSS Modules, palette bleue,
grille de choix et indicateur de progression. Elle passe sous le texte sur tablette
et mobile. Le contenu, l’image, les couleurs et les boutons d’origine de la Hero
sont conservés ; le bloc « approche intégrée » reste présent sous la carte.

## SEO et mise en ligne

Configurer `SITE_URL` avec le domaine canonique retenu. `SITE_INDEXABLE=false`
empêche l’indexation des environnements de prévisualisation ; activer `true`
uniquement pour le domaine HTTPS public. Reconstruire après toute modification.
Le sitemap est généré depuis les données typées. Les pages juridiques en version
préparatoire restent noindex et exclues du sitemap. Les pages locales de ville
ne sont pas dupliquées : une page zones d’intervention présente les villes sans
inventer de bureaux ou d’adresses supplémentaires.

`LEGALNYX_URL` est facultatif et doit désigner l’application HTTPS indépendante.
Sans cette variable, le site invite à demander une présentation. Les redirections
restent vides : aucune ancienne URL n’a été inventoriée. Leur migration nécessite
un export validé des URL du client.

Avant publication : valider les contenus commerciaux et éditoriaux, les
partenariats, les informations juridiques, les durées de conservation et les
formalités de traitement. Ajouter les informations de l’hébergeur une fois choisi.
Le projet n’a pas été déployé. Search Console et mesure des Core Web Vitals
relèvent du suivi après mise en ligne.

## Contrôles

`npm run format:check`, `npm run lint`, `npm run typecheck`,
`npm run test:coverage`, `npm run build`, puis `npm run test:e2e`.
Installer Chromium avec `npx playwright install chromium`. Les tests utilisent le
serveur de production sur le port 3100 et vérifient les parcours desktop/mobile,
la navigation, les filtres, les erreurs d’envoi et les règles axe WCAG 2.2 AA.
L’accessibilité automatisée ne remplace pas une revue manuelle avec des personnes
et technologies d’assistance.

TypeScript 5.9 et ESLint 9 sont conservés pour les plages de compatibilité des
plugins Next.js. npm marque ESLint 9 comme non pris en charge ; mettre à jour
l’ensemble des plugins lorsqu’ils prennent en charge ESLint 10.
