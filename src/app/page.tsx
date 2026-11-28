import { portfolioPath } from '@/lib/portfolio-path';
import styles from './page.module.css';
import { ContactSection } from '@/components/ContactSection';
import { PortfolioFooter } from '@/components/PortfolioFooter';
import { ParticleSignature } from '@/components/ParticleSignature';
import { VerticalAtelier } from '@/components/VerticalAtelier';
import { Header } from '@/components/Header';
import { HeroPortrait } from '@/components/HeroPortrait';
import { PageMotion } from '@/components/PageMotion';
import { JourneyThread } from '@/components/JourneyThread';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { EngineeringFocus } from '@/components/EngineeringFocus';
import { EngineeringPerspective } from '@/components/EngineeringPerspective';
import { WorkflowStory } from '@/components/WorkflowStory';
import { ProductionAIWork } from '@/components/ProductionAIWork';
import { profile, requirementSample } from '@/content/profile';

function CareerRole({ job, index }: { job: typeof profile.experience[number]; index: number }) {
  return (
    <li id={`role-${job.year}`} className={index === 0 ? 'current-role' : undefined}>
      {index === 0 && <p className="career-step">Current role</p>}
      <span className="role-year" aria-hidden="true">{job.year}</span>
      <div className="career-chapter" data-career-copy>
        <h3>{job.title}</h3>
        <p className="role-dates">{job.from} - {job.to}</p>
        {job.story && <p className="role-story">{job.story}</p>}
      </div>
    </li>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <PageMotion />
      <main id="main" className={styles.page} tabIndex={-1}>
        <JourneyThread />
        <section className="hero page-width" aria-labelledby="intro-title" data-angle-scene="opening">
          <div className="hero-identity" data-appear-group>
            <h1 id="intro-title" data-appear="heading">{profile.name}</h1>
            <p className="hero-role" data-appear="fade">{profile.role}<span className="hero-tenure">8+ years in software</span></p>
          </div>
          <div className="hero-copy">
            <p className="hero-statement" data-appear="title" data-appear-delay="80">
              <span>Engineering,</span>
              <span className="hero-statement-middle">from every</span>
              <span className="hero-statement-angle">
                angle<span className="sr-only">.</span>
                <svg className={styles.heroAngleMark} viewBox="0 0 112 120" aria-hidden="true" focusable="false">
                  <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 108H99" strokeWidth="2.5" opacity=".48" />
                    <path className={styles.heroAngleArc} d="M46 108A34 34 0 0 0 36 84" pathLength={1} strokeWidth="2.5" opacity=".72" />
                    <path className={styles.heroAngleArrow} d="M12 108L101 19M81 19H101V39" strokeWidth="4" />
                  </g>
                  <circle cx="12" cy="108" r="10.5" fill="currentColor" />
                </svg>
              </span>
            </p>
            <p className="hero-description" data-appear="rise" data-appear-delay="220">I clarify what needs to change, weigh the technical trade-offs, and stay hands-on through delivery.</p>
            <div className="hero-actions" data-appear="fade" data-appear-delay="300">
              {/* Lucide arrow-down-right / file-text; notices: public/lucide-license.txt. */}
              <a className="hero-action hero-action-experience" href="#approach">
                <span>How I work</span>
                <span className="hero-action-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 7 10 10" /><path d="M17 7v10H7" /></svg>
                </span>
              </a>
              <a className="hero-action hero-action-resume" href={portfolioPath('/resume')} aria-label="View resume">
                <svg className="hero-action-document" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="M16 13H8M16 17H8M10 9H8" /></svg>
                <span>Resume</span>
              </a>
            </div>
            <p className="hero-location" data-appear="rise" data-appear-delay="360">{profile.employer}<span aria-hidden="true"> / </span><span>{profile.location}</span></p>
          </div>
          <figure className="hero-portrait">
            <div className="portrait-art" data-appear="portrait" data-appear-delay="120">
              <div className="angle-frame portrait-frame" aria-hidden="true"><span /><span /><span /><span /></div>
              <span className="portrait-backdrop" aria-hidden="true" />
              <HeroPortrait />
            </div>
            <figcaption className="hero-perspectives" aria-label="Explore the engineering perspectives" data-appear="fade" data-appear-delay="300">
              <a href="#approach">Code<span aria-hidden="true">↗</span></a>
              <a href="#capabilities">Systems<span aria-hidden="true">↗</span></a>
              <a href="#experience">People<span aria-hidden="true">↗</span></a>
            </figcaption>
          </figure>
        </section>

        <section id="approach" className="approach section-space page-width" aria-labelledby="approach-title" data-reveal>
          <div className="perspective-intro" data-appear-group>
            <p className="chapter-label folio-note" data-appear="fade">Approach</p>
            <h2 id="approach-title" data-appear="heading">Start with<br /><span>the problem.</span></h2>
            <p data-appear="copy">I talk to the people doing the work, trace where it gets stuck, and agree on what a useful change would look like. I write core logic I can trace and change, and use libraries where they fit.</p>
            <div className={styles.approachLinks} data-appear="fade">
              <a className="perspective-career" href="#capabilities">Skills &amp; tools <span aria-hidden="true">↗</span></a>
              <a className="perspective-career" href={portfolioPath('/notes')}>Notebook <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <EngineeringPerspective />
        </section>

        <section id="capabilities" className="capabilities section-space page-width" data-nav-section="approach" aria-labelledby="capabilities-title" data-reveal>
          <div className="section-intro" data-appear-group>
            <p className="chapter-label folio-note" data-appear="fade">Engineering scope</p>
            <h2 id="capabilities-title" data-appear="heading">Skills and tools.</h2>
          </div>
          <EngineeringFocus />
        </section>

        <nav id="selected-work" className={`${styles.selectedWork} page-width`} aria-labelledby="selected-work-title">
          <h2 id="selected-work-title" data-appear="heading">Engineering examples</h2>
          <ul className={styles.workList}>
            <li className={styles.featuredWork} data-appear="fade" data-appear-delay="90">
              <a className={styles.workFeature} href={portfolioPath('/work/internal-tools')} aria-labelledby="featured-work-title" aria-describedby="featured-work-example" data-journey-request>
                <div className={styles.workHeading}>
                  <h3 id="featured-work-title">One request, two teams</h3>
                  <span aria-hidden="true">↗</span>
                </div>
                <div className={styles.workRecord}>
                  <p id="featured-work-example" className={styles.workExample}>Fictional request</p>
                  <p className={styles.workRequest}>{requirementSample.title}</p>
                  <dl className={styles.workDetails}>
                    <div><dt>Shared by</dt><dd>Sales &amp; development</dd></div>
                    <div><dt>Due</dt><dd>{requirementSample.due}</dd></div>
                  </dl>
                  <ol className={styles.workSteps} aria-label="Delivery status" role="list">
                    <li>Planned</li>
                    <li aria-current="step">{requirementSample.status}</li>
                    <li>Completed</li>
                  </ol>
                </div>
              </a>
            </li>
            <li data-appear="fade" data-appear-delay="180">
              <a href="#workflow-visible-progress">
                <span>Team coordination</span>
                <span>Give both teams the same view of progress.</span>
                <span aria-hidden="true">↘</span>
              </a>
            </li>
            <li data-appear="fade" data-appear-delay="270">
              <a href="#ai-tool-workflows">
                <span>Applied AI</span>
                <span>Connect conversation to a workflow.</span>
                <span aria-hidden="true">↘</span>
              </a>
            </li>
          </ul>
        </nav>

        <ProductionAIWork summary={profile.appliedAIWork.summary} />

        <WorkflowStory />

        <div className="career-summary page-width" aria-label="Career milestones" data-appear="rise">
          <ol>
            <li><a href="#role-2018"><span>2018</span><span>Software Engineer</span><span aria-hidden="true">↗</span></a></li>
            <li><a href="#role-2023"><span>2023</span><span>Project Lead</span><span aria-hidden="true">↗</span></a></li>
            <li><a href="#role-2026"><span>2026</span><span>Engineering Manager</span><span aria-hidden="true">↗</span></a></li>
          </ol>
        </div>

        <VerticalAtelier />

        {/* Career Village stays off the homepage while its design is reworked. */}
        {/* <CareerVillage /> */}

        <section id="experience" className="experience section-space page-width" aria-labelledby="experience-title" data-reveal>
          <div className="section-intro career-intro" data-appear-group>
            <p className="chapter-label folio-note" data-appear="fade">Experience</p>
            <h2 id="experience-title" data-appear="heading">The scope grew.<br /><span className="accent-phrase">The engineer stayed.</span></h2>
            <p data-appear="copy">Six roles, from Software Engineer in 2018 to Engineering Manager today.</p>
          </div>
          <div className="experience-layout">
            <div className="employer" data-appear-group>
              <p className="employer-note" data-appear="fade">2018 to present</p>
              <h3 data-appear="heading">{profile.employer}</h3>
              <p data-appear="copy">Full-time · Six roles</p>
              <p data-appear="copy">{profile.location}</p>
              <div className="management-remit" data-appear-group>
                <h4 data-appear="heading">Current responsibility</h4>
                <ul data-appear="copy">{profile.managementScope.map(item => <li key={item}>{item}</li>)}</ul>
                <nav className="work-index" aria-label="Related work" data-appear="fade">
                  <a className="text-link" href="#ai-work">Applied AI <span aria-hidden="true">↗</span></a>
                  <a className="text-link" href="#workflow-story">Internal tools <span aria-hidden="true">↗</span></a>
                </nav>
              </div>
              <nav className="career-index" aria-label="Jump to a career chapter" data-appear="fade">
                {profile.experience.map(job => <a key={job.year} href={`#role-${job.year}`} data-role-link={job.year} aria-label={`${job.year}: ${job.title}`}>{job.year}</a>)}
              </nav>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-appear="fade">Career details on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
            <div className="career-details">
              <ExperienceTimeline>{profile.experience.map((job, i) => <CareerRole key={job.title} job={job} index={i} />)}</ExperienceTimeline>
            </div>
          </div>
        </section>

        <section id="about" className="about section-space page-width" aria-labelledby="about-title" data-reveal>
          <div className="about-copy" data-appear-group>
            <p className="chapter-label folio-note" data-appear="fade">Background</p>
            <h2 id="about-title" data-appear="heading">A different<br />starting point.</h2>
          </div>
          <ol className="background-path" aria-label="Education and route into software" data-scroll-path="background" data-appear-group>
            {[...profile.education].reverse().map((entry) => (
              <li className="background-step" key={entry.qualification} data-appear="rise">
                <p className="background-period">{entry.period}</p>
                <div className="background-record">
                  <h3>{entry.subject}</h3>
                  <p className="background-award">{entry.award}</p>
                  <p className="background-institution">{entry.institution}</p>
                </div>
              </li>
            ))}
            <li className="background-step background-work" data-appear="rise">
              <p className="background-period"><time dateTime="2018-09">September 2018</time></p>
              <div className="background-record">
                <h3>Software Engineer</h3>
                <p className="background-award">Joined Relfor Labs</p>
                <a className="background-career" href="#role-2018">Follow my career <span aria-hidden="true">↗</span></a>
              </div>
            </li>
          </ol>
        </section>

        <ContactSection />
        <ParticleSignature name={profile.name} />
      </main>
      <PortfolioFooter />
    </>
  );
}
