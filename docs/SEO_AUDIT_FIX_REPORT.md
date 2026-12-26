# Audit et corrections SEO : NYXPERTISE HSE

Date : 22 décembre 2026. Sources : code du projet, site en ligne, version de production locale, deux exports Google Search Console (couverture et « Page avec redirection »). **Aucune de ces corrections n’est en ligne : elles attendent une validation, puis un déploiement.**

## 1. Résumé

- Le site actuel est sain : 326 pages, toutes en 200, sans défaut de canonical, de langue, de titre, de description ou de lien.
- Les 42 335 URL non indexées viennent presque toutes de l’ancien site. Les 1 000 URL exportées sont **toutes** des adresses de fausse boutique.
- Le code actuel ne crée pas ces adresses. En ligne, elles répondent déjà 404. Après déploiement, elles répondront 410 (« supprimé »).
- **Point urgent** : Hostinger répond 403 à une requête qui se présente comme Googlebot ou bingbot, même pour `/robots.txt`. Il faut vérifier que le vrai Googlebot passe (section 9).

## 2. Lecture des chiffres Google

| Motif                              |    URL | Explication                                                                                                                                      |
| ---------------------------------- | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Explorée, actuellement non indexée | 20 632 | Pas d’export de cette liste. Le site n’a que 326 pages : au moins 20 306 de ces URL ne sont pas à lui. À ne pas faire indexer.                   |
| Page avec redirection              | 10 975 | 1 000 URL lues, toutes du spam. Le site actuel ne redirige pas ces adresses. Le total baisse déjà : 21 651 le 20 octobre, 10 975 le 15 décembre. |
| Autre page avec canonical correcte | 10 714 | Pas d’export. Probablement les variantes `index.php?…` de l’ancien site ; à confirmer avec l’export.                                             |
| Exclue par noindex                 |     11 | Correspond au nombre de pages volontairement exclues par langue ; liste à confirmer.                                                             |
| 404                                |      2 | Liste non fournie.                                                                                                                               |
| Autre canonical choisie par Google |      1 | URL non fournie.                                                                                                                                 |

Les données Google s’arrêtent au 18 décembre. Les corrections SEO et la version anglaise datent du 21 décembre : ces chiffres décrivent donc surtout l’ancien site. Le nombre de pages indexées est tombé de 86 à 15 entre le 4 octobre et le 7 novembre, avant le nouveau site.

### Catégories de spam (1 000 URL)

| Forme                                                      | URL | En ligne aujourd’hui | Après déploiement |
| ---------------------------------------------------------- | --: | -------------------- | ----------------- |
| `/shop/<mot>/<mot><chiffres>`                              | 597 | 404                  | 410               |
| `/index.php?shop/…`, `?list/…`, `???list/…`, `?contents/…` | 354 | 404                  | 410               |
| `/list/<chiffres>`                                         |  48 | 404                  | 410               |
| `/contents/reform`                                         |   1 | 404                  | 410               |

Dernière exploration : du 1er août au 19 décembre 2026. Aucune n’est dans le sitemap ni dans les liens du site.

**Compromission ?** Cette forme d’adresse ressemble à un piratage de type « fausse boutique » sur un ancien site PHP. C’est une hypothèse, pas une preuve : il faudrait l’ancien hébergement ou ses journaux pour conclure. Rien de tel n’a été trouvé dans le projet actuel.

## 3. Anomalies et corrections

