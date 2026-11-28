import type { Metadata } from 'next';
import { backupRestoreNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function BackupRestoreNote() {
  return (
    <NotebookArticle note={note}>
      <section aria-labelledby="pick-a-sample">
        <h2 id="pick-a-sample">Pick a small piece of work you’d need back</h2>
        <p>When I plan a recovery check, I start with something someone actually needs to resume work. Imagine a project folder with a task list and a few attachments. I’d pick one dated copy of that folder and restore it into a separate test location. The original stays where it is while I try using the restored copy.</p>
      </section>

      <section aria-labelledby="open-the-copy">
        <h2 id="open-the-copy">Open it the way you’d use it tomorrow</h2>
        <ol className={styles.steps}>
          <li>Pick a known entry and one of its attachments before the drill. Write down which entry and version you expect that backup to contain.</li>
          <li>Open the restored task list and follow the attachment link from the restored folder. Check that both open, that their contents match what you expected, and that the link uses the recovered file.</li>
          <li><mark className={styles.inkMark}>Write down where you could resume work.</mark> If you restored Thursday’s copy, record which Friday changes would need to be reapplied and where you’d get them.</li>
        </ol>
      </section>

      <section aria-labelledby="keep-a-record">
        <h2 id="keep-a-record">Leave a short record of the drill</h2>
        <p>I’d record the backup date, what I opened, what was missing, and how long it took to reach a usable copy. For this drill I’d write “sample folder restored”. A full recovery drill would also need to cover the services and workflows that depend on those files.</p>
      </section>
    </NotebookArticle>
  );
}
