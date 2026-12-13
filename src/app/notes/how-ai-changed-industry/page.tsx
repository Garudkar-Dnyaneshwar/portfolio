import type { Metadata } from 'next';
import { aiIndustryNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function AiIndustryNote() {
  return (
    <NotebookArticle note={note}>
      <section aria-labelledby="first-pass">
        <h2 id="first-pass">More work can start with a draft</h2>
        <p>The shift I notice most is how quickly someone can get from a pile of information to something they can work with. A maintenance planner can draft a handover from service logs. An insurance claims reviewer can pull the dates and missing documents out of a claim file before reading it in full.</p>
        <p>For the planner, the next step is checking the machine ID and confirming which repairs are still open. For the reviewer, it’s checking the summary against the submitted documents and the policy. Those checks determine where AI can fit into the job.</p>
      </section>

      <section aria-labelledby="adoption">
        <h2 id="adoption">Adoption follows the work</h2>
        <p>In the U.S. Census Bureau’s survey supplement covering November 2025 to January 2026, an estimated 18% of U.S. firms used AI in at least one business function. Use was higher in larger firms and in sectors such as information and finance. The survey also looked at what people used AI for. A team trying it for drafts and a company redesigning its support process are at different stages, even though both count as AI users. <a className={styles.reference} href="https://www2.census.gov/ces/wp/2026/CES-WP-26-25R.pdf#page=3">U.S. Census Bureau study</a></p>
      </section>

      <section aria-labelledby="repeatable-work">
        <h2 id="repeatable-work">Find the next step after the draft</h2>
        <p>I’d start with a task people repeat and trace what happens after the first output. What does the next person have to verify? Can they get to the original source? What happens when the answer is uncertain? If the next person still has to reconstruct everything, the model has moved work downstream. If they can verify the important parts quickly and keep going, the whole process can improve.</p>
      </section>
    </NotebookArticle>
  );
}
