import './globals.css';

import { Metadata } from 'next';
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage-grotesque',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  icons: {
    icon: '/favicon.ico',
    apple: {
      url: '/favicon.ico',
    },
  },
  title: 'Shadman Afzal | Software Engineer',
  description:
    'Experienced Software Engineer specializing in crafting efficient and scalable web solutions using Node.js, React, AWS, and modern web technologies. Explore my portfolio to discover projects showcasing my expertise in backend systems, frontend designs, and cloud-based solutions.',
  authors: {
    name: 'Shadman Afzal',
  },
  openGraph: {
    title: 'Shadman Afzal | Software Engineer',
    description:
      'Experienced Software Engineer specializing in crafting efficient and scalable web solutions using Node.js, React, AWS, and modern web technologies. Explore my portfolio to discover projects showcasing my expertise in backend systems, frontend designs, and cloud-based solutions.',
    authors: 'Shadman Afzal',
    images: {
      url: `${process.env.DOMAIN}/images/homepage.png`,
    },
    url: process.env.DOMAIN,
    siteName: 'Shadman Afzal | Software Engineer',
  },
  twitter: {
    card: 'summary_large_image',
    images: {
      url: `${process.env.DOMAIN}/images/homepage.png`,
    },
    title: 'Shadman Afzal | Software Engineer',
    description:
      'Experienced Software Engineer specializing in crafting efficient and scalable web solutions using Node.js, React, AWS, and modern web technologies. Explore my portfolio to discover projects showcasing my expertise in backend systems, frontend designs, and cloud-based solutions.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`${bricolageGrotesque.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className='bg-background'>
        <div className='site-background min-h-screen font-primary'>
          <Header />
          <main className='site-content site-container'>{children}</main>
          <Footer />
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
