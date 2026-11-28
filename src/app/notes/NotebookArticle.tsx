import { portfolioPath } from '@/lib/portfolio-path';
import type { ReactNode } from 'react';
import type { NotebookEntry } from '@/content/engineering-notes';
import { profile } from '@/content/profile';
import styles from './notes.module.css';

export function NotebookArticle({
  note,
  illustration,
  children,
}: {
  note: NotebookEntry;
  illustration?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main id="main" tabIndex={-1} className={`${styles.page} ${styles.readingPage}`}>
      <a className={styles.returnLink} href={portfolioPath('/notes')}><span aria-hidden="true">←</span> Notebook contents</a>
      <article className={styles.article} aria-labelledby="note-title">
        <header className={styles.articleHeader}>
          <h1 id="note-title">{note.titleLead} <span>{note.titleFinish}</span></h1>
          <p>{note.summary}</p>
          <p className={styles.byline}>{profile.name}</p>
        </header>
        {illustration}
        <div className={styles.body}>{children}</div>
      </article>
    </main>
  );
}
