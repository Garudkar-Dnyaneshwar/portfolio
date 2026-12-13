import { CancelSketch } from './CancelSketch';
import type { Metadata } from 'next';
import { cancellationNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function CancellationNote() {
  return (
    <NotebookArticle note={note} illustration={<CancelSketch />}>
      <section aria-labelledby="ask-the-worker">
        <h2 id="ask-the-worker">I follow the click to the worker</h2>
        <p>When I review a background job, I want to know what happens after the person clicks Cancel. Take a slow report export. The screen can acknowledge the request while the worker is still writing a batch of rows. Showing “Cancelling” gives the person an honest update while the export reaches a point where it can stop.</p>
      </section>

      <section aria-labelledby="the-last-check">
        <h2 id="the-last-check">Check again before making the file available</h2>
        <p>I’d keep the export private while it’s being written. The worker checks for cancellation between batches and checks again in the same update that records completion and makes the download available. If cancellation wins, the worker stops and handles the temporary file before the screen shows “Cancelled”. If completion wins, the screen shows “Completed” and offers the finished file.</p>
      </section>

      <section aria-labelledby="try-the-race">
        <h2 id="try-the-race">Try it halfway through and just before the end</h2>
        <ol className={styles.steps}>
          <li>Use sample data and pause the export between two batches. Click Cancel and reload. Check that the screen still shows the pending request.</li>
          <li>Let the worker continue. <mark className={styles.inkMark}>Check that the next batch never starts</mark> and that the partial file never appears as a download.</li>
          <li>Repeat at the end. In one run, cancel just before the finished file becomes available. In another, cancel just after. Check that the final status and download agree in both runs.</li>
        </ol>
      </section>
    </NotebookArticle>
  );
}
