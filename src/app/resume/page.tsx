import { portfolioPath } from '@/lib/portfolio-path';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { profile } from '@/content/profile';

export const metadata: Metadata = { title: 'Resume' };

export default function Resume() {
  return (
    <>
      <div className="resume-navigation"><Header resume /></div>
      <main id="main" tabIndex={-1} className="resume page-width">
        <div className="resume-controls">
          <a className="text-link" href={portfolioPath('/')}>Back to portfolio</a>
          <a className="button" href={portfolioPath('/resume/dnyaneshwar-garudkar.pdf')} data-portfolio-event="resume_download" download>Download PDF</a>
        </div>
        <article className="resume-document" aria-label="Professional resume">
          <header className="resume-heading">
            <h1>{profile.name}</h1>
            <p className="resume-role">{profile.role}</p>
            <p className="resume-location">{profile.employer} / {profile.location}</p>
            <div className="resume-contact">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.linkedin} data-portfolio-event="linkedin_click">linkedin.com/in/dnyaneshwar-garudkar</a>
            </div>
          </header>
          <section className="resume-section" aria-labelledby="resume-profile"><h2 id="resume-profile">Profile</h2><div className="resume-section-body"><p>{profile.summary}</p></div></section>
          <section className="resume-section" aria-labelledby="resume-experience">
            <h2 id="resume-experience">Experience</h2>
            <div className="resume-section-body">
              <h3>{profile.employer}</h3>
              <p className="resume-tenure">{profile.experience[profile.experience.length - 1].from} - {profile.experience[0].to} · {profile.location}</p>
              <ol className="resume-experience-list">{profile.experience.map((job, index) => <li key={job.title} className={index === 0 ? 'resume-current-role' : undefined}><strong>{job.title}</strong><span>{job.from} - {job.to}</span></li>)}</ol>
            </div>
          </section>
          <section className="resume-section" aria-labelledby="resume-production">
            <h2 id="resume-production">Selected work</h2>
            <div className="resume-section-body"><ul className="resume-work-list">{[profile.frontendWork, { title: profile.appliedAIWork.resumeTitle, description: profile.appliedAIWork.resumeDescription }].map(example => <li key={example.title}><h3>{example.title}</h3><p>{example.description}</p></li>)}</ul></div>
          </section>
          <section className="resume-section" aria-labelledby="resume-skills"><h2 id="resume-skills">Expertise</h2><dl className="resume-section-body resume-skills">{profile.expertise.map((group) => <div key={group.label}><dt>{group.label}</dt><dd>{group.tools.join(' · ')}</dd></div>)}</dl></section>
          <section className="resume-section" aria-labelledby="resume-education"><h2 id="resume-education">Education</h2><div className="resume-section-body">{profile.education.map((entry) => <div className="resume-education" key={entry.qualification}><h3>{entry.subject}</h3><p className="resume-award">{entry.award}</p><p>{entry.institution}</p><p className="resume-period">{entry.period}</p></div>)}</div></section>
        </article>
      </main>
    </>
  );
}
