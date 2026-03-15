export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Enrique Gonzalez',
  alternateName: 'Kike',
  url: 'https://midominioqueniidea.com',
  image: 'https://midominioqueniidea.com/yowebduro.png',
  jobTitle: 'Frontend Developer',
  worksFor: {
    '@type': 'Organization',
    name: 'Freelance',
  },
  sameAs: [
    'https://github.com/engonzalezz',
    'https://linkedin.com/in/engonzalezz',
    'https://twitter.com/engonzalezz',
  ],
  description: 'Desarrollador full-stack con mucho amor al frontend',
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Enrique Gonzalez Portfolio',
  url: 'https://midominioqueniidea.com',
  description: 'Portfolio de Enrique Gonzalez, desarrollador full-stack especializado en frontend',
  author: {
    '@type': 'Person',
    name: 'Enrique Gonzalez',
  },
  inLanguage: 'es-ES',
};

export const portfolioJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  dateCreated: new Date().toISOString(),
  dateModified: new Date().toISOString(),
  mainEntity: {
    '@type': 'Person',
    name: 'Enrique Gonzalez',
    alternateName: 'Kike',
    description: 'Frontend Developer especializado en React, Next.js y TypeScript',
    image: 'https://midominioqueniidea.com/yowebduro.png',
    sameAs: [
      'https://github.com/tuusuario',
      'https://linkedin.com/in/tuusuario',
    ],
  },
};
