# API des demandes

## Méthodes

POST /api/contact, POST /api/devis, POST /api/demande-demo. GET retourne 405. Corps JSON, maximum 16 384 octets contrôlé sur le flux même sans Content-Length ; réponse Cache-Control: no-store.

## Champs

| Champ | Validation |
|---|---|
| name | Requis, 2–120 caractères |
| company | Requis, 2–160 caractères |
| email | Requis, email valide, maximum 254 |
| phone | Facultatif, caractères téléphoniques et 7–15 chiffres si renseigné |
| role, city | Facultatifs, maximum 120 |
| sector | Facultatif, maximum 160 |
| service | Facultatif, maximum 200 ; LEGANYX imposé par l’API démo |
| standard | Vide ou identifiant d’une norme déclarée |
| source | Chemin local sans hôte, query ou fragment, maximum 300 |
| page | Page du formulaire, mêmes règles que source |
| details | Facultatif, 10 réponses maximum : label (1–120) et value (1–200) des questions propres au service |
| requestType | contact, devis, demo, information-inspection, programme-formation |
| need | Vide ou une des quatre priorités de conformité ; requis pour démo |
| message | Requis, 20–6000 caractères |
| consent | true obligatoire, case non précochée |

Les champs facultatifs absents sont normalisés pour préserver les anciens clients. Les paramètres de présélection sont validés par liste déclarée côté formulaire. Le contexte ne constitue jamais une autorisation d’accès. Le type d’appareil, le système et le navigateur sont déduits de l’en-tête User-Agent côté serveur et ajoutés à l’e-mail.

## Exemple

```json
{
  "name": "Test Person",
  "company": "Test Company",
  "email": "test@example.com",
  "phone": "+212600000000",
  "role": "Responsable HSE",
  "city": "Tanger",
  "sector": "automobile",
  "source": "/solutions/leganyx/demande-demo",
  "need": "Registres de conformité",
  "message": "Nous souhaitons étudier la gestion de nos registres.",
  "consent": true
}
```

Succès réel après acceptation par le fournisseur : 200, {"ok":true}. Échec : {"ok":false}. Codes : 400 validation/JSON/démo sans besoin, 403 origine étrangère, 413 taille excessive, 415 type de contenu, 429 limitation (Retry-After: 600), 503 fournisseur indisponible/configuration absente. Le 200 signifie que le fournisseur a accepté la transmission, pas que le destinataire a lu l’email.

## Protection et livraison

Contrôle Origin, JSON obligatoire, validation Zod frontend et backend, blocage des soumissions concurrentes, validation de réponse {ok:true} côté client, délai fournisseur 10 secondes, message texte sans injection HTML et sujet normalisé. Les saisies restent présentes en cas d’échec et sont réinitialisées après succès réel. Aucun secret n’est envoyé au navigateur.

Limitation 5 demandes par 10 minutes et par empreinte réseau, partagée entre les endpoints sur une même instance. Le proxy doit écraser les en-têtes IP ; installer une limitation partagée ou WAF pour plusieurs instances. Cette protection applicative ne remplace pas les limites de taille et débit du proxy.

## Configuration

SMTP_USER et SMTP_PASSWORD sont nécessaires (mot de passe d’application pour Gmail). CONTACT_TO_EMAIL est facultative (SMTP_USER par défaut), comme SMTP_HOST et SMTP_PORT (smtp.gmail.com et 465 par défaut). SITE_URL définit l’origine. LEGALNYX_URL est facultative. Sans identifiants SMTP, les formulaires répondent 503, sans faux succès. Les tests utilisent des mocks et des données fictives et n’expédient pas de demandes commerciales.
