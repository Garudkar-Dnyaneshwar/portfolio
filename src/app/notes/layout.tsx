import { LineArrow } from '@/components/LineArrow';
import { portfolioPath } from '@/lib/portfolio-path';
import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { Header } from '@/components/Header';
import { profile } from '@/content/profile';
import styles from './notes.module.css';

const patrickHand = localFont({
  src: '../../../public/fonts/patrick-hand-latin.woff2',
  display: 'swap',
  weight: '400',
  variable: '--font-patrick-hand',
  adjustFontFallback: false,
});

export default function NotesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header caseStudy />
      <div className={`${styles.desk} ${patrickHand.variable}`}>
        {children}
        <footer className={`site-footer page-width ${styles.footer}`}>
          <span>{profile.name}</span>
          <a href={portfolioPath('/#approach')}>Back to Approach <span aria-hidden="true"><LineArrow /></span></a>
        </footer>
      </div>
    </>
  );
}
