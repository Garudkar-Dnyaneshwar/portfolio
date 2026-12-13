import { portfolioPath } from '@/lib/portfolio-path';
import type { Metadata } from 'next';
import { aiDeliveryNote, aiDevelopmentNote, autosaveNote, cancellationNote, footerImageNote, notebookTopics } from '@/content/engineering-notes';
import styles from './notes.module.css';

const description = 'Things I’ve learned while building software, working with teams, and finding my way into engineering.';

export const metadata: Metadata = { title: 'My Notebook', description };

const sketches = [
  {
    note: aiDevelopmentNote, id: 'retry', title: 'What should Retry do?',
    ink: 'M35 16C30 0 6 5 6 22c0 15 19 20 28 8 6-8 0-19-7-15-5 3-1 11 10 4l-5-1m5 1-2 6',
  },
  {
    note: cancellationNote, id: 'cancel', title: 'Can I still stop the file?',
    ink: 'M4 35h35M30 35V15h6v19M31 30 3 14l3-5 26 15M10 13l-2 3m9 1-2 3m9 1-2 3M5 23v6m-3-3h6',
  },
  {
    note: autosaveNote, id: 'autosave', title: 'Which title survives?',
    ink: 'M3 11 33 6l5 27-30 5ZM7 14l23-4 3 16-23 4Zm2 11 7-8 8 7 4-5 5 5M24 15a2 2 0 1 1 0 .1m-7 18 11-2',
  },
  {
    note: aiDeliveryNote, id: 'delivery', title: 'Where did the time go?',
    ink: 'M21 10c-21 0-20 29 0 29 19 0 20-29 0-29Zm0 0V6m-5 0V3h10v3Zm14 7 4-4 3 3-4 4M21 15v10l7 3m-18-4h2m19 0h1m-11 9v2',
  },
];

export default function NotesPage() {
  const photo = footerImageNote.preview;

  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <a className={styles.returnLink} href={portfolioPath('/#approach')}><span aria-hidden="true">←</span> Back to portfolio</a>
      <div className={styles.book}>
        <header className={styles.intro}>
          <h1>My <span>Notebook</span></h1>
          <p>{description}</p>
          <nav className={styles.sketches} aria-labelledby="sketches">
            <h2 id="sketches">Try a sketch</h2>
            {sketches.map(({ note, id, title, ink }) => (
              <a key={id} className={styles.sketchLink} href={`${note.href}#${id}`}>
                <svg width="36" height="36" viewBox="0 0 42 43" aria-hidden="true" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={ink} />
                </svg>
                <span>{title}</span>
              </a>
            ))}
          </nav>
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
