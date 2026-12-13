import { AutosaveSketch } from './AutosaveSketch';
import type { Metadata } from 'next';
import { autosaveNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function AutosaveNote() {
  return (
    <NotebookArticle note={note} illustration={<AutosaveSketch />}>
      <section aria-labelledby="two-actions">
        <h2 id="two-actions">Two actions, one draft</h2>
        <p>Imagine attaching a photo to a draft and editing the title while it uploads. Autosave can commit the title first. If the upload finishes with a snapshot taken before that edit, its save can conflict with the editor’s own work. An unconditional retry could overwrite the newer title.</p>
      </section>

      <section aria-labelledby="one-save-queue">
        <h2 id="one-save-queue">Send the change through one save queue</h2>
        <p>The upload can run in parallel. When it finishes, hand the editor a small change that attaches the photo. <mark className={styles.inkMark}>Queue that change alongside text edits</mark>, using the latest draft and the saved revision the editor has already acknowledged.</p>
        <ol className={styles.mapping} aria-label="How the upload joins the save queue">
          <li><strong>Upload</strong><span>Prepare the attachment</span></li>
          <li><strong>Queue</strong><span>Apply it to the current draft</span></li>
          <li><strong>Save</strong><span>Check the expected revision</span></li>
        </ol>
        <p>If a different tab has saved a newer revision, surface the conflict and keep the user’s work available. Let the user review the saved version before reapplying the change.</p>
      </section>

      <section aria-labelledby="test-both-orderings">
        <h2 id="test-both-orderings">Test both kinds of overlap</h2>
        <p>In one tab, make a text edit during a slow upload and reload after saving. Both changes should survive. In two tabs, save a change in the first and submit an edit from the second. The first tab’s change should survive, and the second tab should show a clear way to recover its draft.</p>
      </section>
    </NotebookArticle>
  );
}
