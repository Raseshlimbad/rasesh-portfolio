import { Header } from '@/components/Header';
import { indexable, origin, site } from '@/config/site';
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

/** Lettering modelled on painted shop signs, by Lipi Raval. */
const mogra = localFont({
  src: '../assets/fonts/mogra-latin.woff2',
  weight: '400',
  variable: '--font-mogra',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

const saying = localFont({
  src: '../assets/fonts/mogra-saying.woff2',
  weight: '400',
  variable: '--font-saying',
  display: 'swap',
  preload: false,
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
        alt: 'A street cart overflowing with berries, beside the words: I get good websites heard',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#ff5595' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${anek.variable} ${mogra.variable} ${saying.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} data-unapproved={site.figuresApproved ? undefined : ''}>
          {children}
        </main>
      </body>
    </html>
  );
}
