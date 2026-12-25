export const SITE = {
  title: 'poza-kodem.pl',
  tagline: 'Quality · Reliability · Incident Management',
  description:
    'Notatki o jakości, obserwowalności, niezawodności systemów i zarządzaniu incydentami',
  descriptionEn:
    'Notes on quality, observability, system reliability, and incident management',
  url: 'https://poza-kodem.pl',
  author: 'Grzegorz Witek',
  locale: 'pl-PL',
  links: {
    linkedin: 'https://www.linkedin.com/in/grzegorz-witek/',
    kraqa: 'https://www.meetup.com/kraqa-pl/',
    contact: {
      user: 'grz.witek',
      domain: 'gmail.com',
    },
  },
  homeLimits: {
    latestPosts: 3,
    latestRecommendations: 3,
  },
  features: {
    rss: true,
    newsletterEnabled: false,
  },
} as const;