| Anomalie                                            | Cause                                                         | Correction                                                                                                         |
| --------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `/?shop/…` répondait 200 (page d’accueil)           | L’accueil ignore les paramètres inconnus, comportement normal | 410 pour ces formes seulement. `?utm_source=`, `?service=` et les autres paramètres fonctionnent comme avant       |
| Anciennes adresses de boutique en 404               | Elles n’existent pas                                          | 410, plus explicite et bien plus léger. Google traite 404 et 410 presque de la même façon                          |
| 3 alertes de sécurité npm (2 élevées, 1 moyenne)    | `unzipper` et `uuid`, utilisés par `exceljs`                  | Versions corrigées imposées : `npm audit` donne 0. Risque réel faible : le site écrit des Excel, il n’en ouvre pas |
| Image principale chargée tard sur mobile            | Préchargée sans priorité haute                                | `fetchPriority="high"` sur l’image principale, apparence identique                                                 |
| 14 pages de zones en noindex en ligne               | En attente de contenu                                         | Textes propres à chaque zone, couverture confirmée le 21 décembre, indexables dans cette version                   |
| 68 pages sans type principal en données structurées | Seule l’organisation était décrite                            | Type ajouté (détail dans `SEO-AHREFS-2.md`)                                                                        |
| 9 anciennes photos supprimées en local              | Remplacées par des photos marocaines                          | Fichiers remis dans le dossier, puisqu’il ne faut supprimer aucune image                                           |

### Fichiers modifiés pendant cet audit

`src/proxy.ts`, `src/config/former-site.config.ts`, `scripts/seo-check.mjs`, `scripts/build-english.mjs`, `package.json`, `package-lock.json`, `tests/unit/former-site.test.ts`, `tests/e2e/seo.spec.ts`, et 15 composants pour la priorité des images. Les corrections du 21 décembre (zones, données structurées, IndexNow) et les 9 photos marocaines ne sont pas en ligne non plus.

### Avant / après

| Réglage                                       | Avant                       | Après               |
| --------------------------------------------- | --------------------------- | ------------------- |
| Adresses de l’ancienne boutique               | 404, ou 200 pour `/?shop/…` | 410                 |
| Sitemap                                       | 304 URL                     | 318 URL             |
| Pages `noindex, follow`                       | 22                          | 8                   |
| Alertes npm                                   | 3                           | 0                   |
| Contrôle SEO automatique                      | Aucun outil unique          | `npm run seo:check` |
| robots.txt, canonical, hreflang, redirections | Corrects                    | Inchangés           |

## 4. Redirections

| Départ                             | Arrivée                           | Code            |
| ---------------------------------- | --------------------------------- | --------------- |
| `http://nyxpertisehse.com/*`       | `https://nyxpertisehse.com/*`     | 301 (Hostinger) |
| `http://www…/*`                    | `https://www…/*`                  | 301 (Hostinger) |
| `https://www…/*`                   | `https://nyxpertisehse.com/*`     | 308 (site)      |
| `/page/`                           | `/page`                           | 308 (site)      |
| `/solutions/legalnyx`              | `/solutions/leganyx`              | 308 (site)      |
| `/solutions/legalnyx/demande-demo` | `/solutions/leganyx/demande-demo` | 308 (site)      |

- Les trois premières lignes sont les 3 redirections vues par Ahrefs. Elles sont nécessaires.
- La chaîne est `http://www` → `https://www` → domaine final. Sa première étape est faite par Hostinger : elle ne se corrige pas dans le code.
- Aucune boucle, aucune redirection générale vers l’accueil, aucun lien interne vers une adresse redirigée.
- Les deux dernières lignes sont les seules anciennes adresses légitimes connues. Les pages légitimes de l’ancien site PHP sont inconnues : leur liste est à demander au client.

## 5. Contrôles sur 326 pages

Vérifié sur chaque page : statut, canonical unique et absolu vers elle-même, directive robots, `X-Robots-Tag`, attribut `lang`, hreflang réciproques et `x-default`, titre et description uniques, un seul H1, ordre des titres, attribut `alt`, Open Graph, Twitter, JSON-LD lisible sans avis ni note, liens sans `nofollow` ni paramètre, pages orphelines.

- **En ligne** : 1 écart, `/?shop/…` en 200.
- **Version corrigée** : 0 erreur, 17 points à relire.

Les 17 points ne sont pas des erreurs :

- 15 pages courtes (moins de 200 mots) : `/solutions`, `/solutions/veille-reglementaire`, `/actualites`, `/notre-equipe`, `/nos-partenaires`, `/certifications/ll-c-certification` et leurs versions anglaises, plus 3 pages anglaises juste sous le seuil. Tout texte ajouté doit venir du client.
- 2 plans du site, liés seulement depuis le pied de page. C’est normal.

