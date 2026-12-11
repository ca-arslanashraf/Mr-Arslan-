import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, DM_Serif_Display, Manrope } from 'next/font/google';
import Motion from '@/components/Motion';
import { site } from '@/data/site';
import '@/styles/globals.scss';

const display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '700'], variable: '--f-display', display: 'swap' });
const serif = DM_Serif_Display({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--f-serif', display: 'swap' });
const body = Manrope({ subsets: ['latin'], weight: ['400', '600'], variable: '--f-body', display: 'swap' });

const title = `${site.name} | CA Student (ICAP) | ${site.concept}`;
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title, description: site.description,
  alternates: { canonical: '/' },
  openGraph: { type: 'profile', url: '/', title, description: site.description, siteName: site.name, images: [{ url: '/og.jpg', width: 1200, height: 630, alt: site.name }] },
  twitter: { card: 'summary_large_image', title, description: site.description, images: ['/og.jpg'] },
};
export const viewport: Viewport = { themeColor: '#101013' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': `${site.url}/#person`, name: site.name, jobTitle: 'Chartered Accountancy student', description: site.description,
      url: site.url, image: `${site.url}/og.jpg`, sameAs: [site.linkedin], address: { '@type': 'PostalAddress', addressCountry: 'PK' },
      knowsAbout: ['Accounting', 'Finance', 'Auditing and Assurance', 'Taxation', 'Financial Reporting', 'Management Accounting', 'Microsoft Excel'] },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: `${site.name}: ${site.concept}`, inLanguage: 'en' },
    { '@type': 'ProfilePage', '@id': `${site.url}/#profile`, url: site.url, name: title, isPartOf: { '@id': `${site.url}/#website` }, mainEntity: { '@id': `${site.url}/#person` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${body.variable}`}>
      <body>
        {children}
        <Motion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
