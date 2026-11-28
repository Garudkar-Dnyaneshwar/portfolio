import type { Metadata } from 'next';
import { requestTimeoutNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function RequestTimeoutNote() {
  return (
    <NotebookArticle note={note}>
      <section aria-labelledby="the-missing-reply">
        <h2 id="the-missing-reply">The reply can get lost after the work is accepted</h2>
        <p>Imagine a report is ready and the app asks a delivery service to send an email. The request times out. The service may never have received it, or it may have accepted the send before the connection dropped. If the app sends again immediately, the reader could get two emails about the same report.</p>
      </section>

      <section aria-labelledby="keep-the-reference">
        <h2 id="keep-the-reference">Give the send a reference before it leaves</h2>
        <p>I keep a record for the intended email before calling the delivery service. If the response gets lost, I <mark className={styles.inkMark}>keep the original send marked as unconfirmed</mark> while checking for an update tied to that reference. A matching status lookup or delivery event can resolve it where the service supports one.</p>
        <p>I record acceptance and delivery separately. If I can confirm the first request was never accepted, I can retry when the failure allows it. If I still can’t tell, I keep the send available for review.</p>
      </section>

      <section aria-labelledby="try-both-timeouts">
        <h2 id="try-both-timeouts">Test both ways the reply can go missing</h2>
        <ol className={styles.steps}>
          <li>In a test environment, accept a sample email and drop the reply. Check that the app shows an unconfirmed send. Feed back the acceptance using the original reference and check that it resolves with a single send.</li>
          <li>Try again with a separate sample. Drop the request before it reaches the delivery service, then supply evidence that it was never accepted. Check that a deliberate retry can send it.</li>
          <li>Compare the two histories. Check that each shows one accepted email and that the retry in the second history is tied to its original reference.</li>
        </ol>
      </section>
    </NotebookArticle>
  );
}