**Paramètres** : les liens internes préremplissent les formulaires avec `#service=…`, que Google ignore. Les anciens liens `?service=…&source=…` fonctionnent encore et leur canonical est `/contact`.

**Préproduction** : `nyxpertisehse.vercel.app` bloque l’exploration dans son robots.txt, et le code y ajoute `noindex`.

## 6. Sécurité

| Contrôle                                                       | Résultat                                                                                                   |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Fichiers PHP, `.htaccess`, sauvegardes, clés dans Git          | Aucun                                                                                                      |
| `.env` dans Git ou son historique                              | Aucun ; seul `.env.example`, sans secret                                                                   |
| `/.env`, `/.git/config`, `/.next/`, `/phpinfo.php`             | 403                                                                                                        |
| `/package.json`, `/wp-login.php`, `/xmlrpc.php`, `/backup.zip` | 404                                                                                                        |
| Script externe                                                 | Ahrefs Analytics seulement                                                                                 |
| Code caché, cloaking, redirection externe                      | Rien trouvé dans le code                                                                                   |
| Formulaires                                                    | Origine contrôlée, JSON seulement, 16 Ko maximum, données validées, 5 envois par 10 minutes et par adresse |
| TLS                                                            | 1.2 et 1.3 ; 1.0 et 1.1 refusés ; certificat valide jusqu’au 13 février 2027                               |
| En-têtes                                                       | HSTS, nosniff, anti-iframe, Referrer-Policy, Permissions-Policy, CSP partielle                             |

Limites : la CSP ne filtre pas les scripts, et la limite d’envoi est gardée en mémoire, donc remise à zéro à chaque redémarrage. Le serveur Hostinger lui-même n’a pas été inspecté.

**Si une compromission est confirmée** : sauvegarder d’abord, puis changer les mots de passe Hostinger, base de données, FTP/SSH et e-mail, activer la double authentification, remplacer le mot de passe SMTP dans les variables d’environnement, revoir les comptes GitHub et Search Console, et redéployer depuis Git.

## 7. Performances

Médiane de 3 chargements dans Chromium. Mobile : 390 px, réseau et processeur ralentis (1,6 Mbit/s, 150 ms, processeur 4 fois plus lent). « Avant » et « après » sont mesurés en local, dans les mêmes conditions.

| Page                                          | En ligne, LCP mobile | Local avant | Local après | CLS |
| --------------------------------------------- | -------------------: | ----------: | ----------: | --: |
| `/`                                           |                4,7 s |       3,9 s |       3,2 s |   0 |
| `/services`                                   |                2,9 s |       2,1 s |       2,2 s |   0 |
| `/secteurs/energie`                           |                3,8 s |       3,0 s |       2,6 s |   0 |
| `/services/audit-certification/audit-interne` |                3,2 s |       2,9 s |       2,4 s |   0 |
| `/contact`                                    |                3,3 s |       3,1 s |       2,6 s |   0 |

- Ordinateur : 0,5 à 0,6 s en ligne.
- L’accueil dépasse encore 2,5 s sur ce mobile lent. Les conditions sont volontairement dures.
- La nouvelle photo d’accueil pèse environ 129 Ko sur mobile, contre 34 Ko pour l’ancienne. Une photo moins chargée en détails serait plus rapide.
- PageSpeed Insights n’a pas répondu (quota dépassé) et Lighthouse n’a pas été lancé. L’INP et les données réelles des visiteurs restent à lire dans Search Console.

## 8. Tests

| Test                                                        | Résultat                                                                                                                                                                                                                                     |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Build de production, TypeScript, ESLint                     | Réussis                                                                                                                                                                                                                                      |
| Tests unitaires                                             | 79 sur 79                                                                                                                                                                                                                                    |
| Tests de navigateur (formulaires, langues, navigation, SEO) | 50 réussis, 1 ignoré, 0 échec. Le parcours complet du site a échoué deux fois avant de réussir seul sur un serveur redémarré : délai dépassé pendant un autre parcours, puis limite anti-spam des formulaires atteinte par les tests répétés |
| Contrôle SEO local                                          | 0 erreur                                                                                                                                                                                                                                     |

