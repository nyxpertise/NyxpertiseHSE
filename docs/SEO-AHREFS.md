# Corrections SEO après le rapport Ahrefs du 21 décembre 2026

Mesures faites en explorant toutes les pages : « avant » sur le site en ligne, « après » sur la version de production construite localement. Les seuils d’Ahrefs peuvent différer légèrement.

## Avant / après

| Point                                                                    | Avant               | Après            |
| ------------------------------------------------------------------------ | ------------------- | ---------------- |
| Adresses HTML explorables                                                | 510                 | 326              |
| Variantes `/contact?service=…&source=…`                                  | 184                 | 0                |
| Titres de plus de 60 caractères                                          | 126                 | 0                |
| Descriptions de moins de 120 caractères                                  | 172                 | 0                |
| Descriptions de plus de 160 caractères                                   | 24                  | 0                |
| Pages `noindex`                                                          | 22                  | 22 (volontaires) |
| Pages `nofollow`                                                         | 22                  | 0                |
| `www.nyxpertisehse.com`                                                  | copie du site (200) | redirection 308  |
| Pages avec données `Service`                                             | 134                 | 182              |
| Titres ou descriptions en double, hreflang non réciproques, liens cassés | 0                   | 0                |

## Causes et corrections

- **Titres et descriptions** : les titres dépassaient surtout à cause du suffixe « | NYXPERTISE HSE ». `src/lib/seo/metadata.ts` ne l’ajoute que s’il tient en 60 caractères. Les textes propres aux moteurs de recherche sont dans `src/content/seo/fr.json` et `en.json` ; les textes visibles ne changent pas.
- **Adresses de contact** : chaque fiche créait une adresse avec `service` et `source`, reliée par un seul lien. Les choix passent maintenant après `#`. Le préremplissage et l’origine de la demande sont conservés, et les anciens liens `?service=` fonctionnent toujours.
- **Noindex / nofollow** : 11 pages par langue restent exclues volontairement (mentions légales, confidentialité, cookies, démonstration LEGANYX, 7 zones d’intervention). Leurs liens peuvent de nouveau être suivis. Une version de test envoie aussi l’en-tête `X-Robots-Tag: noindex, nofollow`.
- **Domaine** : `next.config.ts` redirige `www` vers le domaine de `SITE_URL`.
- **Maillage** : toutes les fiches renvoyaient vers les trois mêmes prestations ; elles renvoient maintenant vers les trois suivantes, à tour de rôle.
- **Données structurées** : description unique du cabinet (Organization et LocalBusiness, adresse et téléphone publiés), Service sur les certifications et les secteurs, auteur des articles.
- **Lecture par les IA** : formulaires présents dans le HTML, `/llms.txt` en français et en anglais, page 404 avec son propre titre.
- **Performances** : règles des formulaires chargées à la première saisie (environ 203 → 174 Ko de JavaScript sur mobile), deux fois moins de tailles d’images, 184 adresses de moins à calculer pour le serveur. Images déjà en WebP, hors écran en chargement différé, image principale prioritaire : rien à changer.

## Reste à traiter

- LCP mobile : sur le site en ligne, avec un téléphone et un réseau lents simulés, 2,3 à 4,5 s avant correction (objectif 2,5 s) ; ordinateur : moins de 1 s. À mesurer de nouveau en ligne avec PageSpeed Insights. CLS : 0 à 0,002. INP : non mesuré, il demande de vrais visiteurs.
- Réponses lentes : les pages déjà en cache répondent en 100 ms environ ; les plus lentes (0,7 à 1 s) étaient des premières visites, avant mise en cache chez Hostinger.
- Zones d’intervention : indexées ensuite, voir [SEO-AHREFS-2.md](SEO-AHREFS-2.md).
- Mentions légales : informations juridiques et hébergeur à compléter par le client.
- Articles : pas de date de publication connue, donc non indiquée dans les données structurées.
- `http://www` passe par deux redirections (HTTPS par Hostinger, puis domaine sans www).
- Le détail du score « Machine Readability » n’est pas fourni par Ahrefs dans le rapport reçu ; relancer l’analyse après la mise en ligne.
- Google et Ahrefs peuvent garder les anciennes adresses quelques semaines ; leur adresse canonique est `/contact`.

