import { LineArrow } from '@/components/LineArrow';
import { portfolioPath } from '@/lib/portfolio-path';
import type { Metadata } from 'next';
import { careerChangeNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function CareerChangeNote() {
  return (
    <NotebookArticle note={note}>
      <section aria-labelledby="the-switch">
        <h2 id="the-switch">How I made the switch</h2>
        <p>I finished my Mechanical Engineering degree in 2017. In 2018, I spent six months studying Advanced Computing at SunBeam and started my first software engineering role that September. The course gave me time to work on programming, data structures, databases, and the web together.</p>
        <p>When I designed the workshop on this site, I put Mechanical Engineering on the ground floor and my software roles upstairs. I used the subjects I studied as labels on the steps. That course was how I got from one floor to the other.</p>
      </section>

      <section aria-labelledby="one-project">
        <h2 id="one-project">Build one thing someone can use</h2>
        <p>If you’re studying engineering and curious about software, look for a problem you already understand. For example, build a small checkout system for equipment in a college lab. Start with a list of tools, who borrowed each one, and when it’s due back.</p>
        <ol className={styles.steps}>
          <li>Write down how a borrowing request works today. Ask a classmate or lab assistant to try your first version.</li>
          <li><mark className={styles.inkMark}>Trace a checkout from the button to the database.</mark> Then try borrowing the same tool from two browser windows. Check that one person gets it and the other can see that it’s already taken.</li>
          <li>Write a page explaining one decision, one bug you found, and what you changed after watching someone use it.</li>
        </ol>
      </section>

      <section aria-labelledby="explain-it">
        <h2 id="explain-it">Get comfortable explaining what you built</h2>
        <p>AI helps me get to a first version faster. I still want to know where the code makes a decision, how the data changes, and what happens when something goes wrong. If you can explain those three things with a project you’ve built, you have something concrete to talk through in an interview.</p>
        <a className={styles.returnLink} href={portfolioPath('/#workshop')}>Explore the career workshop <span aria-hidden="true"><LineArrow /></span></a>
      </section>
    </NotebookArticle>
  );
}
