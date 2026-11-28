import type { Metadata } from 'next';
import { firestoreSummaryNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function FirestoreSummaryNote() {
  return (
    <NotebookArticle note={note}>
      <section aria-labelledby="start-with-the-screen">
        <h2 id="start-with-the-screen">Start with what the screen needs</h2>
        <p>Imagine a repair desk that opens a list of 40 requests several times a day. The list needs a title, status, and due date. The full records also contain attachments and work history. A compact summary can serve the list in one document read. Open a request to load its full record. The example below uses made-up data.</p>
        <pre><code>{`Request overview
  18  Replace hallway light
      In progress · 24 Nov
  19  Repair cabinet hinge
      Planned · 26 Nov`}</code></pre>
      </section>

      <section aria-labelledby="one-write-path">
        <h2 id="one-write-path">Keep one authoritative record</h2>
        <p><mark className={styles.inkMark}>I keep the full request authoritative and derive the summary from it.</mark> When both need to agree immediately, I write them in the same Firestore transaction, including when a request leaves the list. Follow-up work waits for the commit because Firestore can retry the transaction callback. The full records still drive access checks and can rebuild the summary.</p>
      </section>

      <section aria-labelledby="measure-the-trade-off">
        <h2 id="measure-the-trade-off">Measure the trade-off</h2>
        <p>Every change that affects the overview costs an extra write. A growing summary carries more bytes, and concurrent edits can compete for the same document. I start with a bounded view and measure reads, payload size, and transaction retries. For a growing list, I’d compare a paginated query with partitioned summaries. For a count alone, I’d start with a <a className={styles.reference} href="https://firebase.google.com/docs/firestore/query-data/aggregation-queries">Firestore aggregation query</a>.</p>
        <p><a className={styles.reference} href="https://firebase.google.com/docs/firestore/manage-data/transactions">Firestore transactions</a> · <a className={styles.reference} href="https://firebase.google.com/docs/firestore/best-practices#updates_to_a_single_document">Firestore single-document write guidance</a></p>
      </section>
    </NotebookArticle>
  );
}