## Pages corrigées (249)

| Page                                                                       | Correction                                                                |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| /en                                                                        | titre 61 → 44                                                             |
| /a-propos                                                                  | titre 66 → 49                                                             |
| /services                                                                  | titre 73 → 56                                                             |
| /en/services                                                               | titre 77 → 60                                                             |
| /certifications                                                            | titre 63 → 46                                                             |
| /en/secteurs                                                               | description 115 → 135                                                     |
| /solutions/leganyx                                                         | titre 63 → 46                                                             |
| /solutions/veille-reglementaire                                            | description 112 → 142                                                     |
| /en/solutions/veille-reglementaire                                         | description 101 → 132                                                     |
| /zones-intervention                                                        | titre 66 → 49                                                             |
| /actualites                                                                | titre 71 → 54 ; description 117 → 143                                     |
| /en/actualites                                                             | titre 70 → 53 ; description 98 → 131                                      |
| /ressources                                                                | titre 71 → 54 ; description 118 → 142                                     |
| /en/ressources                                                             | titre 77 → 60 ; description 105 → 135                                     |
| /demande-devis                                                             | titre 63 → 46                                                             |
| /en/demande-devis                                                          | titre 63 → 46                                                             |
| /services/conseil-accompagnement-iso                                       | description 78 → 145                                                      |
| /en/services/conseil-accompagnement-iso                                    | description 73 → 136                                                      |
| /services/conseil-accompagnement-iso/diagnostic-initial                    | titre 65 → 48                                                             |
| /en/services/conseil-accompagnement-iso/diagnostic-initial                 | titre 61 → 44 ; description 114 → 135                                     |
| /services/conseil-accompagnement-iso/systeme-management                    | titre 66 → 49                                                             |
| /en/services/conseil-accompagnement-iso/systeme-management                 | description 99 → 138                                                      |
| /services/conseil-accompagnement-iso/management-risques                    | titre 63 → 46 ; description 107 → 143                                     |
| /en/services/conseil-accompagnement-iso/management-risques                 | description 100 → 132                                                     |
| /en/services/conseil-accompagnement-iso/preparation-certification          | description 106 → 136                                                     |
| /services/conseil-accompagnement-iso/amelioration-continue                 | titre 61 → 44 ; description 96 → 140                                      |
| /en/services/conseil-accompagnement-iso/amelioration-continue              | titre 63 → 46 ; description 85 → 129                                      |
| /en/services/conseil-accompagnement-iso/iso-14001                          | description 98 → 128                                                      |
| /en/services/conseil-accompagnement-iso/iso-45001                          | description 113 → 129                                                     |
| /en/services/conseil-accompagnement-iso/iso-27001                          | description 100 → 123                                                     |
| /en/services/conseil-accompagnement-iso/iso-22000                          | description 104 → 125                                                     |
| /en/services/conseil-accompagnement-iso/iso-50001                          | description 116 → 130                                                     |
| /en/services/conseil-accompagnement-iso/iso-37001                          | description 113 → 131                                                     |
| /en/services/conseil-accompagnement-iso/iso-13485                          | description 119 → 129                                                     |
| /en/services/conseil-accompagnement-iso/cartographie-processus             | description 112 → 134                                                     |
| /services/conseil-accompagnement-iso/documentation                         | titre 66 → 49                                                             |
| /en/services/conseil-accompagnement-iso/documentation                      | description 103 → 127                                                     |
| /en/services/conseil-accompagnement-iso/indicateurs-performance            | description 107 → 136                                                     |
| /en/services/conseil-accompagnement-iso/gestion-non-conformites            | description 115 → 132                                                     |
| /services/conseil-accompagnement-iso/iso-31000                             | description 173 → 149                                                     |
| /services/conseil-accompagnement-iso/iso-26001                             | description 99 → 148                                                      |
| /en/services/conseil-accompagnement-iso/iso-26001                          | description 89 → 134                                                      |
| /services/audit-certification                                              | description 76 → 141                                                      |
| /en/services/audit-certification                                           | description 74 → 136                                                      |
| /services/audit-certification/audit-interne                                | titre 66 → 49 ; description 103 → 139                                     |
| /en/services/audit-certification/audit-interne                             | titre 64 → 47 ; description 115 → 137                                     |
| /services/audit-certification/audit-fournisseur                            | description 117 → 145                                                     |
| /en/services/audit-certification/audit-fournisseur                         | description 106 → 133                                                     |
| /services/audit-certification/audit-blanc                                  | description 109 → 143                                                     |
| /en/services/audit-certification/audit-blanc                               | description 106 → 129                                                     |
| /services/audit-certification/audit-hse                                    | description 112 → 141                                                     |
| /en/services/audit-certification/audit-hse                                 | description 96 → 132                                                      |
| /services/audit-certification/audit-securite-alimentaire                   | description 90 → 136                                                      |
| /en/services/audit-certification/audit-securite-alimentaire                | description 67 → 128                                                      |
| /services/audit-certification/audit-conformite-reglementaire               | description 115 → 140                                                     |
| /en/services/audit-certification/audit-conformite-reglementaire            | description 93 → 131                                                      |
| /en/services/audit-certification/audit-seconde-partie                      | description 117 → 127                                                     |
| /services/audit-certification/audit-diagnostic                             | description 105 → 143                                                     |
| /en/services/audit-certification/audit-diagnostic                          | description 96 → 133                                                      |
| /services/audit-certification/audit-processus                              | description 115 → 145                                                     |
| /en/services/audit-certification/audit-performance                         | description 115 → 129                                                     |
| /en/services/audit-certification/audit-qhse-integre                        | description 118 → 129                                                     |
| /services/formation-professionnelle                                        | description 66 → 143                                                      |
| /en/services/formation-professionnelle                                     | description 55 → 135                                                      |
| /services/formation-professionnelle/systemes-management-iso                | description 112 → 141                                                     |
| /en/services/formation-professionnelle/systemes-management-iso             | description 111 → 132                                                     |
| /services/formation-professionnelle/auditeur-interne                       | description 119 → 135                                                     |
| /en/services/formation-professionnelle/auditeur-interne                    | description 98 → 127                                                      |
| /services/formation-professionnelle/securite-alimentaire-haccp             | description 104 → 145                                                     |
| /en/services/formation-professionnelle/securite-alimentaire-haccp          | description 78 → 127                                                      |
| /services/formation-professionnelle/prevention-risques-hse                 | titre 72 → 55 ; description 110 → 135                                     |
| /en/services/formation-professionnelle/prevention-risques-hse              | titre 63 → 46 ; description 96 → 121                                      |
| /services/formation-professionnelle/conformite-reglementaire               | description 108 → 141                                                     |
| /en/services/formation-professionnelle/conformite-reglementaire            | description 94 → 122                                                      |
| /services/formation-professionnelle/iso-9001                               | description 113 → 137                                                     |
| /en/services/formation-professionnelle/iso-9001                            | description 101 → 131                                                     |
| /services/formation-professionnelle/iso-14001                              | description 108 → 137                                                     |
| /en/services/formation-professionnelle/iso-14001                           | description 100 → 127                                                     |
| /services/formation-professionnelle/iso-45001                              | description 114 → 142                                                     |
| /en/services/formation-professionnelle/iso-45001                           | description 98 → 122                                                      |
| /services/formation-professionnelle/iso-22000                              | description 117 → 133                                                     |
| /en/services/formation-professionnelle/iso-22000                           | description 86 → 128                                                      |
| /services/formation-professionnelle/iso-27001                              | description 117 → 140                                                     |
| /en/services/formation-professionnelle/iso-27001                           | description 95 → 127                                                      |
| /en/services/formation-professionnelle/techniques-audit                    | description 119 → 133                                                     |
| /services/formation-professionnelle/risques-professionnels                 | titre 63 → 46 ; description 115 → 140                                     |
| /en/services/formation-professionnelle/risques-professionnels              | description 90 → 129                                                      |
| /services/formation-professionnelle/risques-environnementaux               | titre 62 → 45                                                             |
| /en/services/formation-professionnelle/risques-environnementaux            | description 101 → 131                                                     |
| /en/services/formation-professionnelle/securite-industrielle               | description 119 → 135                                                     |
| /services/formation-professionnelle/ifs                                    | description 113 → 133                                                     |
| /en/services/formation-professionnelle/ifs                                 | description 105 → 131                                                     |
| /en/services/formation-professionnelle/fssc-22000                          | description 118 → 127                                                     |
| /services/formation-professionnelle/gestion-urgences                       | description 116 → 137                                                     |
| /en/services/formation-professionnelle/gestion-urgences                    | description 102 → 121                                                     |
| /services/formation-professionnelle/amelioration-continue                  | titre 61 → 44 ; description 111 → 137                                     |
| /en/services/formation-professionnelle/amelioration-continue               | description 100 → 132                                                     |
| /services/formation-professionnelle/intra-entreprise                       | description 112 → 141                                                     |
| /en/services/formation-professionnelle/intra-entreprise                    | description 112 → 131                                                     |
| /en/services/formation-professionnelle/sur-mesure                          | description 105 → 132                                                     |
| /services/formation-professionnelle/iso-17025                              | description 161 → 136                                                     |
| /services/formation-professionnelle/gestion-non-conformites                | titre 68 → 51                                                             |
| /en/services/formation-professionnelle/gestion-non-conformites             | titre 61 → 44 ; description 117 → 131                                     |
| /services/inspection-controle-reglementaire                                | titre 61 → 44 ; description 73 → 141                                      |
| /en/services/inspection-controle-reglementaire                             | description 71 → 128                                                      |
| /services/inspection-controle-reglementaire/equipements-travail            | description 115 → 138                                                     |
| /en/services/inspection-controle-reglementaire/equipements-travail         | description 91 → 120                                                      |
| /en/services/inspection-controle-reglementaire/installations-industrielles | description 96 → 130                                                      |
| /en/services/inspection-controle-reglementaire/installations-electriques   | description 114 → 120                                                     |
| /services/inspection-controle-reglementaire/equipements-pression           | description 119 → 142                                                     |
| /en/services/inspection-controle-reglementaire/equipements-pression        | description 96 → 124                                                      |
| /services/inspection-controle-reglementaire/iso-17020                      | titre 71 → 54                                                             |
| /en/services/inspection-controle-reglementaire/iso-17020                   | titre 69 → 52                                                             |
| /services/inspection-controle-reglementaire/equipements-securite           | titre 62 → 45                                                             |
| /en/services/inspection-controle-reglementaire/equipements-securite        | description 117 → 131                                                     |
| /services/inspection-controle-reglementaire/installations-a-risques        | titre 64 → 47                                                             |
| /en/services/inspection-controle-reglementaire/installations-a-risques     | titre 62 → 45 ; description 105 → 133                                     |
| /services/veille-reglementaire-conformite                                  | description 70 → 145                                                      |
| /en/services/veille-reglementaire-conformite                               | titre 62 → 45 ; description 61 → 136                                      |
| /services/veille-reglementaire-conformite/veille-hse                       | description 112 → 141                                                     |
| /en/services/veille-reglementaire-conformite/veille-hse                    | description 101 → 133                                                     |
| /services/veille-reglementaire-conformite/registre-exigences-legales       | description 109 → 132                                                     |
| /en/services/veille-reglementaire-conformite/registre-exigences-legales    | description 94 → 124                                                      |
| /services/veille-reglementaire-conformite/evaluation-conformite            | description 101 → 141                                                     |
| /en/services/veille-reglementaire-conformite/evaluation-conformite         | description 81 → 125                                                      |
| /services/veille-reglementaire-conformite/pilotage-digital                 | description 96 → 134                                                      |
| /en/services/veille-reglementaire-conformite/pilotage-digital              | description 90 → 126                                                      |
| /services/veille-reglementaire-conformite/textes-reglementaires            | titre 66 → 49                                                             |
| /en/services/veille-reglementaire-conformite/textes-reglementaires         | titre 62 → 45                                                             |
| /services/veille-reglementaire-conformite/suivi-reglementaire              | titre 61 → 44 ; description 115 → 145                                     |
| /en/services/veille-reglementaire-conformite/suivi-reglementaire           | description 117 → 134                                                     |
| /services/veille-reglementaire-conformite/mise-en-conformite               | titre 64 → 47                                                             |
| /en/services/veille-reglementaire-conformite/mise-en-conformite            | description 99 → 134                                                      |
| /services/expertise-laboratoires                                           | description 118 → 135                                                     |
| /en/services/expertise-laboratoires                                        | description 102 → 125                                                     |
| /services/expertise-laboratoires/accreditation-semac                       | titre 61 → 44                                                             |
| /en/services/expertise-laboratoires/accreditation-semac                    | titre 63 → 46                                                             |
| /services/expertise-laboratoires/metrologie                                | titre 63 → 46                                                             |
| /en/services/expertise-laboratoires/metrologie                             | titre 66 → 49 ; description 118 → 131                                     |
| /services/expertise-laboratoires/gestion-equipements                       | titre 64 → 47                                                             |
| /en/services/expertise-laboratoires/gestion-equipements                    | description 89 → 123                                                      |
| /services/expertise-laboratoires/validation-methodes                       | titre 65 → 48                                                             |
| /en/services/expertise-laboratoires/validation-methodes                    | titre 62 → 45 ; description 117 → 130                                     |
| /services/expertise-laboratoires/incertitudes-mesure                       | titre 63 → 46                                                             |
| /en/services/expertise-laboratoires/incertitudes-mesure                    | titre 65 → 48                                                             |
| /services/expertise-laboratoires/comparaisons-interlaboratoires            | titre 77 → 60                                                             |
| /en/services/expertise-laboratoires/comparaisons-interlaboratoires         | titre 79 → 60 ; description 119 → 131                                     |
| /services/lean-management                                                  | titre 73 → 56                                                             |
| /en/services/lean-management                                               | titre 73 → 56 ; description 108 → 136                                     |
| /en/services/lean-management/management-strategique                        | description 100 → 131                                                     |
| /en/services/lean-management/optimisation-processus                        | description 114 → 133                                                     |
| /services/environnement-qhse/impacts-environnementaux                      | titre 67 → 50                                                             |
| /en/services/environnement-qhse/impacts-environnementaux                   | titre 63 → 46                                                             |
| /services/environnement-qhse/risques-operationnels                         | titre 62 → 45 ; description 161 → 135                                     |
| /services/certification-produits                                           | titre 71 → 54                                                             |
| /en/services/certification-produits                                        | description 111 → 133                                                     |
| /certifications/iso-9001                                                   | titre 75 → 58 ; description 88 → 137                                      |
| /en/certifications/iso-9001                                                | titre 71 → 54 ; description 89 → 136                                      |
| /certifications/iso-14001                                                  | titre 78 → 48 ; description 101 → 133                                     |
| /en/certifications/iso-14001                                               | titre 78 → 48 ; description 97 → 133                                      |
| /certifications/iso-45001                                                  | titre 79 → 52 ; description 107 → 144                                     |
| /en/certifications/iso-45001                                               | titre 82 → 52 ; description 87 → 124                                      |
| /certifications/iso-27001                                                  | titre 81 → 55 ; description 105 → 141                                     |
| /en/certifications/iso-27001                                               | titre 78 → 57 ; description 96 → 126                                      |
| /certifications/iso-22000                                                  | titre 85 → 55 ; description 90 → 128                                      |
| /en/certifications/iso-22000                                               | titre 76 → 59 ; description 58 → 130                                      |
| /certifications/iso-50001                                                  | titre 75 → 58 ; description 98 → 142                                      |
| /en/certifications/iso-50001                                               | titre 71 → 54 ; description 79 → 127                                      |
| /certifications/iso-37001                                                  | titre 77 → 60 ; description 89 → 139                                      |
| /en/certifications/iso-37001                                               | titre 77 → 60 ; description 63 → 129                                      |
| /certifications/iso-13485                                                  | titre 84 → 55 ; description 102 → 141                                     |
| /en/certifications/iso-13485                                               | titre 76 → 59 ; description 83 → 123                                      |
| /certifications/iso-22301                                                  | titre 90 → 56                                                             |
| /en/certifications/iso-22301                                               | titre 84 → 56                                                             |
| /secteurs/industrie-metallurgie                                            | titre 71 → 54 ; description 104 → 135                                     |
| /en/secteurs/industrie-metallurgie                                         | titre 66 → 49 ; description 75 → 133                                      |
| /secteurs/automobile                                                       | titre 75 → 58 ; description 108 → 125                                     |
| /en/secteurs/automobile                                                    | titre 65 → 48 ; description 90 → 129                                      |
| /secteurs/agroalimentaire                                                  | titre 63 → 46 ; description 100 → 137                                     |
| /en/secteurs/agroalimentaire                                               | description 66 → 127                                                      |
| /secteurs/agriculture-elevage                                              | titre 69 → 52 ; description 87 → 137                                      |
| /en/secteurs/agriculture-elevage                                           | titre 66 → 49 ; description 76 → 128                                      |
| /secteurs/transport-logistique                                             | titre 70 → 53 ; description 101 → 141                                     |
| /en/secteurs/transport-logistique                                          | titre 64 → 47 ; description 100 → 125                                     |
| /secteurs/activites-portuaires                                             | titre 68 → 51 ; description 91 → 137                                      |
| /en/secteurs/activites-portuaires                                          | description 95 → 135                                                      |
| /secteurs/btp-construction                                                 | titre 66 → 49 ; description 88 → 136                                      |
| /en/secteurs/btp-construction                                              | titre 66 → 49 ; description 90 → 129                                      |
| /secteurs/energie                                                          | titre 82 → 54 ; description 101 → 139                                     |
| /en/secteurs/energie                                                       | titre 75 → 58 ; description 74 → 126                                      |
| /secteurs/chimie-pharmaceutique                                            | titre 81 → 49 ; description 100 → 142                                     |
| /en/secteurs/chimie-pharmaceutique                                         | titre 78 → 53 ; description 87 → 132                                      |
| /secteurs/dispositifs-medicaux                                             | titre 68 → 51 ; description 97 → 139                                      |
| /en/secteurs/dispositifs-medicaux                                          | description 94 → 127                                                      |
| /secteurs/services-tertiaire                                               | titre 79 → 51 ; description 110 → 142                                     |
| /en/secteurs/services-tertiaire                                            | titre 73 → 56 ; description 96 → 124                                      |
| /secteurs/laboratoires-essais-etalonnage                                   | titre 85 → 53                                                             |
| /en/secteurs/laboratoires-essais-etalonnage                                | titre 79 → 52 ; description 106 → 129                                     |
| /secteurs/laboratoires-environnementaux                                    | titre 77 → 60                                                             |
| /en/secteurs/laboratoires-environnementaux                                 | titre 69 → 52 ; description 106 → 131                                     |
| /secteurs/organismes-techniques                                            | titre 69 → 52 ; description 163 → 145                                     |
| /en/secteurs/organismes-techniques                                         | description 161 → 138                                                     |
| /secteurs/institutions-publiques                                           | titre 70 → 53 ; description 161 → 139                                     |
| /en/secteurs/institutions-publiques                                        | titre 62 → 45 ; description 166 → 128                                     |
| /actualites/preparer-demarche-certification-iso                            | description 90 → 138                                                      |
| /en/actualites/preparer-demarche-certification-iso                         | description 90 → 139                                                      |
| /actualites/audit-interne-outil-progres                                    | titre 61 → 44 ; description 87 → 141                                      |
| /en/actualites/audit-interne-outil-progres                                 | description 81 → 132                                                      |
| /actualites/organiser-veille-reglementaire-hse                             | titre 63 → 46 ; description 88 → 140                                      |
| /en/actualites/organiser-veille-reglementaire-hse                          | titre 63 → 46 ; description 86 → 133                                      |
| /solutions/worldlexnet                                                     | titre 68 → 51                                                             |
| /en/solutions/worldlexnet                                                  | titre 64 → 47                                                             |
| /notre-equipe                                                              | titre 70 → 53                                                             |
| /en/notre-equipe                                                           | titre 61 → 44 ; description 116 → 134                                     |
| /certifications/ll-c-certification                                         | titre 77 → 60                                                             |
| /en/certifications/ll-c-certification                                      | titre 73 → 56 ; description 165 → 135                                     |
| /solutions/worldlex                                                        | titre 69 → 52                                                             |
| /en/solutions/worldlex                                                     | titre 67 → 50                                                             |
| /ressources/guides                                                         | titre 70 → 53                                                             |
| /en/ressources/guides                                                      | titre 67 → 50                                                             |
| /ressources/documents                                                      | titre 80 → 50                                                             |
| /en/ressources/documents                                                   | titre 79 → 44                                                             |
| /ressources/faq                                                            | titre 66 → 49                                                             |
| /en/ressources/faq                                                         | titre 72 → 55                                                             |
| /ressources/organismes-controle                                            | titre 77 → 60 ; description 164 → 136                                     |
| /en/ressources/organismes-controle                                         | titre 73 → 56 ; description 164 → 136                                     |
| /en/plan-du-site                                                           | description 95 → 124                                                      |
| /solutions/leganyx/demande-demo                                            | noindex conservé, nofollow retiré                                         |
| /mentions-legales                                                          | description 67 → 145 ; noindex conservé, nofollow retiré                  |
| /politique-confidentialite                                                 | description 108 → 138 ; noindex conservé, nofollow retiré                 |
| /politique-cookies                                                         | noindex conservé, nofollow retiré                                         |
| /en/solutions/leganyx/demande-demo                                         | noindex conservé, nofollow retiré                                         |
| /en/mentions-legales                                                       | description 66 → 145 ; noindex conservé, nofollow retiré                  |
| /en/politique-confidentialite                                              | description 81 → 126 ; noindex conservé, nofollow retiré                  |
| /en/politique-cookies                                                      | noindex conservé, nofollow retiré                                         |
| /zones-intervention/casablanca                                             | titre 64 → 47 ; description 249 → 144 ; noindex conservé, nofollow retiré |
| /zones-intervention/rabat                                                  | description 206 → 144 ; noindex conservé, nofollow retiré                 |
| /zones-intervention/tanger                                                 | description 250 → 140 ; noindex conservé, nofollow retiré                 |
| /zones-intervention/kenitra                                                | titre 61 → 44 ; description 246 → 144 ; noindex conservé, nofollow retiré |
| /zones-intervention/agadir                                                 | description 209 → 139 ; noindex conservé, nofollow retiré                 |
| /zones-intervention/marrakech                                              | titre 63 → 46 ; description 242 → 143 ; noindex conservé, nofollow retiré |
| /zones-intervention/zones-industrielles                                    | titre 73 → 56 ; description 233 → 133 ; noindex conservé, nofollow retiré |
| /en/zones-intervention/casablanca                                          | titre 61 → 44 ; description 252 → 133 ; noindex conservé, nofollow retiré |
| /en/zones-intervention/rabat                                               | description 179 → 132 ; noindex conservé, nofollow retiré                 |
| /en/zones-intervention/tanger                                              | description 223 → 131 ; noindex conservé, nofollow retiré                 |
| /en/zones-intervention/kenitra                                             | description 220 → 127 ; noindex conservé, nofollow retiré                 |
| /en/zones-intervention/agadir                                              | description 172 → 121 ; noindex conservé, nofollow retiré                 |
| /en/zones-intervention/marrakech                                           | description 235 → 133 ; noindex conservé, nofollow retiré                 |
| /en/zones-intervention/zones-industrielles                                 | titre 67 → 50 ; description 219 → 134 ; noindex conservé, nofollow retiré |
