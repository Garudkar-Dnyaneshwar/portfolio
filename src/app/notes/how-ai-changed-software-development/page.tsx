import type { Metadata } from 'next';
import { aiDevelopmentNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import { RetrySketch } from './RetrySketch';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function AiDevelopmentNote() {
  return (
    <NotebookArticle note={note} illustration={<RetrySketch />}>
      <section aria-labelledby="behavior">
        <h2 id="behavior">Write down the behavior first</h2>
        <p>An AI coding tool can draft a Retry button quickly. The question I’d ask in review is what the timeout actually tells us. Here, the browser stopped waiting. The server was still working.</p>
        <p>I’d have the browser assign an ID before sending the first request and reuse it on every retry. The server should create just one job for that user and ID, even if two requests arrive together. If the first request never arrived, the retry can still start the job.</p>
        <p>My test would be to let the server start the export, drop the reply, then click Retry twice. I’d want to see one job, one file, and a way for the person waiting to find it.</p>
      </section>

      <section aria-labelledby="diff">
        <h2 id="diff">Keep the change small enough to reason about</h2>
        <p>I’d use AI to trace the existing flow, propose a small patch, and suggest cases the tests might miss. Then I’d read the diff and run the real flow, including the slow and failed requests. If the code and tests came from the same prompt, I’d also write a check from the original behavior. Both drafts can share the same wrong assumption.</p>
      </section>

      <section aria-labelledby="measure">
        <h2 id="measure">Count the time all the way to release</h2>
        <p>In an early 2025 METR experiment, experienced open-source developers took longer to complete tasks on their own repositories when they could use the AI tools in the study. A later experiment showed signs of a speedup, but some developers opted out because they preferred to keep using AI. That made the size of any speedup hard to estimate. <a className={styles.reference} href="https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/">METR experiment</a> · <a className={styles.reference} href="https://metr.org/blog/2026-02-24-uplift-update/">METR follow-up</a></p>
        <p>For my own work, I’d time a small set of comparable changes through review and include any rework after release. That tells me where the draft saved time and where it added work.</p>
      </section>
    </NotebookArticle>
  );
}
