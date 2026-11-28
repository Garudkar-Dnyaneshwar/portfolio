import { LineArrow } from '@/components/LineArrow';
import { portfolioPath } from '@/lib/portfolio-path';
import type { Metadata } from 'next';
import { footerImageNote as note } from '@/content/engineering-notes';
import { NotebookArticle } from '../NotebookArticle';
import styles from '../notes.module.css';

export const metadata: Metadata = { title: note.title, description: note.summary };

export default function FooterImageNote() {
  const { width, height, previous, current } = note.comparison;

  const comparison = (
    <figure className={styles.comparison}>
      <div className={styles.comparisonImages}>
        <div>
          <p>Previous export <span>2040 × 680</span></p>
          <img src={previous} alt="A winding road through the Sahyadri hills in the original footer export." width={width} height={height} decoding="async" />
        </div>
        <div>
          <p>Current export <span>4080 × 1360</span></p>
          <img src={current} alt="The same hills and road in the higher-resolution footer export." width={width} height={height} decoding="async" />
        </div>
      </div>
      <figcaption>The same stretch of road, cropped from both exports.</figcaption>
    </figure>
  );

  return (
    <NotebookArticle note={note} illustration={comparison}>
      <section aria-labelledby="keep-the-grid">
        <h2 id="keep-the-grid">Keep the tracing grid fixed</h2>
        <p>The first footer export was 2040 × 680, and every road point was traced in that grid. Using the new image dimensions to interpret those old points would move the rider. <mark className={styles.inkMark}>I kept the tracing grid at 2040 × 680</mark> and re-exported the same composition at 4080 × 1360. Both exports have a 3:1 aspect ratio.</p>
      </section>

      <section aria-labelledby="map-the-crop">
        <h2 id="map-the-crop">Map the grid to the crop</h2>
        <p>The image uses <code>object-fit: cover</code>. To match it, take the larger of the frame-to-grid width and height ratios. Scale each point by that amount, then add the horizontal and vertical crop offsets from <code>object-position</code>. That puts the image and the overlay in the same on-screen coordinate system.</p>
        <ol className={styles.mapping} aria-label="How the overlay follows the crop">
          <li><strong>Trace</strong><span>Fixed image grid</span></li>
          <li><strong>Map</strong><span>Cover scale and crop offset</span></li>
          <li><strong>Draw</strong><span>Guide line and rider</span></li>
        </ol>
      </section>

      <section aria-labelledby="verify-the-ride">
        <h2 id="verify-the-ride">Compare at the same scroll positions</h2>
        <p>I checked the image bounds, SVG paths, and rider position midway through the ride and at the end. They matched before and after at 1512px, 390px, and 320px. The same approach works for markers, annotations, and hotspots pinned to an image.</p>
        <a className={styles.returnLink} href={portfolioPath('/#footer')}>See the footer ride <span aria-hidden="true"><LineArrow /></span></a>
      </section>
    </NotebookArticle>
  );
}
