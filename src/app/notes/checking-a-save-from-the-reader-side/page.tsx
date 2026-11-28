import type { Metadata } from 'next';
import { savedChangeNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function SavedChangeNote() {
  return (
    <NotebookArticle note={note}>
      <section aria-labelledby="same-fact-two-pages">
        <h2 id="same-fact-two-pages">One fact can appear on several pages</h2>
        <p>Imagine an organizer moving a class from 10:00 to 11:00. The editor saves, and the new time appears when you reopen it. The public schedule and the class detail page can still have separate cached copies. <mark className={styles.inkMark}>I treat persistence and what the reader sees as two checks.</mark></p>
      </section>

      <section aria-labelledby="refresh-the-readers">
        <h2 id="refresh-the-readers">Refresh what depends on the change</h2>
        <p>After the write commits, invalidate the affected cache entries so the next read can fetch the updated record. Keep the list with the shared save path so changes made from different screens get the same treatment. If invalidation fails, record the failure and retry it without repeating the edit.</p>
      </section>

      <section aria-labelledby="read-from-outside">
        <h2 id="read-from-outside">Read it the way a visitor would</h2>
        <ol className={styles.steps}>
          <li>Open both public pages before editing so you know what they currently show.</li>
          <li>Save through the normal editor, then reopen it to verify the stored value.</li>
          <li>Open the public schedule and detail page as a visitor and check for the same new time.</li>
        </ol>
        <p>A check can pass in one process while another still serves the old value. When there are multiple instances, I warm a second instance before the edit and check it after the save too. I treat hosted verification as its own check.</p>
      </section>
    </NotebookArticle>
  );
}
