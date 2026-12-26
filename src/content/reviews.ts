export const googleReviewsUrl =
  'https://www.google.com/maps/search/?api=1&query=NYXPERTISE%20HSE%20Casablanca&query_place_id=ChIJid7sVmDLpw0RJ2kveK9sge8';

export type ClientReview = {
  author: string;
  initials: string;
  date: string;
  text: string;
  source: string;
  href: string;
  language?: 'en';
  note?: string;
  truncated?: boolean;
  rating?: number;
};

// Text, displayed dates and five-star ratings confirmed by the client.
export const clientReviews: ClientReview[] = [
  {
    author: 'Hanan',
    rating: 5,
    initials: 'H',
    date: '8 juin 2026 à 22 h 18',
    text: "Nous avons bénéficié d'un accompagnement de grande qualité de la part de NYXPERTISE HSE dans le domaine du management QHSE et des systèmes de certification ISO. L'équipe fait preuve d'un professionnalisme exemplaire, d'une forte réactivité et d'une excellente maîtrise des exigences réglementaires et normatives. Les formations, audits et missions d'accompagnement sont réalisés avec rigueur et pragmatisme. Nous recommandons vivement NYXPERTISE HSE à toute organisation souhaitant améliorer ses performances en qualité, santé-sécurité au travail, environnement et conformité.",
    source: 'Maroc Annuaire',
    href: 'https://www.marocannuaire.org/Annuaire/Details_infos.php?id=337012',
  },
  {
    author: 'Mohammed W.',
    rating: 5,
    initials: 'MW',
    date: 'Il y a 6 mois',
    text: "Grâce à NYXPERTISE HSE, notre démarche de certification s'est déroulée dans les meilleures conditions. Expertise et sérieux au rendez-vous.",
    source: 'Télécontact',
    href: 'https://www.telecontact.ma/annonceur/nyxpertise-hse/9059583/casablanca.php',
  },
  {
    author: 'Amine Bayatou',
    rating: 5,
    initials: 'AB',
    date: 'Il y a 5 mois',
    text: 'Very good',
    source: 'Google Reviews',
    href: googleReviewsUrl,
    language: 'en',
  },
  {
    author: 'vloog 24',
    rating: 5,
    initials: 'V',
    date: 'Il y a 5 mois',
    text: 'Bon service',
    source: 'Google Reviews',
    href: googleReviewsUrl,
  },
  {
    author: 'Khadija Ettoumi',
    rating: 5,
    initials: 'KE',
    date: 'Il y a 6 mois',
    text: "Nous avons eu le plaisir de collaborer avec Nyxpertise HSE dans le cadre de la certification de notre société. Nous avons particulièrement apprécié le professionnalisme, le sérieux et l'expertise de leurs auditeurs. Leur accompagnement a été de grande qualité tout au long du processus, avec une approche rigoureuse, claire et constructive.\n\nL'équipe de Nyxpertise HSE a su répondre à nos attentes avec compétence et disponibilité, ce qui a grandement contribué à la réussite de notre démarche de certification. Nous recommandons vivement leurs services à toute organisation recherchant un partenaire fiable et expérimenté dans le domaine de l'audit et de la certification.",
    source: 'Google Reviews',
    href: googleReviewsUrl,
  },
  {
    author: 'Azizz45 Aziz45',
    rating: 5,
    initials: 'AA',
    date: 'Il y a 3 mois',
    text: 'Merci pour le service.  Je recommande lq certification iso par cette LLC .NYXPERTISEHSE',
    source: 'Google Reviews',
    href: googleReviewsUrl,
  },
  {
    author: 'Said Elaboudy',
    rating: 5,
    initials: 'SE',
    date: 'Il y a 5 mois',
    text: 'Merci pour votre service',
    source: 'Google Reviews',
    href: googleReviewsUrl,
  },
];
