import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import './themes.css';
import { profile } from '@/content/profile';
import { appearanceInit } from '@/lib/appearance';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export const metadata: Metadata = {
  title: {
    default: 'Dnyaneshwar Garudkar | Engineering Manager',
    template: '%s | Dnyaneshwar Garudkar',
  },
  description: `${profile.name}. ${profile.summary}`,
  openGraph: {
    title: 'Dnyaneshwar Garudkar | Engineering Manager',
    description: profile.summary,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
  // Local review candidate. Revisit only with an approved public domain and release.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth" data-theme="dark" data-palette="sage" suppressHydrationWarning>
      <body>
        {/* Next owns initialization before hydration, including client recovery. */}
        <Script id="portfolio-theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: appearanceInit }} />
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
