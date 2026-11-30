import { LineArrow } from '@/components/LineArrow';
import { portfolioPath } from '@/lib/portfolio-path';
import { homepageOpeningInit } from '@/lib/homepageOpening';
import styles from './page.module.css';
import { ContactSection } from '@/components/ContactSection';
import { DraftingMarks } from '@/components/DraftingMarks';
import { PortfolioFooter } from '@/components/PortfolioFooter';
import { ParticleSignature } from '@/components/ParticleSignature';
import { VerticalAtelier } from '@/components/VerticalAtelier';
import { Header } from '@/components/Header';
import { HeroPortrait } from '@/components/HeroPortrait';
import { PageMotion } from '@/components/PageMotion';
import { JourneyThread } from '@/components/JourneyThread';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { EngineeringFocus } from '@/components/EngineeringFocus';
import { profile } from '@/content/profile';

function CareerRole({ job, index }: { job: typeof profile.experience[number]; index: number }) {
  return (
    <li id={`role-${job.year}`} className={index === 0 ? 'current-role' : undefined}>
      {index === 0 && <p className="career-step" data-appear="copy" data-draft>Current role</p>}
      <span className="role-year" aria-hidden="true">
        <span className="role-year-label" data-appear="copy" data-draft>{job.year}</span>
      </span>
      <div className="career-chapter" data-career-copy data-appear-group>
        <h3 data-appear="heading" data-draft>{job.title}</h3>
        <p className="role-dates" data-appear="copy" data-draft>{job.from} - {job.to}</p>
        {job.story && <p className="role-story" data-appear="copy" data-draft>{job.story}</p>}
      </div>
    </li>
  );
}

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: homepageOpeningInit }} />
      <div className={styles.openingVeil} data-opening-veil aria-hidden="true">
        <span className={styles.openingBackdrop} data-opening-backdrop />
        <canvas className={styles.openingPulse} data-opening-pulse />
        <span className={styles.openingContactShadow} data-opening-shadow />
        <span className={styles.openingJet} data-opening-jet />
        <span className={styles.openingDot} data-opening-dot>
          <span className={styles.openingDropletSurface} data-opening-surface />
        </span>
      </div>
      <Header />
      <PageMotion />
      <main id="main" className={styles.page} tabIndex={-1}>
        <DraftingMarks />
        <JourneyThread />
        <section className="hero page-width" aria-labelledby="intro-title" data-angle-scene="opening">
          <div className="hero-identity" data-appear-group>
            <h1 id="intro-title" data-appear="heading" data-draft>{profile.name}</h1>
            <p className="hero-role" data-appear="fade" data-draft>{profile.role}<span className="hero-tenure">8+ years in software</span></p>
          </div>
          <div className="hero-copy" data-appear-group>
            <p className="hero-statement" data-appear="title" data-draft>
              <span>Engineering</span>{' '}
              <span className="hero-statement-middle">is how I see</span>{' '}
              <span className="hero-statement-world">
                the world.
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
            <p className="hero-description" data-appear="copy" data-appear-delay="180" data-draft>I build software and help teams decide what’s worth building and how to deliver it.</p>
            <div className="hero-actions" data-appear-group>
              {/* Lucide arrow-down-right / file-text; notices: public/lucide-license.txt. */}
              <a className="hero-action hero-action-experience" href="#workshop" data-appear="fade" data-draft>
                <span>Explore my world</span>
                <span className="hero-action-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 7 10 10" /><path d="M17 7v10H7" /></svg>
                </span>
              </a>
              <a className="hero-action hero-action-resume" href={portfolioPath('/resume')} data-appear="fade" data-draft>
                <svg className="hero-action-document" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="M16 13H8M16 17H8M10 9H8" /></svg>
                <span>View résumé</span>
              </a>
            </div>
            <p className="hero-location" data-appear="copy" data-appear-delay="360" data-draft>{profile.employer}<span aria-hidden="true"> / </span><span>{profile.location}</span></p>
          </div>
          <figure className="hero-portrait">
            <div className="portrait-art" data-appear="fade" data-appear-delay="120" data-draft>
              <div className="angle-frame portrait-frame" aria-hidden="true"><span /><span /><span /><span /></div>
              <span className="portrait-backdrop" aria-hidden="true" />
              <HeroPortrait />
            </div>
          </figure>
        </section>

        <VerticalAtelier />

        <section id="approach" className="section-space page-width" aria-labelledby="approach-title" data-reveal>
          <div className="perspective-intro" data-appear-group>
            <p className="chapter-label folio-note" data-appear="fade" data-draft>Approach</p>
            <h2 id="approach-title" data-appear="heading" data-draft>Start with <span>the problem.</span></h2>
            <p data-appear="copy" data-draft>I trace where work gets stuck and agree with the team on what needs to change.</p>
            <div className={styles.approachLinks} data-appear-group>
              <a className="perspective-career" href={portfolioPath('/work/internal-tools')} data-appear="fade" data-draft>Internal tools <span aria-hidden="true"><LineArrow /></span></a>
              <a className="perspective-career" href={portfolioPath('/notes')} data-appear="fade" data-draft>Notebook <span aria-hidden="true"><LineArrow /></span></a>
            </div>
          </div>
        </section>

        <section id="capabilities" className="capabilities section-space page-width" data-nav-section="approach" aria-labelledby="capabilities-title" data-reveal>
          <div className="section-intro" data-appear-group>
            <p className="chapter-label folio-note" data-appear="fade" data-draft>Engineering scope</p>
            <h2 id="capabilities-title" data-appear="heading" data-draft>Skills and tools.</h2>
          </div>
          <EngineeringFocus />
        </section>

        {/* Career Village stays off the homepage while its design is reworked. */}
        {/* <CareerVillage /> */}

        <section id="experience" className="experience section-space page-width" aria-labelledby="experience-title" data-reveal>
          <div className="section-intro career-intro" data-appear-group>
            <p className="chapter-label folio-note" data-appear="fade" data-draft>Experience</p>
            <h2 id="experience-title" data-appear="heading" data-draft>The scope grew.<br /><span className="accent-phrase">The engineer stayed.</span></h2>
            <p data-appear="copy" data-draft>Six roles, from Software Engineer in 2018 to Engineering Manager today.</p>
            <p data-appear="copy" data-draft>I stayed at Relfor Labs because each new role gave me a different kind of problem to solve.</p>
          </div>
          <div className="experience-layout">
            <div className="employer" data-appear-group>
              <p className="employer-note" data-appear="fade" data-draft>2018 to present</p>
              <h3 data-appear="heading" data-draft>{profile.employer}</h3>
              <p data-appear="copy" data-draft>Full-time</p>
              <p data-appear="copy" data-draft>{profile.location}</p>
              <div className="management-remit" data-appear-group>
                <h4 data-appear="heading" data-draft>Current responsibility</h4>
                <ul data-appear-group>{profile.managementScope.map(item => <li key={item} data-appear="copy" data-draft>{item}</li>)}</ul>
              </div>
              <nav className="career-index" aria-label="Jump to a career chapter" data-appear-group>
                {profile.experience.map(job => <a key={job.year} href={`#role-${job.year}`} data-role-link={job.year} aria-label={`${job.year}: ${job.title}`} data-appear="fade" data-draft>{job.year}</a>)}
              </nav>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-portfolio-event="linkedin_click" data-appear="fade" data-draft>Career details on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
            <div className="career-details">
              <ExperienceTimeline>{profile.experience.map((job, i) => <CareerRole key={job.title} job={job} index={i} />)}</ExperienceTimeline>
            </div>
          </div>
        </section>

        <section id="about" className="about section-space page-width" aria-labelledby="about-title" data-reveal>
          <div className="about-copy" data-appear-group>
            <p className="chapter-label folio-note" data-appear="fade" data-draft>Background</p>
            <h2 id="about-title" data-appear="heading" data-draft>A different<br />starting point.</h2>
            <p className={styles.backgroundContext} data-appear="copy" data-draft>I moved from mechanical engineering to software because I liked how quickly I could test an idea and build something people could use.</p>
          </div>
          <ol className="background-path" aria-label="Education and route into software" data-scroll-path="background" data-appear-group>
            {[...profile.education].reverse().map((entry) => (
              <li className="background-step" key={entry.qualification}>
                <p className="background-period" data-appear="copy" data-draft>{entry.period}</p>
                <div className="background-record" data-appear-group>
                  <h3 data-appear="heading" data-draft>{entry.subject}</h3>
                  <p className="background-award" data-appear="copy" data-draft>{entry.award}</p>
                  <p className="background-institution" data-appear="copy" data-draft>{entry.institution}</p>
                </div>
              </li>
            ))}
            <li className="background-step background-work">
              <p className="background-period" data-appear="copy" data-draft><time dateTime="2018-09">September 2018</time></p>
              <div className="background-record" data-appear-group>
                <h3 data-appear="heading" data-draft>Software Engineer</h3>
                <p className="background-award" data-appear="copy" data-draft>Joined Relfor Labs</p>
                <a className="background-career" href="#role-2018" data-appear="fade" data-draft>Follow my career <span aria-hidden="true"><LineArrow /></span></a>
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
