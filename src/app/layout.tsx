import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import './themes.css';
import './riso.css';
import { MobileReadingScroll } from '@/components/MobileReadingScroll';
import { profile } from '@/content/profile';
import { appearanceInit, defaultPalette } from '@/lib/appearance';
import { portfolioPath } from '@/lib/portfolio-path';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

const pagesUrl = process.env.PORTFOLIO_PAGES_URL;
const sharingImage = {
  url: 'opengraph-image.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: `${profile.name}, ${profile.role}. ${profile.focus.join(' ')} ${profile.location}.`,
};

export const metadata: Metadata = {
  metadataBase: pagesUrl ? new URL(pagesUrl) : undefined,
  title: {
    default: 'Dnyaneshwar Garudkar | Engineering Manager',
    template: '%s | Dnyaneshwar Garudkar',
  },
  description: `${profile.name}. ${profile.summary}`,
  icons: [{ url: portfolioPath('/icon.png'), type: 'image/png', sizes: '64x64' }],
  openGraph: {
    title: 'Dnyaneshwar Garudkar | Engineering Manager',
    description: profile.summary,
    type: 'website',
    locale: 'en_IN',
    images: [sharingImage],
  },
  twitter: { card: 'summary_large_image', images: [sharingImage] },
  // Indexing is controlled separately from hosting.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth" data-theme="dark" data-palette={defaultPalette} suppressHydrationWarning>
      <body>
        {/* Next owns initialization before hydration, including client recovery. */}
        <Script id="portfolio-theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: appearanceInit }} />
        <MobileReadingScroll />
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
