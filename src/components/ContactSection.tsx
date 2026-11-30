import { portfolioPath } from '@/lib/portfolio-path';
import { profile } from '@/content/profile';
import styles from './ContactSection.module.css';

export function ContactSection() {
  return (
    <section id="contact" className="section-space" aria-labelledby="contact-title">
      <p className={`${styles.label} folio-note page-width`} data-appear="fade" data-draft>Contact</p>
      <div className={`${styles.layout} page-width`}>
        <div className={styles.context} data-appear-group>
          <div className={`angle-frame ${styles.closingFrame}`} aria-hidden="true"><span /><span /><span /><span /></div>
          <h2 id="contact-title" data-appear="heading" data-draft>What’s next?<br /><span>Let’s build it.</span></h2>
          <p className={styles.location} data-appear="copy" data-draft>
            {/* Lucide map-pin; license: public/lucide-license.txt. */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
            {profile.location}
          </p>
        </div>
        <div className={styles.panel} data-appear-group>
          <a className={styles.link} href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-portfolio-event="linkedin_click" data-appear="fade" data-draft>
            <span className={styles.title}>Connect on LinkedIn</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3" /><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" /></svg>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className={styles.link} href={portfolioPath('/resume')} data-appear="fade" data-draft>
            <span className={styles.title}>View résumé</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
          </a>
          <a className={styles.link} href={`mailto:${profile.email}`} data-appear="fade" data-draft>
            <span className={styles.copy}><span className={styles.title}>Email me</span><span className={styles.detail}>{profile.email}</span></span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
