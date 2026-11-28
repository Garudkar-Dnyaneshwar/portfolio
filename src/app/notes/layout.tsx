import type { ReactNode } from 'react';
import { Header } from '@/components/Header';
import { profile } from '@/content/profile';
import styles from './notes.module.css';

export default function NotesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header caseStudy />
      <div className={styles.desk}>
        {children}
        <footer className={`site-footer page-width ${styles.footer}`}>
          <span>{profile.name}</span>
          <a href="/#approach">Back to Approach <span aria-hidden="true">&nbsp;↗</span></a>
        </footer>
      </div>
    </>
  );
}
