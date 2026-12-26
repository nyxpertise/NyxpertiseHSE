# Rapport SEO final : nyxpertisehse.com

22 décembre 2026. Corrections **mises en ligne le 22 décembre 2026** (commit `d1f8256`). Contrôle du site en ligne ensuite : 326 pages, 515 adresses d'images, 0 erreur.

## 1. Résumé

| Sujet                         | Site en ligne (avant)      | Version corrigée                    |
| ----------------------------- | -------------------------- | ----------------------------------- |
| Pages en réponse 200          | 326 sur 326                | 326 sur 326                         |
| Images cassées ou redirigées  | 0 trouvée                  | 0                                   |
| Images converties par serveur | 1 248 adresses             | **392** (−69 %)                     |
| Durée de cache des images     | 4 heures                   | **31 jours**                        |
| Articles avec dates           | 0 sur 6                    | **6 sur 6**                         |
| Dates dans le sitemap         | 0                          | 6 (articles seulement)              |
| Coordonnées dans Organization | Téléphone, e-mail, adresse | + point de contact (`contactPoint`) |
| Liens internes redirigés      | 0                          | 0                                   |

Non garanti : le score 100/100. Ahrefs le recalcule seulement après une nouvelle analyse.

## 2. Anomalies Ahrefs et causes

Source : les deux PDF Ahrefs du 22 décembre. Ils donnent des **totaux, pas les adresses**. Les causes marquées « probable » restent donc à confirmer avec l'export détaillé.

| Anomalie                                           | Cause                                                                                                                                                                                                               | Action                                                      |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 2 images cassées, 4 pages                          | Ahrefs compte 2 erreurs serveur (5xx). **Probable** : le serveur convertissait chaque image à la première visite, et recommençait après 4 h et après chaque mise en ligne. Il y a eu des mises en ligne ce jour-là. | Corrigé : moins de conversions, cache plus long             |
| 4 images redirigées, 8 pages                       | **Non retrouvé.** Aucune image du site n'est redirigée aujourd'hui, et le code n'en redirige aucune.                                                                                                                | Export Ahrefs nécessaire si l'alerte revient                |
| 3 pages lentes, 1 réponse lente pour robots IA     | **Probable** : même surcharge. Mesuré d'ici : 102 ms en médiane, 338 ms au maximum. Ahrefs mesure 300 à 500 ms pour 276 pages : le HTML n'est pas gardé par le CDN de Hostinger.                                    | Charge réduite ; le cache CDN dépend de Hostinger           |
| 3 redirections, dont 2 HTTP vers HTTPS, 1 chaîne   | Normal. `http://www` passe d'abord en HTTPS (Hostinger), puis vers le domaine principal (site).                                                                                                                     | Gardé ; la première étape n'est pas modifiable dans le code |
| 6 articles sans date                               | Aucune date dans le code                                                                                                                                                                                            | Corrigé                                                     |
| 2 pages, Organization incomplète                   | **Non confirmé.** Les 326 pages ont les mêmes données. Il manquait un point de contact ; il manque encore les profils officiels (LinkedIn, etc.), qui ne sont pas connus.                                           | Point de contact ajouté ; profils à fournir                 |
| 8 pages `noindex`                                  | Volontaire : pages légales et demande de démo                                                                                                                                                                       | Gardé                                                       |
| 14 pages devenues indexables, H1 et titres changés | Effet normal de la mise en ligne des pages de zones                                                                                                                                                                 | Aucune                                                      |
| 14 pages non envoyées à IndexNow                   | La commande n'a pas encore été lancée                                                                                                                                                                               | `npm run indexnow` après la mise en ligne                   |

## 3. Corrections

1. **Logos des clients et des organismes** : envoyés tels quels, sans conversion. Ce sont déjà de petits fichiers WebP. Taille affichée identique, à 2 px près.
2. **Cache des images** : 31 jours. Pour changer une image, il faut maintenant **changer le nom du fichier**.
3. **Articles** : `datePublished` et `dateModified` au 21 décembre 2026, date confirmée par la responsable du site. La date est visible dans la page, en français et en anglais, avec une balise `<time>`.
4. **Sitemap** : `lastmod` pour les 6 articles. Les autres pages n'ont pas de date fiable, donc aucune n'est inventée.
5. **Organization** : point de contact ajouté, avec les coordonnées déjà publiées.
6. **Contrôle automatique** : `npm run seo:check` vérifie aussi toutes les images et les dates des articles. Lancé après une mise en ligne, il prépare aussi les images sur le serveur.

### Fichiers modifiés

- `next.config.ts`
- `scripts/seo-check.mjs`
- `src/app/(fr)/actualites/[slug]/page.tsx`
- `src/app/sitemap.ts`
- `src/content/articles.ts`
- `src/features/home/components/clients-marquee.tsx`
- `src/features/resources/components/article-page.tsx`
- `src/features/resources/components/organism-badge.tsx`
- `src/features/resources/components/organisms-page.module.css`
- `src/i18n/en.json`
- `src/lib/seo/organization.ts`
- `tests/unit/seo.test.ts`

