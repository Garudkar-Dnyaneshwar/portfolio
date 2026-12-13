import type { Metadata } from 'next';
import { aiManagementNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function AiManagementNote() {
  return (
    <NotebookArticle note={note}>
      <section aria-labelledby="handoff">
        <h2 id="handoff">Make the handoff easy to pick up</h2>
        <p>If support reports that a new workflow is confusing, AI can help turn the reports into a short brief for design and engineering. I’d ask whoever owns the brief to link to a few representative examples, call out what they’re inferring, and name the decision we need to make. The next person should be able to get from the summary back to what customers actually said.</p>
      </section>

      <section aria-labelledby="different-perspectives">
        <h2 id="different-perspectives">Use it to ask better questions across roles</h2>
        <p>In a field experiment with 791 professionals at Procter &amp; Gamble working on new product ideas, participants using AI produced proposals that better balanced technical and commercial perspectives. <a className={styles.reference} href="https://www.raffaellasadun.com/papers/dellacqua-et-al-2026-cybernetic-teammate.pdf#page=2">The Cybernetic Teammate</a></p>
        <p>I’d use that as a reason to invite better questions before a discussion. An engineer can bring a clearer question about a customer constraint, and a product colleague can come with a sharper question about the cost of an exception. The people who know the work can then challenge those assumptions together.</p>
      </section>

      <section aria-labelledby="review">
        <h2 id="review">Keep the reasoning visible in review</h2>
        <p>In a review, I’d ask someone to explain the trade-off they chose and show how they checked it. For a junior engineer, I’d make time to walk through one tricky case together. For the whole team, I’d look at where work waits, what keeps coming back for clarification, and which decisions still lack an owner. Those are better signals for my next management decision than how much the team uses a tool.</p>
      </section>
    </NotebookArticle>
  );
}
