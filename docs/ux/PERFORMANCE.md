# Mesures avant / après

Chromium local, builds de production, viewport 390 × 844, trois contextes neufs par page, serveur déjà chaud, réseau local sans limitation. Valeurs médianes ; observations PerformanceObserver après chargement des polices et 350 ms. Ce ne sont ni des scores Lighthouse, ni des données de terrain, ni une simulation de réseau mobile. Les octets mesurent les ressources transférées, hors document HTML. Les images préchargées par un lien sont incluses. Les variations de quelques dizaines de millisecondes ne permettent pas de conclure sur les performances réelles.

| Page | LCP avant / après (ms) | CLS avant / après | Ressources avant / après (octets) | Images avant / après (octets) |
| --- | --- | --- | --- | --- |
| / | 248 / 180 | 0 / 0 | 343081 / 339210 | 64192 / 64192 |
| /services/conseil-accompagnement-iso/iso-9001 | 144 / 144 | 0 / 0 | 321150 / 316431 | 30418 / 21062 |
| /services/expertise-laboratoires | 140 / 160 | 0 / 0 | 328086 / 290428 | 47178 / 5070 |
| /contact | 156 / 104 | 0 / 0 | 301107 / 292485 | 30418 / 17410 |

L’absence de photo de laboratoire évite une image de bâtiment sans rapport avec le sujet. Les photos d’introduction des prestations sont chargées à une taille adaptée à leur colonne, au lieu d’une image de fond sur toute la largeur. Les images de contenu sous le premier écran restent différées. Aucune bibliothèque d’animation supplémentaire n’a été ajoutée.
