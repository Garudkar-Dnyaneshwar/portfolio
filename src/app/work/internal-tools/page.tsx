import { aiDevelopmentNote } from '@/content/engineering-notes';
import { LineArrow } from '@/components/LineArrow';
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
        <a className={styles.returnLink} href={portfolioPath('/#approach')}>
          <span aria-hidden="true">←</span> Back to portfolio
        </a>
        <article aria-labelledby="case-title">
          <header className={styles.intro}>
            <div>
              <p className={styles.label}>Internal tools</p>
              <h1 id="case-title">One place for <span>requirements.</span></h1>
            </div>
            <div className={styles.context}>
              <p>I built a tool that gives sales and development a shared view of requests, deadlines and progress.</p>
              <a className={styles.jumpLink} href="#sample-request">
                See a sample request <span aria-hidden="true"><LineArrow direction="down" /></span>
              </a>
            </div>
          </header>

          <div className={styles.story}>
            <section aria-labelledby="case-gap">
              <h2 id="case-gap">Where handoffs broke down</h2>
              <p>Requests came up in meetings and deadlines lived in spreadsheets. To find out what was due, the teams had to piece the two together.</p>
            </section>
            <section aria-labelledby="case-build">
              <h2 id="case-build">One record per request</h2>
              <p>I put the deadline and progress alongside the request. Here’s a fictional example of what that looks like for each team.</p>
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
          <section className={styles.next} aria-labelledby="case-retry">
            <h2 id="case-retry">What if the export times out?</h2>
            <p>In this example, the browser stops waiting while the server is still working. Try both ways of sending the request again.</p>
            <a className={styles.jumpLink} href={`${aiDevelopmentNote.href}#retry`}>Try the Retry sketch <span aria-hidden="true"><LineArrow /></span></a>
          </section>
        </article>
      </main>
      <footer className="site-footer page-width">
        <span>{profile.name}</span>
        <a href={portfolioPath('/#capabilities')}>Explore skills &amp; tools <span aria-hidden="true"><LineArrow /></span></a>
      </footer>
    </>
  );
}
