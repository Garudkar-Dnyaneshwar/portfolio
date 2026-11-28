import type { Metadata } from 'next';
import { gradualMigrationNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function GradualMigrationNote() {
  return (
    <NotebookArticle note={note}>
      <section aria-labelledby="keep-the-router">
        <h2 id="keep-the-router">What still needs to work tomorrow?</h2>
        <p>I’ve worked on AngularJS 1.6 and several Angular versions, including 5, 6, and 8. I’ve migrated legacy code to React. I’ve also kept the existing application and its routing in place while building new features in React inside a wrapper.</p>
        <p>Say you’re adding a reports screen. <mark className={styles.inkMark}>Start by deciding who owns the URL.</mark> I’d let the existing router open the screen and let React own what happens inside it. I’d keep the wrapper small enough to understand what it passes in, what React sends back, and what gets cleaned up when someone leaves.</p>
      </section>

      <section aria-labelledby="test-the-boundary">
        <h2 id="test-the-boundary">Test the handoff before adding another screen</h2>
        <ol className={styles.steps}>
          <li>Open the new screen from existing navigation, then open its URL directly and refresh it.</li>
          <li>Move between an old screen and the new one using Back and Forward. Check that the URL and the screen always agree.</li>
          <li>Leave the new screen and open it again. Check that listeners and requests from the first visit don’t run twice or change the next screen.</li>
        </ol>
        <p>If every new screen needs more shared state or navigation logic in the wrapper, I revisit the boundary. That’s when I’d consider moving a whole feature area together.</p>
      </section>
    </NotebookArticle>
  );
}
