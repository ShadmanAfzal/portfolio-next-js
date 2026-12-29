import type { Metadata, Viewport } from 'next';

export const viewport: Viewport = {
  themeColor: '#000000',
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.DOMAIN || 'https://shadmanafzal.in'),
  icons: {
    icon: '/favicon.ico',
    apple: { url: '/favicon.ico' },
  },
  title: 'Shadman Afzal | Software Engineer',
  description:
    'Software engineer with 4+ years in Node.js, React and AWS, building scalable backend systems and web apps. Explore my projects.',
  authors: { name: 'Shadman Afzal' },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Shadman Afzal',
    title: 'Shadman Afzal | Software Engineer',
    description:
      'Software engineer with 4+ years in Node.js, React and AWS, building scalable backend systems and web apps. Explore my projects.',
    images: {
      url: '/images/homepage.png',
      width: 1200,
      height: 630,
      alt: 'Shadman Afzal, Software Engineer: portfolio homepage',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shadman Afzal | Software Engineer',
    description:
      'Software engineer with 4+ years in Node.js, React and AWS, building scalable backend systems and web apps. Explore my projects.',
    images: {
      url: '/images/homepage.png',
      alt: 'Shadman Afzal, Software Engineer: portfolio homepage',
    },
    site: '@shadman_nawab',
    creator: '@shadman_nawab',
  },
};

export const jsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Shadman Afzal',
  url: 'https://shadmanafzal.in',
  jobTitle: 'Software Engineer',
  description:
    'Software engineer with 4+ years in Node.js, React and AWS, building scalable backend systems and web apps. Explore my projects.',
  knowsAbout: ['Node.js', 'React', 'AWS'],
  sameAs: ['https://x.com/shadman_nawab'],
};
