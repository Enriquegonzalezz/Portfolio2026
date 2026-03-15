import { Metadata } from 'next';

const siteUrl = 'https://midominioqueniidea.com'; // Cambia esto por tu dominio real
const siteName = 'Enrique Gonzalez - Frontend Developer';
const siteDescription = 'Portfolio de Enrique Gonzalez (Kike), desarrollador full-stack con amor al frontend. Especializado en crear experiencias web modernas y atractivas.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    'frontend developer',
    'full-stack developer',
    'web developer',
    'next.js',
    'portfolio',
    'enrique gonzalez',
    'desarrollo web',
  ],
  authors: [{ name: 'Enrique Gonzalez', url: siteUrl }],
  creator: 'Enrique Gonzalez',
  publisher: 'Enrique Gonzalez',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: siteUrl,
    siteName: siteName,
    title: siteName,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/og-image.png`, // Asegúrate de tener esta imagen en public/
        width: 1200,
        height: 630,
        alt: 'Enrique Gonzalez - Frontend Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: siteDescription,
    creator: '@tuusuario', // Cambia esto por tu usuario de Twitter
    images: [`${siteUrl}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  verification: {
    google: 'tu-codigo-de-verificacion-google', // Agrega tu código de Google Search Console
    // yandex: 'tu-codigo-yandex',
    // bing: 'tu-codigo-bing',
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      'es-ES': siteUrl,
      'en-US': `${siteUrl}/en`,
    },
  },
};
