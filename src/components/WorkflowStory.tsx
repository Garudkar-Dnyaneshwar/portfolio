import { portfolioPath } from '@/lib/portfolio-path';
import { requirementSample } from '@/content/profile';
import styles from './WorkflowStory.module.css';

const perspectives = [
  {
    id: 'people',
    label: 'People',
    title: 'Keep the request visible after the meeting.',
    detail: 'Sales hands the request to development through the shared platform. Both teams can return to the same description and deadline.',
  },
  {
    id: 'systems',
    label: 'Systems',
    title: 'Share the status across teams.',
    detail: 'The shared platform shows whether work is planned, in progress, or complete. Sales and development can see the same status.',
  },
  {
    id: 'code',
    label: 'Code',
    title: 'Model the request as one record.',
    detail: 'The requested change, deadline, and delivery status belong to the same requirement. The field names here illustrate that structure.',
  },
] as const;

export function WorkflowStory() {
  return (
    <section id="workflow-story" className={`${styles.story} section-space page-width`} aria-labelledby="workflow-story-title" data-nav-section="work">
      <header className={styles.intro} data-appear-group>
        <p className="chapter-label folio-note" data-appear="fade">Internal tools</p>
        <h2 id="workflow-story-title" data-appear="heading"><span>Make the work</span><span>flow.<span aria-hidden="true">↗</span></span></h2>
        <p id="workflow-handoffs" className={styles.ownership} data-appear="copy">
          I like finding where work slows down. I build internal tools that automate repetitive steps and bring requests, deadlines, and progress into one place so teams can move faster.
        </p>
        <a className={styles.caseLink} href={portfolioPath('/work/internal-tools')} data-appear="fade">
          <span>Explore the example</span><span aria-hidden="true">↗</span>
        </a>
      </header>
      <div className={styles.delivery} data-appear-group>
        <h3 id="workflow-request-title" className={styles.follow} data-appear="heading">Follow one request.</h3>
        <fieldset className={styles.explorer} aria-labelledby="workflow-request-title" data-appear="fade">
          <div className={styles.choices}>
            {perspectives.map(({ id, label }, index) => (
              <label key={id} className={styles.choice}>
                <input type="radio" name="workflow-perspective" value={id} defaultChecked={index === 0}
                  aria-controls={`workflow-perspective-${id}`} />
                <span>{label}</span>
              </label>
            ))}
            <div className={styles.indicator} aria-hidden="true" />
          </div>
          <div id="workflow-shared-plan" className={styles.record}>
            <p className={styles.sample}>Fictional request</p>
            <h4>{requirementSample.title}</h4>
            <dl className={styles.fields}>
              <div className={styles.requester}>
                <dt><span>From</span><code>requester</code></dt>
                <dd>{requirementSample.requestedBy}</dd>
              </div>
              <div className={styles.deadline}>
                <dt><span>Due</span><code>due</code></dt>
                <dd>{requirementSample.due}</dd>
              </div>
              <div id="workflow-visible-progress" className={styles.status}>
                <dt><span>Status</span><code>status</code></dt>
                <dd>{requirementSample.status}</dd>
              </div>
            </dl>
          </div>
          <div className={styles.perspectives}>
            {perspectives.map(({ id, title, detail }) => (
              <div className={styles.perspective} data-perspective={id} key={id} id={`workflow-perspective-${id}`}>
                <h4>{title}</h4>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </fieldset>
      </div>
    </section>
  );
}
