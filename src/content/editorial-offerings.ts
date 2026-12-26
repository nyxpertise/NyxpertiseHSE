// Réécriture métier : contexte, déroulement et bénéfice propres à chaque fiche.
// Sources et réserves de publication : docs/editorial/CONTENT-MATRIX.md.
type Copy = readonly [context: string, steps: string, benefit: string];
export const serviceMethods: Record<string, [string, string][]> = {
  'conseil-accompagnement-iso': [
    [
      'Diagnostiquer les écarts',
      'Examiner les pratiques, les exigences applicables et les priorités de la direction pour définir une feuille de route.',
    ],
    [
      'Structurer le système',
      'Clarifier les processus, les risques, les responsabilités, la documentation et les indicateurs avec les équipes.',
    ],
    [
      'Déployer et vérifier',
      'Accompagner la mise en œuvre, former les responsables et préparer les audits internes ainsi que le traitement des écarts.',
    ],
    [
      'Préparer et améliorer',
      'Consolider les preuves avant l’évaluation indépendante, puis suivre les actions et les résultats du système.',
    ],
  ],
  'audit-certification': [
    [
      'Définir les critères',
      'Convenir de l’objectif, du périmètre, du référentiel et des interlocuteurs ; préparer le plan et les éléments à examiner.',
    ],
    [
      'Recueillir les preuves',
      'Croiser entretiens, observations et documents en tenant compte des activités, des risques et des interfaces.',
    ],
    [
      'Restituer les constats',
      'Présenter les points forts, les écarts et les éléments factuels permettant aux responsables de décider des actions.',
    ],
    [
      'Organiser les suites',
      'Préciser le suivi prévu et distinguer les actions du cabinet des audits et décisions relevant de l’organisme de certification.',
    ],
  ],
  'formation-professionnelle': [
    [
      'Qualifier les compétences visées',
      'Identifier les participants, leur niveau de départ et les situations professionnelles auxquelles la formation doit répondre.',
    ],
    [
      'Définir le programme',
      'Convenir des objectifs pédagogiques, des prérequis et du format : interentreprises, intra-entreprise ou programme sur mesure.',
    ],
    [
      'S’entraîner sur des cas',
      'Associer apports métier, exercices et simulations adaptés au thème : audit, analyse des risques, registre réglementaire ou activités de laboratoire.',
    ],
    [
      'Préparer l’application',
      'Revenir sur les acquis et les points de travail à reprendre au poste selon les modalités définies dans le programme.',
    ],
  ],
  'inspection-controle-reglementaire': [
    [
      'Décrire les équipements',
      'Préciser la nature des installations, leur usage, leur localisation et les documents techniques disponibles.',
    ],
    [
      'Étudier la demande',
      'Identifier les critères techniques et les conditions d’accès et de sécurité à examiner pour le domaine concerné.',
    ],
    [
      'Examiner les conditions',
      'Vérifier les compétences, les moyens et les autorisations ou accréditations applicables au périmètre envisagé.',
    ],
    [
      'Confirmer la faisabilité',
      'Répondre sur les seules prestations effectivement disponibles. Le pôle reste en développement et la demande est une demande d’informations.',
    ],
  ],
  'veille-reglementaire-conformite': [
    [
      'Délimiter les activités',
      'Décrire les sites, les installations et les enjeux HSE pour déterminer les sources et les exigences à examiner.',
    ],
    [
      'Organiser le registre',
      'Identifier les textes, examiner leur applicabilité et attribuer les responsabilités de mise à jour et de diffusion.',
    ],
    [
      'Évaluer et agir',
      'Rapprocher les obligations des pratiques et des preuves, puis construire les priorités de mise en conformité.',
    ],
    [
      'Actualiser le suivi',
      'Organiser la revue des évolutions et des actions ; préciser les alertes, échanges et outils disponibles dans l’offre.',
    ],
  ],
};
export const trainingPractices: Record<string, string> = {
  'systemes-management-iso':
    'Construire une cartographie simplifiée et rapprocher une même activité des exigences qualité, environnement et santé-sécurité.',
  'auditeur-interne':
    'Préparer un entretien, rechercher des preuves dans un dossier et restituer les constats lors d’une simulation de clôture.',
  'securite-alimentaire-haccp':
    'Analyser un diagramme de fabrication, identifier les dangers et discuter les mesures de maîtrise sur une étude de cas.',
  'prevention-risques-hse':
    'Observer une situation de travail et hiérarchiser les mesures de prévention avec les participants.',
  'conformite-reglementaire':
    'Construire un extrait de registre, examiner l’applicabilité d’une exigence et identifier les preuves nécessaires à son évaluation.',
  'iso-9001':
    'Relier une réclamation client à un processus, choisir un indicateur et proposer une action corrective.',
  'iso-14001':
    'Établir une analyse des aspects et impacts d’un atelier, puis choisir des actions de maîtrise et de surveillance.',
  'iso-45001':
    'Analyser une tâche, recueillir le point de vue des travailleurs et préparer une mesure de prévention suivie dans le temps.',
  'iso-22000':
    'Suivre un produit dans la chaîne alimentaire et discuter les dangers, la traçabilité et les mesures de maîtrise à chaque étape.',
  'iso-27001':
    'Identifier les informations sensibles d’un processus et proposer un traitement des risques avec les responsables concernés.',
  'techniques-audit':
    'Transformer un critère en questions d’entretien, croiser les réponses avec les preuves et rédiger un constat factuel.',
  'risques-professionnels':
    'Étudier une situation de manutention, de circulation ou d’intervention et comparer les mesures de prévention possibles.',
  'risques-environnementaux':
    'Examiner un scénario de rejet accidentel, ses conséquences et les moyens de maîtrise disponibles.',
  'securite-industrielle':
    'Analyser la préparation d’une intervention de maintenance et les interfaces entre exploitant et entreprise extérieure.',
  brcgs:
    'Rapprocher un cas de maîtrise produit des critères du référentiel retenu et identifier les éléments de preuve manquants.',
  ifs: 'Étudier un écart de fabrication ou de traçabilité et préparer une action argumentée selon le référentiel IFS retenu.',
  'fssc-22000':
    'Relier un scénario de fabrication aux dangers alimentaires, aux programmes prérequis et aux exigences du schéma étudié.',
  'gestion-urgences':
    'Simuler un signalement d’incident, répartir les rôles et préparer le retour d’expérience après l’exercice.',
  'amelioration-continue':
    'Analyser les causes d’un problème récurrent et définir un indicateur permettant de vérifier l’effet de l’action.',
  interentreprises:
    'Comparer les pratiques des participants à partir d’un cas commun, en préservant les informations propres à chaque entreprise.',
  'intra-entreprise':
    'Travailler sur une situation de l’entreprise et préparer une restitution commune aux équipes concernées.',
  'sur-mesure':
    'Construire avec le commanditaire un cas lié aux compétences visées, puis organiser son transfert vers le poste de travail.',
  'iso-17025':
    'Examiner un enregistrement de laboratoire, une preuve de compétence et un écart technique lors d’une simulation d’audit.',
  metrologie:
    'Exploiter un résultat d’étalonnage et discuter l’aptitude d’un équipement au regard du besoin de mesure.',
  'gestion-non-conformites':
    'Formuler un écart, rechercher ses causes et préparer une vérification de l’efficacité de l’action corrective.',
};
export const offeringCopy: Record<string, Record<string, Copy>> = {
  'conseil-accompagnement-iso': {
    'diagnostic-initial': [
      'Un diagnostic situe les pratiques de votre entreprise avant de définir les moyens d’un accompagnement. Les écarts sont appréciés sur les activités réelles, et pas seulement sur les procédures disponibles.',
      'Délimiter les activités et le référentiel à examiner.|Croiser entretiens, documents et observations de terrain.|Restituer les écarts avec leurs éléments factuels.|Prioriser les actions selon les risques et les ressources.',
      'Vous disposez d’un point de départ partagé pour décider des priorités et du périmètre de la mission.',
    ],
    'systeme-management': [
      'Un système de management relie les objectifs de la direction aux responsabilités et aux pratiques des équipes. Sa construction doit faciliter le travail quotidien et le suivi des résultats.',
      'Définir les objectifs et les interfaces entre activités.|Structurer les rôles, processus et règles de fonctionnement.|Déployer les pratiques avec les responsables concernés.|Examiner les résultats lors des revues et ajuster le système.',
      'L’organisation gagne en cohérence : les règles, les documents et les indicateurs servent les mêmes objectifs.',
    ],
    'management-risques': [
      'L’analyse des risques et opportunités aide à choisir les sujets à traiter avant qu’ils ne perturbent l’activité. Elle tient compte du contexte, des interfaces et des moyens déjà en place.',
      'Identifier les activités, les enjeux et les parties intéressées.|Définir des critères d’évaluation compréhensibles pour les équipes.|Attribuer les actions de traitement et leurs responsables.|Réexaminer les risques après changement ou retour d’expérience.',
      'La cartographie devient un outil de décision plutôt qu’un inventaire de risques sans suite opérationnelle.',
    ],
    'preparation-certification': [
      'La préparation à la certification consiste à vérifier que les pratiques annoncées sont effectivement déployées. L’accompagnement du cabinet reste distinct de l’audit et de la décision de l’organisme certificateur.',
      'Revoir le périmètre et les critères du référentiel.|Vérifier les preuves de fonctionnement et les écarts ouverts.|Préparer les interlocuteurs à expliquer leurs pratiques.|Suivre les actions avant l’évaluation indépendante.',
      'Les équipes abordent l’évaluation avec une meilleure connaissance du système et de ses points à consolider.',
    ],
    'amelioration-continue': [
      'Une démarche d’amélioration utile part des difficultés rencontrées par les clients et les équipes. Elle organise le choix des actions et la mesure de leur efficacité dans la durée.',
      'Choisir les problèmes à partir des données disponibles.|Rechercher les causes avec les acteurs du processus.|Expérimenter des actions et définir les critères de réussite.|Vérifier les effets avant de généraliser les pratiques.',
      'Les efforts sont concentrés sur des améliorations observables, avec des responsabilités et un suivi explicites.',
    ],
    'iso-9001': [
      'L’accompagnement qualité rapproche les attentes clients, la maîtrise des processus et les objectifs de l’entreprise. Le niveau de documentation est adapté à la taille et à la maturité de l’organisation.',
      'Décrire le périmètre qualité et les attentes clients.|Clarifier les processus, leurs interfaces et leurs responsables.|Déployer les indicateurs, les audits internes et les actions correctives.|Préparer la revue du système et l’évaluation externe.',
      'La démarche aide à stabiliser les pratiques, traiter les réclamations et piloter la satisfaction client.',
    ],
    'iso-14001': [
      'L’accompagnement environnemental part des activités du site et de leurs interactions avec l’environnement. Il relie analyse des impacts, exigences à examiner et actions de maîtrise.',
      'Recenser les activités et les aspects environnementaux.|Prioriser les impacts et définir les objectifs environnementaux.|Organiser la surveillance, les consignes et les responsabilités.|Revoir les résultats et préparer les évaluations du système.',
      'Les responsables disposent d’une lecture commune des impacts et des actions à suivre sur le terrain.',
    ],
    'iso-45001': [
      'Un système de santé et sécurité au travail se construit avec les personnes exposées et leur encadrement. Les situations de travail, les changements et les retours d’expérience orientent la prévention.',
      'Décrire les activités et identifier les dangers professionnels.|Associer les travailleurs à l’analyse des risques.|Structurer les mesures de prévention et la préparation aux urgences.|Examiner les incidents, les indicateurs et les actions engagées.',
      'La prévention est reliée aux opérations, aux responsabilités et aux moyens de maîtrise disponibles.',
    ],
    'iso-27001': [
      'Le système de management de la sécurité de l’information doit couvrir un périmètre clairement défini. Les risques sont examinés selon les informations, les usages et les dépendances de l’organisation.',
      'Identifier les informations et activités incluses dans le périmètre.|Apprécier les risques avec les propriétaires des informations.|Organiser le traitement, les responsabilités et les preuves associées.|Évaluer le fonctionnement du dispositif avant la préparation à l’audit.',
      'Les choix de sécurité sont justifiés par les besoins métiers et suivis dans un cadre de management cohérent.',
    ],
    'iso-22000': [
      'La sécurité des denrées repose sur une organisation qui relie les dangers alimentaires aux procédés et aux mesures de maîtrise. L’accompagnement tient compte du rôle de l’entreprise dans la chaîne alimentaire.',
      'Décrire les produits, les procédés et les activités concernées.|Examiner les dangers et l’organisation des mesures de maîtrise.|Structurer la surveillance, la traçabilité et la communication.|Évaluer les pratiques et préparer les équipes aux audits.',
      'Le système aide les équipes à comprendre comment leurs opérations contribuent à la sécurité des denrées.',
    ],
    'iso-50001': [
      'Le management de l’énergie nécessite des données de consommation exploitables et une connaissance des usages. Les priorités sont établies avec les responsables techniques et les utilisateurs des installations.',
      'Définir le périmètre et les données énergétiques disponibles.|Examiner les usages et les facteurs qui influencent les consommations.|Construire les objectifs, indicateurs et plans d’action.|Suivre les résultats et réviser les priorités énergétiques.',
      'La démarche rend les décisions énergétiques plus traçables et facilite l’évaluation des actions réalisées.',
    ],
    'iso-37001': [
      'La prévention de la corruption se raisonne selon les activités, les relations d’affaires et les situations d’exposition. L’accompagnement vise un dispositif proportionné et compréhensible par les fonctions concernées.',
      'Examiner les activités et les risques de corruption.|Clarifier les responsabilités, contrôles et règles internes.|Préparer la sensibilisation et les moyens de signalement appropriés.|Évaluer le dispositif et suivre les actions d’amélioration.',
      'Les responsabilités et les points de vigilance sont mieux identifiés dans les opérations et les relations d’affaires.',
    ],
    'iso-13485': [
      'L’accompagnement qualité est défini selon le rôle de l’entreprise dans le cycle de vie des dispositifs médicaux. La traçabilité, les enregistrements et la maîtrise des activités sous-traitées en constituent des points de travail importants.',
      'Définir les dispositifs, activités et interfaces concernés.|Examiner la documentation et les exigences applicables au rôle de l’entreprise.|Structurer la traçabilité et les contrôles des processus.|Vérifier les preuves et préparer l’organisation à l’évaluation.',
      'Le système qualité relie les responsabilités, les opérations et les preuves attendues pour les activités retenues.',
    ],
    'iso-17020': [
      'L’accompagnement d’un organisme d’inspection porte sur son organisation, ses compétences et son impartialité. Il est distinct du développement du propre pôle d’inspection de NYXPERTISE HSE.',
      'Définir les domaines et le périmètre d’inspection envisagés.|Examiner l’impartialité, les compétences et les moyens techniques.|Structurer les méthodes, enregistrements et revues internes.|Préparer le dossier et les équipes à l’évaluation compétente.',
      'L’organisme peut identifier les conditions à réunir avant d’engager ou de poursuivre sa démarche d’évaluation.',
    ],
    'cartographie-processus': [
      'La cartographie décrit comment les activités contribuent au service rendu et où se situent leurs interfaces. Elle sert à clarifier le fonctionnement réel avant de définir des fiches et des indicateurs.',
      'Identifier les activités et les résultats attendus.|Décrire les flux, entrées, sorties et interfaces.|Attribuer les responsabilités de pilotage des processus.|Revoir la cartographie avec les équipes utilisatrices.',
      'Une représentation partagée facilite la coordination et rend visibles les ruptures entre services.',
    ],
    documentation: [
      'La documentation doit aider les équipes à réaliser et à justifier leurs activités. Le travail porte sur l’utilité des documents, leur accès et les règles de mise à jour.',
      'Inventorier les documents et les enregistrements déjà utilisés.|Éliminer les doublons et définir une organisation documentaire.|Adapter les modèles aux pratiques des utilisateurs.|Organiser la validation, les versions et la conservation.',
      'Les équipes retrouvent plus facilement les informations utiles et les preuves nécessaires au suivi du système.',
    ],
    'indicateurs-performance': [
      'Un indicateur n’est utile que si sa définition et son usage sont compris. La mission relie les objectifs, les données disponibles et les décisions à prendre lors des revues.',
      'Clarifier les décisions et les objectifs à éclairer.|Définir les données, calculs et responsabilités de collecte.|Construire un tableau de bord adapté aux utilisateurs.|Organiser les revues et l’exploitation des écarts observés.',
      'Le pilotage s’appuie sur des données interprétables et sur des actions suivies, plutôt que sur une accumulation de chiffres.',
    ],
    'gestion-non-conformites': [
      'Le traitement d’une non-conformité distingue la correction immédiate et l’action sur ses causes. La mission aide à organiser les enregistrements et la vérification des actions correctives.',
      'Qualifier les écarts et sécuriser les situations concernées.|Rechercher les causes à partir d’éléments factuels.|Attribuer les actions et les échéances de traitement.|Vérifier l’efficacité avant de clôturer les écarts.',
      'Le suivi devient plus lisible et les enseignements des écarts peuvent alimenter l’amélioration des pratiques.',
    ],
    'iso-22301': [
      'La continuité d’activité part des opérations prioritaires et des effets d’une interruption. L’accompagnement relie les dépendances, les ressources critiques et les modalités de reprise.',
      'Identifier les activités prioritaires et leurs dépendances.|Analyser les impacts d’interruption et les besoins de reprise.|Préparer les stratégies, plans et responsabilités de continuité.|Organiser les exercices et exploiter leurs retours.',
      'L’entreprise dispose d’un cadre de préparation et de révision de ses dispositifs face aux perturbations.',
    ],
    'iso-37301': [
      'Le management de la conformité rapproche les obligations identifiées, les risques de non-conformité et la gouvernance. Le registre des textes constitue une entrée de travail, sans remplacer l’évaluation des pratiques.',
      'Définir le périmètre et les obligations à examiner.|Cartographier les risques et clarifier les responsabilités.|Organiser les politiques, contrôles et actions de sensibilisation.|Évaluer le dispositif et préparer la revue de direction.',
      'Les responsables peuvent relier les obligations aux contrôles, aux preuves et aux actions de leur organisation.',
    ],
    'iso-31000': [
      'Le management du risque aide l’organisation à décider en tenant compte des incertitudes qui pèsent sur ses objectifs. L’accompagnement adapte les lignes directrices à votre gouvernance et à vos activités.',
      'Définir le contexte, le périmètre et les critères de risque.|Identifier et analyser les risques avec les responsables concernés.|Choisir les traitements, les responsables et les échéances.|Suivre les risques et réviser les priorités.',
      'L’organisation dispose d’une méthode partagée pour comparer ses risques et suivre les actions décidées.',
    ],
    'iso-39001': [
      'Le risque routier concerne les déplacements professionnels, les livraisons et la circulation liée aux activités. L’accompagnement examine les conducteurs, les véhicules, les trajets et l’organisation du travail.',
      'Recenser les déplacements et les situations d’exposition.|Analyser les événements routiers et les pratiques existantes.|Définir les objectifs, les règles et les actions de prévention.|Suivre les résultats et préparer la revue du système.',
      'Les responsables peuvent cibler les situations routières prioritaires et suivre les actions de prévention.',
    ],
    'iso-26001': [
      'La responsabilité sociétale porte sur les effets des décisions et des activités de l’organisation sur la société et l’environnement. L’accompagnement part de vos pratiques et des attentes de vos parties prenantes.',
      'Identifier les parties prenantes et leurs attentes.|Examiner les pratiques sociales, environnementales et de gouvernance.|Retenir les domaines d’action prioritaires.|Organiser le suivi et la communication de la démarche.',
      'La direction dispose d’un cadre pour hiérarchiser ses engagements et rendre compte des actions menées.',
    ],
  },
  'audit-certification': {
    'audit-interne': [
      'L’audit interne examine le fonctionnement des processus au regard des critères retenus par l’organisation. Il apporte des constats factuels au pilotage et à la préparation des améliorations.',
      'Définir le programme, les critères et les processus audités.|Conduire les entretiens et observer les pratiques.|Restituer les points maîtrisés et les écarts documentés.|Suivre les actions correctives selon les modalités convenues.',
      'La direction dispose d’éléments pour apprécier l’efficacité du système et décider des suites à donner.',
    ],
    'audit-fournisseur': [
      'L’audit fournisseur examine la capacité d’un prestataire à répondre aux exigences définies pour la relation. Il prend en compte les produits, services et risques de sous-traitance concernés.',
      'Préciser les exigences d’achat et le périmètre fournisseur.|Préparer la grille avec les responsables qualité et achats.|Évaluer les pratiques et les preuves chez le fournisseur.|Partager les constats et définir le suivi des engagements.',
      'L’évaluation aide à cibler les points de maîtrise nécessaires dans la chaîne de valeur.',
    ],
    'audit-blanc': [
      'L’audit à blanc met l’organisation en situation avant une évaluation externe. Il permet de repérer les incohérences entre les pratiques, les documents et les explications des équipes.',
      'Retenir le référentiel et le périmètre de la simulation.|Préparer un parcours d’audit représentatif des activités.|Restituer les écarts et les preuves à compléter.|Définir les priorités de préparation avant l’évaluation externe.',
      'Les équipes identifient les points à consolider sans confondre cette simulation avec une décision de certification.',
    ],
    'audit-hse': [
      'L’audit HSE relie les conditions de travail aux aspects environnementaux et à la maîtrise des opérations. L’observation du terrain complète l’analyse documentaire.',
      'Définir les sites, activités et critères HSE retenus.|Observer les situations et échanger avec les responsables.|Documenter les écarts et les mesures de maîtrise observées.|Prioriser les actions et les modalités de vérification.',
      'La restitution rapproche les risques du terrain et les actions à organiser avec l’encadrement.',
    ],
    'audit-securite-alimentaire': [
      'L’audit de sécurité alimentaire examine les pratiques qui contribuent à la maîtrise des dangers liés aux denrées. Le périmètre dépend des activités de production, de stockage ou de distribution concernées.',
      'Décrire les produits, les flux et les critères d’audit.|Examiner les pratiques d’hygiène et les mesures de maîtrise.|Rechercher les preuves de surveillance et de traçabilité.|Restituer les écarts et les actions prioritaires.',
      'L’entreprise obtient une lecture structurée des points à renforcer dans son organisation de sécurité alimentaire.',
    ],
    'audit-conformite-reglementaire': [
      'Cet audit examine les preuves disponibles au regard des exigences applicables identifiées. La sélection des textes et leur applicabilité sont distinguées de l’évaluation effective des pratiques.',
      'Convenir des activités et du registre à examiner.|Définir les critères et les preuves attendues.|Évaluer les pratiques par documents, entretiens et observations.|Qualifier les écarts et proposer des priorités de traitement.',
      'Les constats peuvent alimenter un plan de conformité sans présumer une conformité juridique globale.',
    ],
    'audit-seconde-partie': [
      'L’audit de seconde partie répond aux besoins d’un donneur d’ordre vis-à-vis d’un fournisseur ou partenaire. Ses critères peuvent intégrer des exigences contractuelles et opérationnelles propres à la relation.',
      'Définir les engagements et les risques de la relation.|Convenir des critères avec le donneur d’ordre.|Examiner les capacités et les pratiques du partenaire.|Restituer les constats et organiser les points de suivi.',
      'L’audit éclaire les décisions de la relation fournisseur avec des critères explicites et des éléments vérifiables.',
    ],
    'audit-diagnostic': [
      'L’audit diagnostic apporte un état des lieux avant une démarche de structuration ou un changement important. Il fait ressortir les écarts qui conditionnent la suite du travail.',
      'Préciser les objectifs et les activités du diagnostic.|Recueillir les documents et interroger les interlocuteurs clés.|Analyser les écarts et les pratiques déjà maîtrisées.|Construire une feuille de route priorisée.',
      'Les responsables disposent d’une base concrète pour cadrer les ressources et les prochaines étapes.',
    ],
    'audit-processus': [
      'L’audit de processus suit une activité de ses entrées jusqu’à ses résultats. Il examine les interfaces, les risques et les moyens utilisés pour tenir les engagements du processus.',
      'Choisir le processus et les critères de fonctionnement.|Suivre un parcours représentatif avec ses acteurs.|Examiner les contrôles et les résultats disponibles.|Restituer les ruptures et les actions de progrès.',
      'Les points de coordination et de maîtrise sont reliés au fonctionnement réel du processus.',
    ],
    'audit-performance': [
      'L’audit de performance rapproche les objectifs, les indicateurs et les pratiques de décision. Il cherche à comprendre comment les résultats sont analysés et transformés en actions.',
      'Clarifier les objectifs et les indicateurs retenus.|Examiner la fiabilité et l’utilisation des données.|Observer les revues et les décisions de pilotage.|Restituer les écarts de cohérence et les priorités.',
      'L’organisation peut mieux distinguer un problème de résultat, de mesure ou de pilotage.',
    ],
    'audit-qhse-integre': [
      'L’audit intégré examine les interactions entre qualité, environnement et santé-sécurité. Il recherche une cohérence des processus et des actions, tout en conservant les critères propres à chaque domaine.',
      'Définir les référentiels et processus communs.|Préparer un plan d’audit coordonné QHSE.|Évaluer les pratiques communes et les exigences spécifiques.|Restituer les écarts et les priorités transversales.',
      'Les équipes disposent d’une synthèse commune pour éviter des plans d’action cloisonnés ou redondants.',
    ],
  },
  'formation-professionnelle': {
    'systemes-management-iso': [
      'Cette formation situe les systèmes de management et leur utilisation dans l’entreprise. Les participants relient les référentiels aux responsabilités, aux processus et aux preuves de fonctionnement.',
      'Identifier les référentiels et les besoins des participants.|Travailler sur le contexte, les processus et les objectifs.|Analyser des exemples de documents et d’indicateurs.|Préparer la transposition des acquis dans l’organisation.',
      'Les participants acquièrent des repères pour contribuer au fonctionnement d’un système de management.',
    ],
    'auditeur-interne': [
      'Le parcours travaille les compétences de préparation, de conduite et de restitution d’un audit interne. Les exercices portent sur les entretiens, la recherche de preuves et la formulation des constats.',
      'Clarifier le rôle de l’auditeur et les critères d’audit.|Construire un plan et une grille d’entretien.|Simuler des entretiens et rédiger des constats factuels.|Restituer les résultats et préparer le suivi des écarts.',
      'Les participants s’entraînent à conduire un audit utile au fonctionnement et à l’amélioration des processus.',
    ],
    'securite-alimentaire-haccp': [
      'La formation relie la logique HACCP à la maîtrise des dangers et aux pratiques de sécurité alimentaire. Les cas sont choisis selon les produits et les procédés du public concerné.',
      'Décrire les activités et les dangers alimentaires.|Étudier les principes de l’analyse des dangers.|Travailler sur les mesures de maîtrise et leur surveillance.|Exploiter un cas de traçabilité ou d’écart alimentaire.',
      'Les équipes comprennent mieux les liens entre les dangers identifiés et les mesures appliquées dans leurs opérations.',
    ],
    'prevention-risques-hse': [
      'Le parcours développe une lecture commune des dangers au travail et des actions de prévention. L’observation de situations professionnelles sert de point de départ aux exercices.',
      'Identifier les situations de travail du public concerné.|Repérer les dangers et apprécier les risques.|Choisir des actions de prévention adaptées.|Préparer la remontée des anomalies et le suivi des actions.',
      'Les participants peuvent contribuer à une prévention plus concrète au niveau des postes et des équipes.',
    ],
    'conformite-reglementaire': [
      'Cette formation distingue la veille, l’identification des exigences et l’évaluation de conformité. Elle montre comment organiser un registre et exploiter les écarts avec les responsables métiers.',
      'Situer les sources et le périmètre réglementaire.|Travailler sur l’analyse d’applicabilité des textes.|Construire une grille de preuves et d’évaluation.|Préparer un plan d’action et son suivi.',
      'Les participants disposent d’une méthode pour relier les textes aux activités et aux éléments de preuve.',
    ],
    'iso-9001': [
      'La formation qualité rend les principes d’ISO 9001 compréhensibles pour les pilotes de processus et les équipes. Elle privilégie les attentes clients, les interfaces et l’amélioration des pratiques.',
      'Situer le système qualité dans les activités de l’entreprise.|Décrire les processus et les attentes clients.|Étudier des indicateurs, réclamations et écarts qualité.|Préparer une action d’amélioration adaptée au poste.',
      'Les participants peuvent contribuer à un système qualité cohérent avec les engagements de l’entreprise.',
    ],
    'iso-14001': [
      'Le programme environnemental travaille la relation entre les activités, leurs aspects et leurs impacts. Il s’appuie sur l’analyse environnementale et le suivi des actions.',
      'Décrire les activités et leurs interactions environnementales.|Distinguer les aspects, impacts et moyens de maîtrise.|Étudier les objectifs et les données de surveillance.|Exploiter un cas d’action environnementale.',
      'Les participants apprennent à situer leur rôle dans la maîtrise environnementale du site.',
    ],
    'iso-45001': [
      'La formation SST relie les principes du système aux situations de travail. La participation des équipes et le retour d’expérience occupent une place centrale dans les cas pratiques.',
      'Situer les acteurs et responsabilités de la prévention.|Identifier les dangers d’une situation professionnelle.|Étudier la maîtrise des risques et les changements.|Préparer le suivi d’une action de prévention.',
      'Les participants renforcent leur capacité à contribuer au système de santé et sécurité au travail.',
    ],
    'iso-22000': [
      'Le programme présente l’organisation d’un système de sécurité des denrées alimentaires. Il relie les processus de l’entreprise à l’analyse des dangers, à la surveillance et à la communication.',
      'Situer l’activité dans la chaîne alimentaire.|Étudier les dangers et les mesures de maîtrise.|Examiner les enregistrements et la traçabilité.|Analyser un cas d’écart et ses suites.',
      'Les équipes disposent de repères pour expliquer leurs pratiques de sécurité alimentaire et les preuves associées.',
    ],
    'iso-27001': [
      'La formation aborde la sécurité de l’information par le management des risques et les usages métiers. Elle distingue le cadre du système et les choix de mesures à adapter à l’organisation.',
      'Définir un périmètre de système de sécurité.|Identifier les informations et les risques à examiner.|Travailler sur le traitement et les responsabilités.|Préparer un suivi des actions et des résultats.',
      'Les participants comprennent comment relier les besoins de sécurité au fonctionnement du système de management.',
    ],
    'techniques-audit': [
      'Cette formation entraîne à questionner, observer et rechercher des preuves. Elle insiste sur la distinction entre un avis, une information à approfondir et un constat démontré.',
      'Définir les objectifs et les critères d’un audit.|Préparer des questions ouvertes et des pistes de vérification.|Simuler un entretien et confronter les éléments recueillis.|Rédiger et restituer des constats compréhensibles.',
      'Les participants améliorent la qualité de leurs entretiens et la précision de leurs restitutions.',
    ],
    'risques-professionnels': [
      'Le programme part des tâches et des conditions de réalisation du travail. Les participants s’entraînent à identifier les dangers et à hiérarchiser les actions de prévention.',
      'Observer une situation de travail représentative.|Identifier les personnes exposées et les dangers.|Apprécier les risques et les moyens de maîtrise.|Préparer des actions avec des responsables et un suivi.',
      'L’analyse aide les équipes à choisir des actions proportionnées aux situations rencontrées.',
    ],
    'risques-environnementaux': [
      'La formation examine les effets possibles des activités sur l’environnement, en fonctionnement habituel et en situation dégradée. Elle relie l’analyse aux moyens de surveillance et de maîtrise.',
      'Décrire les activités et les milieux concernés.|Identifier les aspects et situations à risque.|Choisir les données de surveillance et les mesures de maîtrise.|Analyser un cas d’incident environnemental.',
      'Les participants peuvent contribuer à une analyse environnementale et à un plan d’action exploitable.',
    ],
    'securite-industrielle': [
      'Le parcours traite les interfaces entre installations, opérations et intervenants. Il privilégie l’identification des situations dangereuses et la coordination de la prévention.',
      'Identifier les opérations et les interfaces à risque.|Étudier les barrières et consignes de sécurité.|Travailler sur les changements et la coactivité.|Préparer un retour d’expérience et des actions de prévention.',
      'Les équipes développent une lecture commune des risques d’exploitation et des points de coordination.',
    ],
    brcgs: [
      'Le programme est cadré selon le référentiel BRCGS correspondant à l’activité et sa version applicable. Il aide les équipes à comprendre les critères du schéma et à les relier à leurs pratiques.',
      'Qualifier l’activité et le référentiel à étudier.|Relier les attentes du schéma aux pratiques produit.|Analyser des écarts et des preuves de maîtrise.|Préparer les points de travail pour les équipes.',
      'Les participants identifient les questions à traiter avant de préparer une évaluation selon le schéma retenu.',
    ],
    ifs: [
      'La formation situe le référentiel IFS adapté à l’activité et aux besoins de l’entreprise. Les exemples sont choisis selon les responsabilités qualité et opérationnelles des participants.',
      'Préciser l’activité et le périmètre du programme.|Étudier les pratiques de qualité et de sécurité produit.|Examiner des situations d’écart et les preuves associées.|Préparer une feuille de travail pour l’organisation.',
      'Les équipes disposent de repères pour organiser leur préparation sans présumer une reconnaissance de formation par le propriétaire du schéma.',
    ],
    'fssc-22000': [
      'Le programme présente l’articulation du schéma FSSC 22000 avec le management de la sécurité alimentaire. Son contenu est précisé selon la catégorie d’activité et la version à examiner.',
      'Qualifier les activités et les connaissances du public.|Situer les composantes du schéma retenu.|Étudier des situations de maîtrise des dangers.|Préparer les actions de formation complémentaires.',
      'Les participants comprennent les liens entre le système de management et les attentes propres au schéma.',
    ],
    'gestion-urgences': [
      'La formation prépare la coordination des rôles, des alertes et des actions dans une situation dégradée. Elle utilise des scénarios adaptés aux activités des participants.',
      'Identifier les situations d’urgence à travailler.|Clarifier les rôles et les circuits d’alerte.|Simuler la coordination et les décisions utiles.|Exploiter le retour d’expérience de l’exercice.',
      'Les équipes peuvent mieux préparer leurs échanges et leurs responsabilités avant une situation réelle.',
    ],
    'amelioration-continue': [
      'Le parcours propose une méthode de résolution de problèmes à partir de faits observables. Les exercices relient l’analyse des causes au choix et au suivi des actions.',
      'Décrire un problème et son effet opérationnel.|Rechercher les causes avec les données disponibles.|Construire une action et des critères d’évaluation.|Vérifier les résultats et capitaliser les enseignements.',
      'Les participants disposent d’une démarche pour traiter les difficultés sans se limiter à des corrections ponctuelles.',
    ],
    interentreprises: [
      'Le format interentreprises réunit des professionnels autour d’un thème commun et favorise les échanges de pratiques. Une demande sert à préciser le besoin ; elle ne réserve pas une session non annoncée.',
      'Recueillir le thème et le niveau des participants.|Proposer un programme compatible avec les attentes communes.|Associer apports, exercices et échanges entre métiers.|Préparer la transposition dans chaque organisation.',
      'Les participants confrontent leurs expériences tout en travaillant les compétences prévues au programme.',
    ],
    'intra-entreprise': [
      'Le format intra-entreprise s’adresse à une équipe d’une même organisation. Les exemples et les exercices peuvent s’appuyer sur ses processus, sous réserve de préparer les informations nécessaires.',
      'Qualifier les objectifs et le public de l’entreprise.|Sélectionner des cas et documents utilisables en formation.|Travailler les situations avec les participants.|Définir les suites utiles au transfert des acquis.',
      'Le groupe relie les apprentissages à des pratiques communes et à des responsabilités identifiées.',
    ],
    'sur-mesure': [
      'Un programme sur mesure se construit à partir des compétences recherchées et des situations de travail. Le choix des contenus précède la confirmation du format et des modalités.',
      'Analyser les besoins et le niveau du public.|Définir les objectifs pédagogiques et les cas pratiques.|Construire le parcours avec les responsables concernés.|Préparer l’évaluation et le transfert en situation professionnelle.',
      'La proposition de formation correspond aux usages attendus et aux contraintes de l’organisation.',
    ],
    'iso-17025': [
      'Le programme rapproche les exigences de compétence du laboratoire et ses pratiques techniques. Les participants travaillent sur les documents, les méthodes et les preuves de validité des résultats.',
      'Identifier les activités et fonctions des participants.|Étudier les méthodes, équipements et enregistrements.|Simuler un entretien ou une séquence d’audit technique.|Préparer les applications dans le laboratoire.',
      'Les participants comprennent comment le système de management soutient la maîtrise des essais ou étalonnages.',
    ],
    metrologie: [
      'La formation relie les besoins de mesure à l’aptitude des équipements et à l’exploitation des étalonnages. Les cas pratiques portent sur les données réellement utiles aux décisions techniques.',
      'Qualifier les mesures et équipements utilisés par le public.|Examiner la traçabilité et les résultats d’étalonnage.|Travailler sur les critères d’acceptation et les incertitudes.|Préparer une fiche de suivi ou une décision technique.',
      'Les participants peuvent mieux exploiter les données métrologiques et justifier les décisions sur les équipements.',
    ],
    'gestion-non-conformites': [
      'Le programme entraîne à décrire un écart, en rechercher les causes et vérifier une action corrective. Les exercices distinguent les mesures immédiates et la prévention de la répétition.',
      'Qualifier un constat à partir d’une situation professionnelle.|Différencier correction, cause et action corrective.|Construire des actions et des critères d’efficacité.|Simuler une revue de suivi avant clôture.',
      'Les participants améliorent la traçabilité et la pertinence du traitement des écarts.',
    ],
  },
  'inspection-controle-reglementaire': {
    'equipements-travail': [
      'La demande porte sur des équipements utilisés dans les opérations de l’entreprise. Le premier échange rassemble les informations nécessaires pour examiner un périmètre d’intervention envisageable.',
      'Identifier les équipements et leurs usages.|Recueillir les documents et l’historique disponibles.|Examiner les compétences et conditions d’intervention requises.|Répondre sur les suites possibles sans réserver un contrôle.',
      'L’entreprise sait quelles informations préparer avant toute confirmation de faisabilité ou de disponibilité.',
    ],
    'installations-industrielles': [
      'Une installation industrielle comporte des équipements et des interfaces qui doivent être décrits avant de définir une vérification. La demande est qualifiée selon les procédés et les contraintes d’exploitation.',
      'Décrire l’installation et son fonctionnement.|Recenser les données et les interfaces techniques.|Examiner les conditions d’accès et les autorisations nécessaires.|Préciser le périmètre éventuellement réalisable.',
      'Le cadrage évite de confondre une demande technique avec une prestation déjà autorisée et disponible.',
    ],
    'installations-electriques': [
      'Le besoin de vérification électrique doit préciser les installations concernées et les conditions de sécurité de l’intervention. Les documents techniques disponibles servent à qualifier la demande.',
      'Identifier les parties d’installation et leurs usages.|Rassembler les plans et historiques disponibles.|Examiner les accès, compétences et conditions de sécurité.|Confirmer uniquement les possibilités réellement disponibles.',
      'Les responsables peuvent préparer une description technique et documentaire utile à l’étude du besoin.',
    ],
    'equipements-pression': [
      'Les équipements sous pression sont étudiés à partir de leur identification et de leurs conditions de service. Les contrôles éventuels dépendent du cadre applicable et des autorisations de l’intervenant.',
      'Identifier les équipements et leurs conditions de service.|Recueillir les dossiers et vérifications antérieures.|Examiner les critères et compétences nécessaires.|Répondre sur le périmètre et les conditions envisageables.',
      'La demande est mieux documentée avant toute décision sur une intervention.',
    ],
    'iso-17020': [
      'Cette page présente les principes qui orientent le développement du pôle d’inspection du cabinet. Elle ne constitue pas une annonce d’accréditation ni une offre de certification ISO.',
      'Décrire les domaines d’inspection envisagés.|Examiner les besoins de compétence et d’impartialité.|Structurer les méthodes et la traçabilité des opérations.|Vérifier les conditions préalables aux prestations annoncées.',
      'Les entreprises comprennent le cadre du pôle et les limites de sa disponibilité actuelle.',
    ],
    'appareils-levage': [
      'La qualification d’un besoin en levage commence par l’inventaire des appareils et leur utilisation. Les conditions d’exploitation et les documents techniques sont examinés avant toute proposition.',
      'Décrire les appareils et les opérations de levage.|Recueillir les caractéristiques et l’historique technique.|Examiner les conditions de sécurité et les compétences requises.|Préciser les suites possibles de la demande.',
      'Le responsable du parc dispose d’une liste claire des éléments à réunir pour l’étude du besoin.',
    ],
    'equipements-securite': [
      'Les équipements de sécurité doivent être situés par rapport à leur fonction et à leurs conditions d’utilisation. La demande ne présume aucune habilitation du cabinet à effectuer une vérification donnée.',
      'Identifier les fonctions et les équipements concernés.|Recueillir les notices et les suivis disponibles.|Examiner les critères techniques et autorisations applicables.|Répondre sur les conditions de faisabilité.',
      'Le cadrage permet de distinguer le besoin exprimé et les moyens à confirmer pour y répondre.',
    ],
    'installations-a-risques': [
      'La qualification tient compte des procédés, des situations dangereuses et des contraintes d’accès. Elle sert à comprendre la demande avant de fixer un éventuel périmètre technique.',
      'Décrire les installations et les scénarios concernés.|Rassembler les données techniques et les consignes d’accès.|Examiner les moyens et compétences nécessaires.|Préciser les limites et suites envisageables.',
      'L’entreprise prépare un besoin technique explicite sans présumer la disponibilité de l’inspection.',
    ],
    'controles-specifiques': [
      'Une demande de contrôle particulière doit faire l’objet d’une étude de faisabilité. Les critères, les moyens et les autorisations sont examinés avant toute annonce de prestation.',
      'Préciser l’objet et le résultat attendu du contrôle.|Identifier les critères et les données techniques.|Examiner les compétences et moyens disponibles.|Formuler une réponse de faisabilité ou d’orientation.',
      'Le demandeur obtient une qualification préalable plutôt qu’une promesse de contrôle non vérifiée.',
    ],
  },
  'veille-reglementaire-conformite': {
    'veille-hse': [
      'La veille HSE organise l’identification des évolutions susceptibles de concerner les activités de l’entreprise. L’information doit être qualifiée puis transmise aux responsables qui peuvent en examiner les conséquences.',
      'Définir les activités, sites et domaines de veille.|Identifier les sources et règles de sélection des textes.|Qualifier les évolutions et leurs destinataires internes.|Organiser la revue des suites et des actions nécessaires.',
      'Les informations reçues sont reliées aux activités et aux responsabilités de l’entreprise.',
    ],
    'registre-exigences-legales': [
      'Le registre rassemble les exigences identifiées et leur lien avec le périmètre de l’entreprise. Il doit permettre de retrouver les textes, les activités concernées et les éléments à examiner.',
      'Décrire le périmètre et les sources du registre.|Analyser l’applicabilité avec les responsables métiers.|Structurer les obligations et les preuves à rechercher.|Définir les responsabilités de mise à jour.',
      'Le registre devient un support d’évaluation et de suivi plutôt qu’une simple liste documentaire.',
    ],
    'evaluation-conformite': [
      'L’évaluation compare les pratiques et les preuves disponibles aux exigences identifiées comme applicables. Elle distingue l’absence d’information, l’écart observé et les actions à approfondir.',
      'Convenir des critères et activités à évaluer.|Rassembler les preuves et interroger les responsables.|Qualifier les constats et les écarts documentés.|Construire les priorités de traitement et de suivi.',
      'Les responsables disposent d’un état de situation exploitable pour organiser la mise en conformité.',
    ],
    'pilotage-digital': [
      'Le pilotage digital commence par l’organisation des données et des responsabilités. La présentation de LEGANYX ou de WORLDLEXNET doit être reliée aux usages disponibles et au périmètre retenu.',
      'Décrire le suivi actuel des obligations et actions.|Identifier les données et les utilisateurs concernés.|Étudier les usages et modalités des solutions présentées.|Définir les responsabilités de mise à jour et de revue.',
      'Le choix d’un outil repose sur les besoins du suivi, sans présumer une intégration entre les solutions.',
    ],
    'textes-reglementaires': [
      'L’identification des textes repose sur une description suffisamment précise des activités et installations. Elle prépare l’analyse des obligations sans assimiler la présence d’un texte à son applicabilité automatique.',
      'Inventorier les activités, équipements et usages du site.|Rechercher les textes dans les sources officielles pertinentes.|Examiner leur champ d’application avec les responsables.|Documenter les choix et les points à approfondir.',
      'La sélection des textes est traçable et peut être réexaminée lorsque le périmètre change.',
    ],
    'suivi-reglementaire': [
      'Le suivi transforme les évolutions identifiées en sujets à examiner dans l’organisation. Il articule diffusion de l’information, analyse des effets et attribution des actions.',
      'Définir les destinataires et modalités de revue.|Qualifier les changements concernant le périmètre.|Relier les évolutions aux documents et actions concernés.|Vérifier la mise à jour des responsabilités et du registre.',
      'L’entreprise peut suivre les suites données aux évolutions au lieu de conserver des alertes sans traitement.',
    ],
    'mise-en-conformite': [
      'L’accompagnement part des écarts identifiés et des contraintes opérationnelles. Il aide à construire un plan priorisé, à attribuer les responsabilités et à conserver les éléments de suivi.',
      'Examiner les écarts et les risques associés.|Définir les priorités et les actions possibles.|Attribuer les responsables et les échéances convenues.|Revoir les preuves de réalisation et les points ouverts.',
      'La démarche relie les décisions de conformité à un plan d’action explicite et suivi.',
    ],
  },
  'expertise-laboratoires': {
    'iso-17025': [
      'L’accompagnement rapproche le système de management et la compétence technique du laboratoire. Il porte sur les activités effectivement incluses dans le périmètre d’essais ou d’étalonnage.',
      'Examiner le périmètre technique et les écarts initiaux.|Travailler les méthodes, compétences, équipements et enregistrements.|Analyser les constats internes et les actions correctives.|Préparer les preuves et les équipes à l’évaluation externe.',
      'Le laboratoire peut relier les résultats produits aux méthodes, aux compétences et aux éléments de preuve.',
    ],
    'accreditation-semac': [
      'La préparation SEMAC porte sur la cohérence de la portée demandée et du dossier présenté. La décision d’accréditation reste du ressort de l’organisme compétent.',
      'Définir la portée et les activités à présenter.|Examiner le dossier et les preuves de fonctionnement.|Traiter les écarts et vérifier leur suivi.|Préparer les interlocuteurs et les éléments d’évaluation.',
      'Le laboratoire identifie les éléments à consolider avant de présenter son dossier et ses activités.',
    ],
    metrologie: [
      'La maîtrise métrologique relie les besoins de mesure, les références et les résultats d’étalonnage. L’analyse dépend de l’usage des mesures et des décisions auxquelles elles contribuent.',
      'Identifier les mesures et critères utiles aux activités.|Examiner les références et les résultats d’étalonnage.|Organiser les décisions et le suivi métrologique.|Documenter les choix et les points à réexaminer.',
      'Les données métrologiques deviennent exploitables pour justifier l’aptitude des moyens de mesure.',
    ],
    'gestion-equipements': [
      'La gestion du parc doit rendre visibles l’aptitude à l’usage, les vérifications et les anomalies. Les fréquences et les critères sont étudiés selon les équipements et leur utilisation.',
      'Inventorier les équipements et leur criticité.|Construire les fiches de vie et le programme de suivi.|Organiser le traitement des anomalies et indisponibilités.|Revoir l’aptitude des équipements après intervention ou changement.',
      'Les équipes disposent d’un suivi cohérent des équipements et des preuves associées à leur utilisation.',
    ],
    'validation-methodes': [
      'Le dossier de méthode doit justifier son aptitude à l’usage prévu. Le travail distingue la validation d’une méthode et la vérification de sa mise en œuvre dans le laboratoire.',
      'Définir l’usage et les critères de performance à examiner.|Préparer le protocole et les données nécessaires.|Analyser les résultats et les limites de la méthode.|Structurer la justification et la revue du dossier.',
      'Le laboratoire peut expliquer sur quelles données repose l’emploi d’une méthode pour une activité donnée.',
    ],
    'incertitudes-mesure': [
      'L’estimation des incertitudes nécessite un modèle de mesure et des contributions documentées. Elle doit être cohérente avec les méthodes, les données et les conditions de réalisation.',
      'Préciser la mesure, son modèle et son usage.|Identifier les contributions et les données disponibles.|Construire et examiner le budget d’incertitude.|Documenter les hypothèses et leur révision.',
      'Les équipes peuvent mieux justifier la présentation et l’exploitation de l’incertitude associée à leurs résultats.',
    ],
    'audit-interne': [
      'L’audit du laboratoire examine le système de management et les activités techniques. L’observation d’une opération et l’examen des enregistrements complètent les entretiens.',
      'Définir les activités et critères représentatifs du laboratoire.|Observer les opérations et rechercher les preuves techniques.|Restituer les constats et analyser les écarts.|Vérifier le suivi des actions dans le programme interne.',
      'La restitution relie les écarts documentaires aux conditions réelles de réalisation des essais ou étalonnages.',
    ],
    'comparaisons-interlaboratoires': [
      'Les essais d’aptitude et les comparaisons contribuent à la surveillance des résultats. Leur choix et leur exploitation doivent correspondre aux activités techniques du laboratoire.',
      'Identifier les besoins de surveillance du périmètre.|Examiner les possibilités de participation adaptées.|Analyser les résultats et les écarts éventuels.|Définir les actions et la mise à jour du programme.',
      'Le laboratoire peut exploiter les participations comme un outil de suivi et d’amélioration de ses activités.',
    ],
  },
  'lean-management': {
    'management-strategique': [
      'Le management stratégique relie les orientations de la direction aux décisions des activités. La mission travaille la cohérence entre objectifs, ressources et priorités opérationnelles.',
      'Examiner le contexte et les priorités de la direction.|Décliner les objectifs avec les responsables d’activité.|Construire une feuille de route et des indicateurs utiles.|Organiser les revues et l’ajustement des priorités.',
      'Les équipes disposent d’un cadre partagé pour traduire les orientations en actions suivies.',
    ],
    'excellence-organisationnelle': [
      'L’excellence organisationnelle repose sur des responsabilités compréhensibles et une coordination adaptée au travail. La mission examine les interfaces qui facilitent ou freinent la réalisation des activités.',
      'Décrire les modes de coordination et les irritants.|Clarifier les rôles et les interfaces entre équipes.|Construire des règles de fonctionnement et des actions de progrès.|Examiner les effets avec les responsables concernés.',
      'L’organisation peut traiter les ruptures de coordination et stabiliser des pratiques communes.',
    ],
    'optimisation-processus': [
      'L’analyse des processus suit les flux de travail pour comprendre les attentes, les reprises et les gaspillages. Les améliorations sont choisies avec les équipes qui réalisent les opérations.',
      'Décrire un flux et les résultats attendus.|Observer les étapes, attentes et reprises de travail.|Tester des simplifications et des standards utiles.|Suivre les effets avant d’étendre les changements.',
      'Les actions ciblent les difficultés du flux plutôt qu’une réduction de moyens sans analyse des causes.',
    ],
    'performance-operationnelle': [
      'Le pilotage opérationnel relie les indicateurs aux problèmes rencontrés dans les activités. Il s’appuie sur les données disponibles et sur les revues de proximité.',
      'Définir les résultats et les données à suivre.|Examiner les écarts avec l’encadrement de terrain.|Organiser la résolution des problèmes et les actions.|Revoir les effets et la fiabilité des indicateurs.',
      'Les responsables peuvent relier les résultats aux décisions et aux conditions concrètes de réalisation.',
    ],
  },
  'environnement-qhse': {
    'gestion-dechets-rejets': [
      'La maîtrise des déchets et des rejets nécessite de connaître les flux, leurs origines et leurs modes de suivi. L’analyse s’adapte aux activités et aux interlocuteurs responsables du site.',
      'Recenser les flux et leurs conditions de gestion.|Examiner les responsabilités et documents de suivi.|Définir les actions de maîtrise et de surveillance.|Revoir les résultats et les écarts observés.',
      'Le site dispose d’une lecture structurée des flux et des actions à coordonner.',
    ],
    'impacts-environnementaux': [
      'La surveillance environnementale doit être reliée aux impacts que le site cherche à maîtriser. Les besoins d’analyse ou de prélèvement sont cadrés avec les intervenants compétents.',
      'Décrire les activités et les milieux concernés.|Définir les objectifs et paramètres de surveillance.|Examiner les conditions de prélèvement et d’analyse.|Exploiter les résultats pour orienter les actions.',
      'Les résultats de surveillance peuvent alimenter des décisions de maîtrise environnementale et leur suivi.',
    ],
    'risques-operationnels': [
      'Les risques opérationnels se situent dans les procédés, les interfaces et les situations de défaillance. Leur examen rapproche la prévention, les barrières techniques et la préparation aux urgences.',
      'Décrire les opérations et scénarios de perturbation.|Examiner les moyens de prévention et de protection.|Construire les actions et responsabilités de maîtrise.|Exploiter les incidents et les exercices pour améliorer le dispositif.',
      'Les actions sont reliées aux scénarios identifiés et aux moyens réellement disponibles dans l’exploitation.',
    ],
    'continuite-activite': [
      'La continuité d’activité vise à préparer les opérations prioritaires face aux perturbations. Elle nécessite de comprendre les dépendances et les conditions de reprise avant de rédiger un plan.',
      'Identifier les activités prioritaires et ressources critiques.|Examiner les impacts d’interruption et options de reprise.|Préparer les plans, rôles et moyens de coordination.|Tester les dispositions et actualiser les enseignements.',
      'Les responsables peuvent préparer et revoir des dispositions de continuité cohérentes avec leurs contraintes.',
    ],
  },
};
