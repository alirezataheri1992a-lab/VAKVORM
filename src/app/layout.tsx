import type { Metadata, Viewport } from 'next';
import { site, SITE_INDEXABLE } from '@/lib/site';
import '@/styles/site.css';
import '@/styles/pages.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.baseUrl),
  title: { default: 'Nederdam Bouw & Interieur', template: '%s | Nederdam Bouw & Interieur' },
  applicationName: 'Nederdam Bouw & Interieur',
  openGraph: { type: 'website', locale: 'nl_NL', siteName: 'Nederdam Bouw & Interieur', url: site.baseUrl },
  // The site still shows demo content (see docs/content-status.md), so search engines stay out until it is replaced.
  robots: SITE_INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F4F0E8',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
