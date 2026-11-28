import { portfolioPath } from '@/lib/portfolio-path';
import type { Metadata } from 'next';
import { engineeringNotes, footerImageNote } from '@/content/engineering-notes';
import styles from './notes.module.css';

const description = 'Things I’ve learned while building software, working with teams, and finding my way into engineering.';

export const metadata: Metadata = { title: 'My Notebook', description };

export default function NotesPage() {
  const photo = footerImageNote.preview;

  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <a className={styles.returnLink} href={portfolioPath('/#approach')}><span aria-hidden="true">←</span> Back to portfolio</a>
      <div className={styles.book}>
        <header className={styles.intro}>
          <h1>My <span>Notebook</span></h1>
          <p>{description}</p>
          <figure className={styles.snapshot}>
            <img src={photo.src} alt="A winding road through the Sahyadri hills." width={photo.width} height={photo.height} decoding="async" />
            <figcaption>The footer road</figcaption>
          </figure>
        </header>
        <nav className={styles.contents} aria-labelledby="notebook-contents">
          <h2 id="notebook-contents">Contents</h2>
          <ul className={styles.index} role="list">
            {engineeringNotes.map(note => (
              <li key={note.href}>
                <a className={styles.noteLink} href={note.href}>
                  <h3>{note.title}</h3>
                  <span className={styles.noteArrow} aria-hidden="true">→</span>
                  <p>{note.summary}</p>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
