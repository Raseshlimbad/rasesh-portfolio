import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Pointer } from '@/components/Pointer';
import { indexable, origin, site } from '@/config/site';
import { themeColors, themeScript } from '@/lib/theme';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import './globals.css';

const anek = localFont({
  src: '../assets/fonts/anek-latin.woff2',
  weight: '400 800',
  declarations: [{ prop: 'font-stretch', value: '80% 125%' }],
  variable: '--font-anek',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: origin,
  title: site.title,
  description: site.description,
  alternates: { canonical: '/' },
  robots: indexable ? undefined : { index: false },
  openGraph: {
    type: 'profile',
    title: site.title,
    description: site.description,
    url: '/',
    siteName: site.name,
    images: [
      {
        url: '/social/home.png',
        width: 1200,
        height: 630,
        alt: 'The words “I get good websites found”, beside a search page with your website in first place',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: themeColors };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The script below sets the theme on this element before React arrives.
    <html lang="en" className={anek.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} data-unapproved={site.figuresApproved ? undefined : ''}>
          {children}
        </main>
        <Footer />
        <Pointer />
      </body>
    </html>
  );
}
