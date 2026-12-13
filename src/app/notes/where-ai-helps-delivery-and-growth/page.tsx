import { DeliverySketch } from './DeliverySketch';
import type { Metadata } from 'next';
import { aiDeliveryNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function AiDeliveryNote() {
  return (
    <NotebookArticle note={note} illustration={<DeliverySketch />}>
      <section aria-labelledby="delay">
        <h2 id="delay">Start with a delay a customer can feel</h2>
        <p>Imagine a new customer gets stuck during setup and waits for a support reply. I’d test whether an assistant can find the relevant instructions and draft a reply for the support team to verify. If customers get a correct answer sooner, that’s a delivery improvement. If more of them then finish setup and keep using the product, we have a reason to investigate a growth effect.</p>
      </section>

      <section aria-labelledby="unit-of-work">
        <h2 id="unit-of-work">Measure the whole job</h2>
        <p>In a study of 5,172 support agents at one company, access to an AI assistant increased the number of issues resolved per hour by 15% on average. <a className={styles.reference} href="https://danielle.li/assets/docs/GenerativeAIatWork.pdf">Generative AI at Work</a></p>
        <p>For the setup example, I’d also check how often the same issues come back, how much time manual review takes, and what each resolution costs once that time and the cost of running the assistant are included.</p>
      </section>

      <section aria-labelledby="follow-through">
        <h2 id="follow-through">Follow the result to growth</h2>
        <p>I’d run the trial with comparable groups of customers during the same period. Did the group with AI-assisted support finish setup more often? Did more of them return the following week? If the support queue also got shorter, I’d put some of that time into fixing the setup step that caused the most questions.</p>
      </section>
    </NotebookArticle>
  );
}
