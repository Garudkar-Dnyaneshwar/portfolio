import { LineArrow } from '@/components/LineArrow';
import { portfolioPath } from '@/lib/portfolio-path';
import type { Metadata } from 'next';
import { handoffNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function HandoffNote() {
  return (
    <NotebookArticle note={note}>
      <section aria-labelledby="after-the-meeting">
        <h2 id="after-the-meeting">What happened after the meeting?</h2>
        <p>Working across teams made me pay attention to what happens after a request changes hands. Imagine a request starts in a meeting and its deadline ends up in a spreadsheet.</p>
        <p>Once the meeting is over, can both teams answer the same questions? What did we agree to build? When is it due? Is it done?</p>
      </section>

      <section aria-labelledby="shared-request">
        <h2 id="shared-request">Give both teams the same request to come back to</h2>
        <p>I’d start with one record both teams can return to. The person doing the work needs to see what to build. The person who asked for it needs to see when it’s due and whether it’s done.</p>
      </section>

      <section aria-labelledby="follow-one-request">
        <h2 id="follow-one-request">Follow one real request before you design the tool</h2>
        <ol className={styles.steps}>
          <li>Ask the person who raises the request to show you how it starts. Then ask the person who receives it what they need before they can begin.</li>
          <li>Find the first detail someone has to copy or ask for again. Decide where that detail should live and who can update it.</li>
          <li>Use a sample request. <mark className={styles.inkMark}>Move the due date after handing it over</mark>, then ask both people to find the latest date and status on their own. Watch where they look first.</li>
        </ol>
        <p>That last check tells me whether the workflow helps at the moment people need it. It’s the check I want before adding a dashboard or more fields.</p>
        <a className={styles.returnLink} href={portfolioPath('/work/internal-tools#sample-request')}>See the example request <span aria-hidden="true"><LineArrow /></span></a>
      </section>
    </NotebookArticle>
  );
}
