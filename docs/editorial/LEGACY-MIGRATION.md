# Anciennes URLs : recommandations de correspondance

Aucune redirection ni suppression appliquée. Les URLs complètes, y compris les liens mal formés, sont conservées dans [legacy-migration.json](legacy-migration.json). Une réponse HTTP 200 contenant la page d’accueil ne vaut pas validation d’une ancienne route.

| Ancienne URL | HTTP | Classification | Destination proposée |
| --- | --- | --- | --- |
| https://expertisehse.com/ | Échec réseau | Domaine inaccessible |  |
| http://expertisehse.com/ | Échec réseau | Domaine inaccessible |  |
| http://nyxpertisehse.com/ | 200 | Accueil / variante HTTP | / |
| https://nyxpertisehse.com/ | 200 | Accueil / variante HTTP | / |
| https://nyxpertisehse.com/robots.txt | 200 | Découverte robots |  |
| https://nyxpertisehse.com/wp-sitemap.xml | 200 | Découverte : HTML au lieu de XML/JSON |  |
| https://nyxpertisehse.com/sitemap_index.xml | 200 | Découverte : HTML au lieu de XML/JSON |  |
| https://nyxpertisehse.com/wp-json/wp/v2/pages?per_page=100&page=1&_fields=id,link,slug,title,content,excerpt,date,modified,author | 200 | Découverte : HTML au lieu de XML/JSON |  |
| https://nyxpertisehse.com/wp-json/wp/v2/posts?per_page=100&page=1&_fields=id,link,slug,title,content,excerpt,date,modified,author | 200 | Découverte : HTML au lieu de XML/JSON |  |
| https://nyxpertisehse.com/?feed=comments-rss2 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?feed=rss2 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/ | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/3905 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/xmlrpc.php?rsd | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?page_id=5080 | 200 | Page métier / alias | /certifications |
| https://nyxpertisehse.com/?page_id=5352 | 200 | Page métier / alias | /certifications/iso-9001 |
| https://nyxpertisehse.com/?page_id=5374 | 200 | Page métier / alias | /certifications/iso-45001 |
| https://nyxpertisehse.com/?page_id=5420 | 200 | Page métier / alias | /certifications/iso-14001 |
| https://nyxpertisehse.com/?page_id=6083 | 200 | Page métier / alias | /certifications/iso-13485 |
| https://nyxpertisehse.com/?page_id=6007 | 200 | Page métier / alias | /services/conseil-accompagnement-iso/iso-37301 |
| https://nyxpertisehse.com/?page_id=5785 | 200 | Page métier / alias | /contact |
| https://nyxpertisehse.com/?page_id=4226 | 200 | Page métier / alias | /services/formation-professionnelle |
| https://nyxpertisehse.com/?page_id=4573 | 200 | Page métier / alias | /services/veille-reglementaire-conformite |
| https://nyxpertisehse.com/?cat=1 | 200 | Archive / regroupement | /actualites |
| https://nyxpertisehse.com/?page_id=6003 | 200 | Page métier / alias | /mentions-legales |
| https://nyxpertisehse.com/?page_id=3904 | 200 | Page métier / alias | /politique-confidentialite |
| https://nyxpertisehse.com/nyx-trainig/ | 200 | Accueil dupliqué / soft 404 |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5080 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5080&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/5080 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=5080 | 200 | Page métier / alias | /certifications |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5352 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?page_id=5352 | 200 | Page métier / alias | /certifications/iso-9001 |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5352&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/5352 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=5352 | 200 | Page métier / alias | /certifications/iso-9001 |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5374 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5374&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/5374 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=5374 | 200 | Page métier / alias | /certifications/iso-45001 |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5420 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5420&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/5420 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=5420 | 200 | Page métier / alias | /certifications/iso-14001 |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6083 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6083&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/6083 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=6083 | 200 | Page métier / alias | /certifications/iso-13485 |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6007&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6007 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?page_id=6007 | 200 | Page métier / alias | /services/conseil-accompagnement-iso/iso-37301 |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/6007 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=6007 | 200 | Page métier / alias | /services/conseil-accompagnement-iso/iso-37301 |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5785 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5785&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/5785 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=5785 | 200 | Page métier / alias | /contact |
| https://nyxpertisehse.com/%3Ca%20href=%22tel:+212600604286%22%3E%F0%9F%93%9E%20Appelez%E2%80%91nous%20maintenant%3C/a%3E | 200 | Accueil dupliqué / soft 404 |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D4226&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D4226 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/4226 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=4226 | 200 | Page métier / alias | /services/formation-professionnelle |
| https://nyxpertisehse.com/colibri-4510/?customize_changeset_uuid=6c727aeb-573b-4e2b-92ec-b4ce38eb031e | 500 | Inaccessible / erreur publique |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D4573&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D4573 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/4573 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=4573 | 200 | Page métier / alias | /services/veille-reglementaire-conformite |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/categories/1 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?feed=rss2&cat=1 | 200 | Archive / regroupement | /actualites |
| https://nyxpertisehse.com/?author=1 | 403 | Archive auteur inaccessible |  |
| https://nyxpertisehse.com/?p=5918 | 200 | Article, reprise en brouillon | /actualites |
| https://nyxpertisehse.com/?m=20260611 | 200 | Archive / regroupement | /actualites |
| https://nyxpertisehse.com/?m=20260607 | 200 | Archive / regroupement | /actualites |
| https://nyxpertisehse.com/?p=5921 | 200 | Article, reprise en brouillon | /actualites |
| https://nyxpertisehse.com/?p=5824 | 200 | Article, reprise en brouillon | /actualites |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6003 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/6003 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6003&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=6003 | 200 | Page métier / alias | /mentions-legales |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D3904 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D3904&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/3904 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=3904 | 200 | Page métier / alias | /politique-confidentialite |
| http://nyxpertisehse.com/?feed=comments-rss2 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?feed=rss2 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5352&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5352 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/ | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/xmlrpc.php?rsd | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/5352 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?p=5352 | 200 | Page métier / alias | /certifications/iso-9001 |
| http://nyxpertisehse.com/?page_id=5080 | 200 | Page métier / alias | /certifications |
| http://nyxpertisehse.com/?page_id=5420 | 200 | Page métier / alias | /certifications/iso-14001 |
| http://nyxpertisehse.com/?page_id=5374 | 200 | Page métier / alias | /certifications/iso-45001 |
| http://nyxpertisehse.com/?page_id=6083 | 200 | Page métier / alias | /certifications/iso-13485 |
| http://nyxpertisehse.com/?page_id=4573 | 200 | Page métier / alias | /services/veille-reglementaire-conformite |
| http://nyxpertisehse.com/?page_id=4226 | 200 | Page métier / alias | /services/formation-professionnelle |
| http://nyxpertisehse.com/?page_id=5785 | 200 | Page métier / alias | /contact |
| http://nyxpertisehse.com/?page_id=6003 | 200 | Page métier / alias | /mentions-legales |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6007 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6007&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/6007 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?p=6007 | 200 | Page métier / alias | /services/conseil-accompagnement-iso/iso-37301 |
| https://nyxpertisehse.com/%3Ca%20href=%22tel:+212600604286%22%3E%F0%9F%93%9E%20Appelez%E2%80%91nous%20maintenant%3C/a%3E/ | 200 | Accueil dupliqué / soft 404 |  |
| https://nyxpertisehse.com/?feed=rss2&p=5918 | 200 | Article, reprise en brouillon | /actualites |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/posts/5918 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fp%3D5918&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fp%3D5918 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?feed=rss2&p=5921 | 200 | Article, reprise en brouillon | /actualites |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fp%3D5921 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fp%3D5921&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/posts/5921 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?feed=rss2&p=5824 | 200 | Article, reprise en brouillon | /actualites |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fp%3D5824 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fp%3D5824&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/posts/5824 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?p=5693 | 200 | Article, reprise en brouillon | /actualites |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/3905 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5080 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5080&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/5080 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?p=5080 | 200 | Page métier / alias | /certifications |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5420 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5420&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/5420 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?p=5420 | 200 | Page métier / alias | /certifications/iso-14001 |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5374 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5374&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/5374 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?p=5374 | 200 | Page métier / alias | /certifications/iso-45001 |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6083&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6083 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/6083 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?p=6083 | 200 | Page métier / alias | /certifications/iso-13485 |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D4573 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D4573&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/4573 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?p=4573 | 200 | Page métier / alias | /services/veille-reglementaire-conformite |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D4226 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D4226&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/4226 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?p=4226 | 200 | Page métier / alias | /services/formation-professionnelle |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5785 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D5785&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/5785 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?p=5785 | 200 | Page métier / alias | /contact |
| http://nyxpertisehse.com/%3Ca%20href=%22tel:+212600604286%22%3E%F0%9F%93%9E%20Appelez%E2%80%91nous%20maintenant%3C/a%3E | 200 | Accueil dupliqué / soft 404 |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6003&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=http%3A%2F%2Fnyxpertisehse.com%2F%3Fpage_id%3D6003 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/index.php?rest_route=/wp/v2/pages/6003 | 200 | Lien technique ou anomalie à examiner |  |
| http://nyxpertisehse.com/?p=6003 | 200 | Page métier / alias | /mentions-legales |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fp%3D5693 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?feed=rss2&p=5693 | 200 | Article, reprise en brouillon | /actualites |
| https://nyxpertisehse.com/index.php?rest_route=/wp/v2/posts/5693 | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/index.php?rest_route=%2Foembed%2F1.0%2Fembed&url=https%3A%2F%2Fnyxpertisehse.com%2F%3Fp%3D5693&format=xml | 200 | Lien technique ou anomalie à examiner |  |
| https://nyxpertisehse.com/?m=20260606 | 200 | Archive / regroupement | /actualites |
| http://nyxpertisehse.com/%3Ca%20href=%22tel:+212600604286%22%3E%F0%9F%93%9E%20Appelez%E2%80%91nous%20maintenant%3C/a%3E/ | 200 | Accueil dupliqué / soft 404 |  |
| https://nyxpertisehse.com/index.php/sitemap.xml | 200 | Découverte : HTML au lieu de XML/JSON |  |
| https://nyxpertisehse.com/index.php/wp-sitemap.xml | 200 | Découverte : HTML au lieu de XML/JSON |  |
| https://nyxpertisehse.com/index.php/feed/ | 200 | Découverte : HTML au lieu de XML/JSON |  |
| https://nyxpertisehse.com/index.php/wp-json/wp/v2/posts?per_page=100 | 200 | Découverte : HTML au lieu de XML/JSON |  |
