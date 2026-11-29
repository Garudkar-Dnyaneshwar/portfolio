import { portfolioPath } from '@/lib/portfolio-path';
import type { ReactNode } from 'react';
import { engineeringNotes, type NotebookEntry } from '@/content/engineering-notes';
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
  const index = engineeringNotes.findIndex(entry => entry.slug === note.slug);
  const previous = engineeringNotes[index - 1];
  const next = index >= 0 ? engineeringNotes[index + 1] : undefined;

  return (
    <main id="main" tabIndex={-1} className={`${styles.page} ${styles.readingPage}`}>
      <a className={styles.returnLink} href={portfolioPath(`/notes#note-${note.slug}`)}><span aria-hidden="true">←</span> Notebook contents</a>
      <article className={styles.article} aria-labelledby="note-title">
        <header className={styles.articleHeader}>
          <h1 id="note-title">{note.titleLead} <span>{note.titleFinish}</span></h1>
          <p>{note.summary}</p>
          <p className={styles.byline}>{profile.name}</p>
        </header>
        {illustration}
        <div className={styles.body}>{children}</div>
        {(previous || next) && (
          <nav className={styles.readingLinks} aria-label="More Notebook articles">
            {previous && (
              <a href={previous.href} rel="prev">
                <span><span aria-hidden="true">← </span>Previous note</span>
                <strong>{previous.title}</strong>
              </a>
            )}
            {next && (
              <a href={next.href} rel="next">
                <span>Next note <span aria-hidden="true">→</span></span>
                <strong>{next.title}</strong>
              </a>
            )}
          </nav>
        )}
      </article>
    </main>
  );
}
