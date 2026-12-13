import { portfolioPath } from '@/lib/portfolio-path';
import type { CSSProperties } from 'react';
import { footerImageNote } from '@/content/engineering-notes';
import { profile } from '@/content/profile';
import styles from './PortfolioFooter.module.css';

const rideLines = ['Outside work,', 'I’m happiest on two wheels.'];
const rideCaption = rideLines.join(' ');

const navigation = [
  { label: 'Approach', href: '#approach' },
  { label: 'Internal tools', href: '/work/internal-tools' },
  { label: 'My journey', href: '#one-line' },
  { label: 'Experience', href: '#experience' },
  { label: 'Notebook', href: '/notes' },
  { label: 'Résumé', href: '/resume' },
];

export function PortfolioFooter() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={`page-width ${styles.inner}`}>
        <nav className={styles.nav} aria-label="Footer navigation">
          <ul role="list">
            {navigation.map(({ label, href }) => (
              <li key={href}><a href={portfolioPath(href)} data-appear="fade" data-draft>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className={styles.social} data-appear-group>
          <a className={styles.craft} href={footerImageNote.href} data-appear="fade" data-draft>How I made the road</a>
          {/* LinkedIn and mail glyphs. See public/lucide-license.txt. */}
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-portfolio-event="linkedin_click" data-appear="fade" data-draft>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
              <path d="M2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
            </svg>
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={`mailto:${profile.email}`} data-appear="fade" data-draft>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            Email
          </a>
        </div>
      </div>
      <div className={styles.scenicPass}>
        <div className={styles.rideFrame} data-journey-ride-frame>
          <div className={`page-width ${styles.rideIntro}`}>
            <p className={styles.rideNote} data-journey-ride-note data-appear="fade" data-draft>
              <span className="sr-only">{rideCaption}</span>
              {rideLines.map((line, lineIndex) => {
                const offset = lineIndex === 0 ? 0 : rideLines[0].length + 1;
                return (
                  <span key={line} className={styles.rideLine} aria-hidden="true">
                    {lineIndex > 0 && ' '}
                    {Array.from(line, (letter, index) => letter === ' ' ? letter : (
                      <span
                        key={index}
                        className={styles.rideLetter}
                        style={{ '--ride-letter-progress': (offset + index + 1) / rideCaption.length } as CSSProperties}
                      >
                        {letter}
                      </span>
                    ))}
                  </span>
                );
              })}
            </p>
          </div>
          <div className={styles.landscape}>
            <img
              alt=""
              src={portfolioPath('/images/footer-sahyadri.webp')}
              width={4080}
              height={1360}
              loading="lazy"
              decoding="async"
              data-journey-landscape
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
