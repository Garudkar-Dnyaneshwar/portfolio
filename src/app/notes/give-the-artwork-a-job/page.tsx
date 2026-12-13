import { LineArrow } from '@/components/LineArrow';
import { portfolioPath } from '@/lib/portfolio-path';
import type { Metadata } from 'next';
import { visualStoryNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function VisualStoryNote() {
  return (
    <NotebookArticle note={note}>
      <section aria-labelledby="the-opening">
        <h2 id="the-opening">The first version made sense to me</h2>
        <p>I replaced the abstract 3D opening with my portrait and gave 3D a clearer role in the Workshop.</p>
        <p>I’d been at the same company through several roles, so I put those rooms on one connected floor. Visitors could walk through the rooms in order or pick one to explore.</p>
        <p>The timeline already listed my roles. I wanted to show what connected them. Now the same line that draws a pair of gears goes on to draw a code editor, a dashboard and the people I work with.</p>
      </section>

      <section aria-labelledby="draw-the-relationship">
        <h2 id="draw-the-relationship">Draw what changes</h2>
        <p>In an earlier version, a speech bubble and a spreadsheet fed into one request card above Internal Tools. I removed the captions once the drawing showed where the two paths went.</p>
        <p>In the footer, the line forms two wheels and leads your eye toward the ridge. I wanted it to disappear there and the rider to emerge where the road first comes into view. I kept checking whether the two angles lined up, so your eye would know where to look after the gap.</p>
      </section>

      <section aria-labelledby="try-it">
        <h2 id="try-it">Give the drawing a quick test</h2>
        <ol className={styles.steps}>
          <li>Finish this sentence before drawing. “This helps someone see how ___ becomes ___” or “This points someone toward ___.”</li>
          <li><mark className={styles.inkMark}>Show the drawing without explaining it.</mark> Ask what changed or where they looked next. If they miss the connection, change the drawing at that point and try again.</li>
          <li>Scroll through on a phone and a desktop. Check whether someone can see what matters before it moves away, and whether the written content still makes sense with motion reduced.</li>
        </ol>
        <a className={styles.returnLink} href={portfolioPath('/#footer')}>See the line lead into the ride <span aria-hidden="true"><LineArrow /></span></a>
      </section>
    </NotebookArticle>
  );
}