Les formulaires sont testés sans envoyer de vrai e-mail. Un envoi réel reste à faire après le déploiement.

## 9. À faire dans Hostinger

1. **Googlebot et bingbot** : demander au support si le CDN laisse passer les robots vérifiés de Google et de Bing. Constat : 403 avec leur nom, 200 avec un navigateur, AhrefsBot ou YandexBot. C’est peut-être un filtre contre les faux robots, ce qui serait normal.
2. **Variables** : garder `SITE_URL=https://nyxpertisehse.com` et `SITE_INDEXABLE=true`. Ne pas toucher aux variables SMTP.
3. **Gestionnaire de fichiers** : chercher dans `public_html` d’anciens fichiers PHP, WordPress ou `.htaccess`. Ne rien supprimer avant une sauvegarde.
4. **Tâches cron, comptes FTP/SSH, base de données** : repérer ce qui est inconnu.
5. **Redirections hPanel** : vérifier qu’aucune ancienne règle ne reste.
6. **Journaux** : regarder les réponses faites à Googlebot, et les erreurs 5xx.
7. **Chaîne `http://www`** (facultatif) : demander une redirection directe vers `https://nyxpertisehse.com`.
8. Ne pas modifier les DNS ni les enregistrements e-mail.

## 10. À faire dans Google Search Console

1. **Inspection de l’URL** → `https://nyxpertisehse.com/` → **Tester l’URL en direct**. En cas de 403, régler d’abord le point 1 de Hostinger.
2. Lire **Problèmes de sécurité** et **Actions manuelles**.
3. Après le déploiement, envoyer `https://nyxpertisehse.com/sitemap.xml`.
4. Inspecter 3 adresses de spam : le test en direct doit indiquer une page introuvable (410).
5. Demander l’indexation des pages prioritaires, quelques-unes par jour : `/`, `/services`, les 10 pages de service, `/certifications`, `/certifications/iso-9001`, `/certifications/iso-14001`, `/certifications/iso-45001`, `/secteurs`, `/zones-intervention/casablanca`, `/contact`.
6. Lancer **Valider la correction** seulement après le déploiement.
7. **Suppressions** : seulement si du spam apparaît encore dans `site:nyxpertisehse.com`. Utiliser le préfixe `/shop/`, jamais tout le domaine.
8. Exporter les listes « Explorée, non indexée », « Autre page avec canonical correcte », « 404 », « noindex » et « canonical différente » pour finir l’analyse.
9. Suivre chaque semaine les pages indexées, impressions et clics. La disparition du spam peut prendre plusieurs mois.

Ne pas bloquer `/shop/` dans robots.txt : Google doit pouvoir lire le 410.

## 11. Après le déploiement

1. `npm run seo:check` : doit afficher 0 erreur.
2. Envoyer un vrai message par chaque formulaire.
3. `npm run indexnow` : une seule fois par mise à jour. La commande est prête, mais n’a encore rien envoyé.
4. Relancer Ahrefs. L’effet sur « Machine Readability » n’est pas garanti.

## 12. À valider par le client

- Textes des 7 zones, photos du site, informations légales.
- Droits d’utilisation des logos, badges et photos de personnes.
- Pages importantes de l’ancien site, pour les rediriger si elles avaient une valeur.
- Contenu à ajouter aux pages courtes.
- Profils officiels (LinkedIn, etc.) à déclarer dans les données structurées.

## 13. Exclusions volontaires (8)

- `/en/mentions-legales`
- `/en/politique-confidentialite`
- `/en/politique-cookies`
- `/en/solutions/leganyx/demande-demo`
- `/mentions-legales`
- `/politique-confidentialite`
- `/politique-cookies`
- `/solutions/leganyx/demande-demo`

