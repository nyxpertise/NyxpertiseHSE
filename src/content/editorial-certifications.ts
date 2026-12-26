// P1 §2 ; P2 p.3 ; ancien site pour 9001, 14001, 45001 et 13485.
export const certificationCopy: Record<
  string,
  { audience: string; preparation: string }
> = {
  'iso-9001': {
    audience:
      'La démarche concerne les entreprises de production, de commerce ou de services qui souhaitent faire évaluer leur management de la qualité. Le périmètre doit correspondre aux produits, services et processus réellement maîtrisés.',
    preparation:
      'Les responsables préparent notamment la cartographie des processus, les résultats des indicateurs, les réclamations et le suivi des actions correctives. Les audits internes et la revue de direction permettent d’examiner le fonctionnement du système avant l’évaluation externe.',
  },
  'iso-14001': {
    audience:
      'Les sites industriels comme les activités de services peuvent faire évaluer leur management environnemental. L’analyse porte sur les activités comprises dans le périmètre et leurs interactions avec l’environnement.',
    preparation:
      'La préparation mobilise l’analyse des aspects et impacts, les exigences applicables identifiées, les objectifs environnementaux et les preuves de surveillance. Le système peut être articulé avec les démarches qualité et santé-sécurité.',
  },
  'iso-45001': {
    audience:
      'La démarche s’adresse aux organisations qui structurent la prévention des risques professionnels. Le périmètre tient compte des activités, des travailleurs et des situations de travail couvertes par le système.',
    preparation:
      'Les éléments à préparer comprennent l’identification des dangers, l’évaluation des risques, la participation des travailleurs et le suivi des mesures de prévention. Les retours d’incidents et les exercices d’urgence alimentent l’examen des pratiques.',
  },
  'iso-27001': {
    audience:
      'Les entreprises dont les activités reposent sur des informations sensibles peuvent faire évaluer leur système de management de la sécurité de l’information. Le périmètre précise les activités, données, systèmes et interfaces concernés.',
    preparation:
      'La préparation relie l’appréciation des risques au choix des mesures de sécurité, aux responsabilités et aux preuves de fonctionnement. Elle examine également les incidents, les prestataires et le suivi des actions.',
  },
  'iso-22000': {
    audience:
      'Cette démarche concerne les organisations de la chaîne alimentaire selon leur activité. Le périmètre décrit les produits, les procédés et les interfaces qui influencent la sécurité des denrées.',
    preparation:
      'Le dossier de préparation s’appuie sur les dangers alimentaires, les programmes prérequis, les mesures de maîtrise et leur surveillance. La traçabilité, la communication et le traitement des situations non conformes sont examinés avec les équipes.',
  },
  'iso-50001': {
    audience:
      'La démarche concerne les organisations qui souhaitent faire évaluer leur management de l’énergie. Le périmètre doit être cohérent avec les installations, les usages énergétiques et les moyens de pilotage disponibles.',
    preparation:
      'La revue énergétique, les données de consommation, les indicateurs et les plans d’action constituent des éléments de préparation. Les équipes doivent pouvoir expliquer comment elles surveillent les usages et apprécient l’évolution de la performance.',
  },
  'iso-37001': {
    audience:
      'La démarche s’adresse aux organisations qui structurent un système de management anticorruption. Son périmètre doit tenir compte des activités, des décisions et des relations avec les tiers exposées au risque.',
    preparation:
      'La préparation examine les risques identifiés, les responsabilités, les contrôles et les mécanismes de signalement. Les éléments factuels doivent montrer la mise en œuvre du dispositif, au-delà de l’existence d’une politique.',
  },
  'iso-13485': {
    audience:
      'Cette démarche concerne les activités liées aux dispositifs médicaux : conception, fabrication, stockage, distribution ou prestations associées, selon le périmètre retenu. La norme ne s’applique pas indistinctement à toutes les activités pharmaceutiques ou hospitalières.',
    preparation:
      'La préparation porte notamment sur la maîtrise documentaire, la traçabilité et les processus qui influencent la qualité des dispositifs. Les activités externalisées, les équipements et les exigences applicables sont examinés selon les responsabilités de l’entreprise.',
  },
  'iso-22301': {
    audience:
      'La démarche s’adresse aux organisations qui préparent la continuité de leurs activités prioritaires. Le périmètre décrit les opérations à maintenir ou à rétablir ainsi que les ressources et dépendances associées.',
    preparation:
      'L’analyse des impacts d’interruption, les stratégies de continuité, les plans et les résultats d’exercices alimentent la préparation. La revue de la demande précise les conditions de l’évaluation et l’offre effectivement disponible.',
  },
};
