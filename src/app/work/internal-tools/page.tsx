import { portfolioPath } from '@/lib/portfolio-path';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { profile, requirementSample } from '@/content/profile';
import styles from './case.module.css';

export const metadata: Metadata = {
  title: 'A shared request workflow',
  description: 'An illustrative example of how two teams can keep a request, deadline, and delivery status together.',
};

export default function InternalToolsCase() {
  return (
    <>
      <Header caseStudy />
      <main id="main" tabIndex={-1} className={`page-width ${styles.page}`}>
        <a className={styles.returnLink} href={portfolioPath('/#workflow-story')}>
          <span aria-hidden="true">←</span> Back to internal tools
        </a>
        <article aria-labelledby="case-title">
          <header className={styles.intro}>
            <div>
              <p className={styles.label}>Internal tools</p>
              <h1 id="case-title">One place for <span>requirements.</span></h1>
            </div>
            <div className={styles.context}>
              <p>Imagine two teams trying to follow one request after a meeting. This fictional example shows what I’d put in the shared record and why.</p>
              <a className={styles.jumpLink} href="#sample-request">
                See a sample request <span aria-hidden="true">↓</span>
              </a>
            </div>
          </header>

          <div className={styles.story}>
            <section aria-labelledby="case-gap">
              <h2 id="case-gap">Where handoffs broke down</h2>
              <p>When a request is spread across meeting notes and spreadsheets, each team has to piece together what was agreed and when it’s due.</p>
            </section>
            <section aria-labelledby="case-build">
              <h2 id="case-build">One record per request</h2>
              <p>I’d keep the request, deadline and status together so both teams can see what’s due, in progress or complete.</p>
            </section>
          </div>

          <figure id="sample-request" className={styles.example} aria-labelledby="sample-heading">
            <figcaption className={styles.caption}>
              <h2 id="sample-heading">One request, two teams</h2>
              <p>Fictional request</p>
            </figcaption>
            <div className={styles.exampleBody}>
              <div className={styles.record}>
                <p className={styles.label}>Requirement</p>
                <h3>{requirementSample.title}</h3>
                <dl className={styles.requestInfo}>
                  <div><dt>Requested by</dt><dd>{requirementSample.requestedBy}</dd></div>
                  <div><dt>Due</dt><dd>{requirementSample.due}</dd></div>
                </dl>
                <ol className={styles.status} aria-label="Delivery status" role="list">
                  <li>Planned</li>
                  <li aria-current="step">{requirementSample.status}</li>
                  <li>Completed</li>
                </ol>
              </div>
              <dl className={styles.annotations}>
                <div>
                  <dt>What sales sees</dt>
                  <dd>The due date and current status, even after the meeting.</dd>
                </div>
                <div>
                  <dt>What development sees</dt>
                  <dd>The change to build and its deadline, in that same record.</dd>
                </div>
              </dl>
            </div>
          </figure>
        </article>
      </main>
      <footer className="site-footer page-width">
        <span>{profile.name}</span>
        <a href={portfolioPath('/#ai-work')}>Explore applied AI <span aria-hidden="true">&nbsp;↗</span></a>
      </footer>
    </>
  );
}