## 14. URL indexables (318)

159 pages en français. Chacune a sa version anglaise sous `/en` (159 pages).

- `/`
- `/a-propos`
- `/actualites`
- `/actualites/audit-interne-outil-progres`
- `/actualites/organiser-veille-reglementaire-hse`
- `/actualites/preparer-demarche-certification-iso`
- `/certifications`
- `/certifications/iso-13485`
- `/certifications/iso-14001`
- `/certifications/iso-22000`
- `/certifications/iso-22301`
- `/certifications/iso-27001`
- `/certifications/iso-37001`
- `/certifications/iso-45001`
- `/certifications/iso-50001`
- `/certifications/iso-9001`
- `/certifications/ll-c-certification`
- `/certifications/processus-certification`
- `/contact`
- `/demande-devis`
- `/nos-partenaires`
- `/notre-equipe`
- `/plan-du-site`
- `/ressources`
- `/ressources/documents`
- `/ressources/faq`
- `/ressources/guides`
- `/ressources/organismes-controle`
- `/secteurs`
- `/secteurs/activites-portuaires`
- `/secteurs/agriculture-elevage`
- `/secteurs/agroalimentaire`
- `/secteurs/automobile`
- `/secteurs/btp-construction`
- `/secteurs/chimie-pharmaceutique`
- `/secteurs/dispositifs-medicaux`
- `/secteurs/energie`
- `/secteurs/industrie-metallurgie`
- `/secteurs/institutions-publiques`
- `/secteurs/laboratoires-environnementaux`
- `/secteurs/laboratoires-essais-etalonnage`
- `/secteurs/organismes-techniques`
- `/secteurs/services-tertiaire`
- `/secteurs/transport-logistique`
- `/services`
- `/services/audit-certification`
- `/services/audit-certification/audit-blanc`
- `/services/audit-certification/audit-conformite-reglementaire`
- `/services/audit-certification/audit-diagnostic`
- `/services/audit-certification/audit-fournisseur`
- `/services/audit-certification/audit-hse`
- `/services/audit-certification/audit-interne`
- `/services/audit-certification/audit-performance`
- `/services/audit-certification/audit-processus`
- `/services/audit-certification/audit-qhse-integre`
- `/services/audit-certification/audit-seconde-partie`
- `/services/audit-certification/audit-securite-alimentaire`
- `/services/certification-produits`
- `/services/conseil-accompagnement-iso`
- `/services/conseil-accompagnement-iso/amelioration-continue`
- `/services/conseil-accompagnement-iso/cartographie-processus`
- `/services/conseil-accompagnement-iso/diagnostic-initial`
- `/services/conseil-accompagnement-iso/documentation`
- `/services/conseil-accompagnement-iso/gestion-non-conformites`
- `/services/conseil-accompagnement-iso/indicateurs-performance`
- `/services/conseil-accompagnement-iso/iso-13485`
- `/services/conseil-accompagnement-iso/iso-14001`
- `/services/conseil-accompagnement-iso/iso-17020`
- `/services/conseil-accompagnement-iso/iso-22000`
- `/services/conseil-accompagnement-iso/iso-22301`
- `/services/conseil-accompagnement-iso/iso-26001`
- `/services/conseil-accompagnement-iso/iso-27001`
- `/services/conseil-accompagnement-iso/iso-31000`
- `/services/conseil-accompagnement-iso/iso-37001`
- `/services/conseil-accompagnement-iso/iso-37301`
- `/services/conseil-accompagnement-iso/iso-39001`
- `/services/conseil-accompagnement-iso/iso-45001`
- `/services/conseil-accompagnement-iso/iso-50001`
- `/services/conseil-accompagnement-iso/iso-9001`
- `/services/conseil-accompagnement-iso/management-risques`
- `/services/conseil-accompagnement-iso/preparation-certification`
- `/services/conseil-accompagnement-iso/systeme-management`
- `/services/environnement-qhse`
- `/services/environnement-qhse/continuite-activite`
- `/services/environnement-qhse/gestion-dechets-rejets`
- `/services/environnement-qhse/impacts-environnementaux`
- `/services/environnement-qhse/risques-operationnels`
- `/services/expertise-laboratoires`
- `/services/expertise-laboratoires/accreditation-semac`
- `/services/expertise-laboratoires/audit-interne`
- `/services/expertise-laboratoires/comparaisons-interlaboratoires`
- `/services/expertise-laboratoires/gestion-equipements`
- `/services/expertise-laboratoires/incertitudes-mesure`
- `/services/expertise-laboratoires/iso-17025`
- `/services/expertise-laboratoires/metrologie`
- `/services/expertise-laboratoires/validation-methodes`
- `/services/formation-professionnelle`
- `/services/formation-professionnelle/amelioration-continue`
- `/services/formation-professionnelle/auditeur-interne`
- `/services/formation-professionnelle/brcgs`
- `/services/formation-professionnelle/conformite-reglementaire`
- `/services/formation-professionnelle/fssc-22000`
- `/services/formation-professionnelle/gestion-non-conformites`
- `/services/formation-professionnelle/gestion-urgences`
- `/services/formation-professionnelle/ifs`
- `/services/formation-professionnelle/interentreprises`
- `/services/formation-professionnelle/intra-entreprise`
- `/services/formation-professionnelle/iso-14001`
- `/services/formation-professionnelle/iso-17025`
- `/services/formation-professionnelle/iso-22000`
- `/services/formation-professionnelle/iso-27001`
- `/services/formation-professionnelle/iso-45001`
- `/services/formation-professionnelle/iso-9001`
- `/services/formation-professionnelle/metrologie`
- `/services/formation-professionnelle/prevention-risques-hse`
- `/services/formation-professionnelle/risques-environnementaux`
- `/services/formation-professionnelle/risques-professionnels`
- `/services/formation-professionnelle/securite-alimentaire-haccp`
- `/services/formation-professionnelle/securite-industrielle`
- `/services/formation-professionnelle/sur-mesure`
- `/services/formation-professionnelle/systemes-management-iso`
- `/services/formation-professionnelle/techniques-audit`
- `/services/inspection-controle-reglementaire`
- `/services/inspection-controle-reglementaire/appareils-levage`
- `/services/inspection-controle-reglementaire/controles-specifiques`
- `/services/inspection-controle-reglementaire/equipements-pression`
- `/services/inspection-controle-reglementaire/equipements-securite`
- `/services/inspection-controle-reglementaire/equipements-travail`
- `/services/inspection-controle-reglementaire/installations-a-risques`
- `/services/inspection-controle-reglementaire/installations-electriques`
- `/services/inspection-controle-reglementaire/installations-industrielles`
- `/services/inspection-controle-reglementaire/iso-17020`
- `/services/lean-management`
- `/services/lean-management/excellence-organisationnelle`
- `/services/lean-management/management-strategique`
- `/services/lean-management/optimisation-processus`
- `/services/lean-management/performance-operationnelle`
- `/services/marquage-ce`
- `/services/veille-reglementaire-conformite`
- `/services/veille-reglementaire-conformite/evaluation-conformite`
- `/services/veille-reglementaire-conformite/mise-en-conformite`
- `/services/veille-reglementaire-conformite/pilotage-digital`
- `/services/veille-reglementaire-conformite/registre-exigences-legales`
- `/services/veille-reglementaire-conformite/suivi-reglementaire`
- `/services/veille-reglementaire-conformite/textes-reglementaires`
- `/services/veille-reglementaire-conformite/veille-hse`
- `/solutions`
- `/solutions/leganyx`
- `/solutions/veille-reglementaire`
- `/solutions/worldlex`
- `/solutions/worldlexnet`
- `/zones-intervention`
- `/zones-intervention/agadir`
- `/zones-intervention/casablanca`
- `/zones-intervention/kenitra`
- `/zones-intervention/marrakech`
- `/zones-intervention/rabat`
- `/zones-intervention/tanger`
- `/zones-intervention/zones-industrielles`
