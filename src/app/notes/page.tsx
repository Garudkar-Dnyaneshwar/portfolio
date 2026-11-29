import { portfolioPath } from '@/lib/portfolio-path';
import type { Metadata } from 'next';
import { footerImageNote, notebookTopics } from '@/content/engineering-notes';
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
            <a href={footerImageNote.href} aria-label={`The footer road: ${footerImageNote.title}`}>
              <img src={photo.src} alt="A winding road through the Sahyadri hills." width={photo.width} height={photo.height} decoding="async" />
              <span>The footer road <span aria-hidden="true">↗</span></span>
            </a>
          </figure>
        </header>
        <div className={styles.contents}>
          <h2 id="notebook-contents">Contents</h2>
          <nav className={styles.topicLinks} aria-label="Notebook topics">
            {notebookTopics.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          </nav>
          {notebookTopics.map(({ id, title, notes }) => (
            <section className={styles.topic} key={id} aria-labelledby={id}>
              <h3 id={id}>{title}</h3>
              <ul className={styles.index} role="list">
                {notes.map(note => (
                  <li key={note.slug}>
                    <a className={styles.noteLink} id={`note-${note.slug}`} href={note.href}>
                      <h4>{note.title}</h4>
                      <span className={styles.noteArrow} aria-hidden="true">→</span>
                      <p>{note.summary}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