## 4. Vérifié, sans changement nécessaire

- Anciennes URL (`/shop/`, `/list/`, `/index.php?shop…`) : 410. Page inconnue : 404. Absentes du sitemap et des liens, non bloquées dans robots.txt.
- Canonical et hreflang corrects et réciproques sur les 326 pages. Aucune page orpheline.
- 318 pages indexables, toutes dans le sitemap, dont les 14 pages de zones.
- Un seul H1 par page, aucun niveau de titre sauté.
- La préproduction reste bloquée tant que `SITE_INDEXABLE` n'est pas `true`.

## 5. Vitesse sur mobile

Mobile simulé, réseau et processeur ralentis, 3 mesures par page, valeur du milieu (LCP). Une mesure ISO 9001 après mise en ligne a échoué : sa valeur vient des 2 autres.

| Page                      | En ligne, avant | En local, corrigé | En ligne, après | CLS |
| ------------------------- | --------------- | ----------------- | --------------- | --- |
| Accueil                   | 4,2 s           | 2,7 s             | 4,6 s           | 0   |
| ISO 9001                  | 2,6 s           | 2,2 s             | 2,6 à 3,3 s     | 0   |
| Services                  | 2,6 s           | 1,7 s             | 3,0 s           | 0   |
| Organismes de contrôle    | 3,0 s           | 2,1 s             | 3,2 s           | 0   |
| Article « audit interne » | 3,0 s           | 1,9 s             | 2,5 s           | 0   |

- **Pas d'amélioration nette en ligne.** Les écarts entre deux mesures sont grands, et l'objectif de 2,5 s n'est pas atteint sur la plupart des pages.
- Le même code est plus rapide en local : le réseau et le serveur comptent donc beaucoup. Le CDN de Hostinger ne garde en cache ni le HTML ni les images converties (`DYNAMIC`).
- La photo d'accueil est déjà prioritaire et à la bonne taille. L'alléger davantage réduirait sa qualité.
- **INP non mesuré** : il demande de vraies visites.

## 6. Tests

| Test                                               | Résultat                     |
| -------------------------------------------------- | ---------------------------- |
| Build de production, TypeScript, ESLint            | Réussis                      |
| Tests unitaires                                    | 79 sur 79                    |
| Tests dans le navigateur                           | 50 réussis, 1 ignoré         |
| Contrôle SEO complet (`seo:check`)                 | 0 erreur, 16 points à revoir |
| Images (515 adresses, formats robot et navigateur) | Toutes en 200                |

- Les 16 points : 14 pages au texte court et le plan du site (FR et EN), lié seulement depuis le pied de page.
- **Formulaires** : testés sans envoi réel. L'envoi d'un vrai e-mail reste à vérifier.
- **Non fait** : Rich Results Test et Schema Markup Validator, à lancer sur le site en ligne.

## 7. À faire à la main

Rien de cette liste n'a été fait : ces actions demandent vos accès.

**Google Search Console**

- [ ] Inspecter `https://nyxpertisehse.com/`, puis « Tester l'URL en direct ». Un robot Google simulé avait reçu une erreur 403 : il faut confirmer que le vrai passe.
- [ ] Lire « Problèmes de sécurité » et « Actions manuelles ».
- [ ] Vérifier l'état du sitemap `https://nyxpertisehse.com/sitemap.xml`.
- [ ] Demander l'indexation des pages prioritaires, quelques-unes par jour.
- [ ] Suivre chaque semaine la baisse des anciennes URL. Cela peut prendre des mois.

**Pages prioritaires**

- `/`, `/services` et les pages de service
- `/certifications`, `/certifications/iso-9001`, `/certifications/iso-14001`, `/certifications/iso-45001`
- `/secteurs`, `/solutions/leganyx`, `/a-propos`, `/contact`
- Les 7 pages de zones, puis les 3 articles

**Hostinger**

- [ ] Lire les journaux d'erreurs du 22 décembre : ils diront quelles adresses ont répondu 5xx.
- [ ] Vérifier processeur et mémoire pendant une analyse Ahrefs.
- [ ] Demander au support si le CDN peut garder le HTML en cache et rediriger `http://www` en une seule étape.

**Après la mise en ligne**

- [ ] `npm run seo:check`, puis `npm run indexnow` une fois.
- [ ] Envoyer un vrai message avec chaque formulaire.
- [ ] Relancer Ahrefs. Si une alerte reste, ouvrir sa ligne et exporter la liste des adresses.

**À fournir par le client**

- [ ] Profils officiels (LinkedIn, etc.).
- [ ] Textes pour les pages courtes.
