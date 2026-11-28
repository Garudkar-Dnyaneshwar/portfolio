'use client';

import { LineArrow } from '@/components/LineArrow';
import { portfolioPath } from '@/lib/portfolio-path';
import { useEffect, useRef, useState } from 'react';
import type { VillageScene } from '@/lib/careerVillageScene';
import styles from './CareerVillage.module.css';

const chapters = [
  {
    id: 'education', title: 'Education', date: '2013–2018', href: '#about',
    exhibits: [
      ['Drafting sheet', 'I started with Mechanical Engineering and learned to communicate an idea through a drawing.'],
      ['Study notebooks', 'Advanced Computing at SunBeam gave me a way into software.'],
    ],
  },
  {
    id: 'first', title: 'First roles', date: '2018–2021', href: '#role-2018',
    exhibits: [
      ['First workstation', 'I joined Relfor Labs as a Software Engineer in September 2018.'],
      ['Work notes', 'In April 2019, I moved into product development as an Associate Product Developer.'],
    ],
  },
  {
    id: 'senior', title: 'Senior roles', date: '2021–2023', href: '#role-2021',
    exhibits: [
      ['Two screens', 'I progressed from Senior Software Engineer to Senior Product Developer.'],
      ['System sketch', 'I think through how a change moves from the interface through application logic to the data.'],
    ],
  },
  {
    id: 'lead', title: 'Lead & manager', date: '2023–present', href: '#role-2023',
    exhibits: [
      ['Request board', 'One clear record gives sales and development a shared view of the request, deadline and progress.'],
      ['Shared table', 'I coordinate development, design and support alongside sales and client conversations.'],
    ],
  },
];

const choices = [{ id: 'overview', title: 'Overview' }, ...chapters];

export function CareerVillage() {
  const host = useRef<HTMLDivElement>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const renderer = useRef<VillageScene | null>(null);
  const selected = useRef(-1);
  const [live, setLive] = useState(false);
  const [openHome, setOpenHome] = useState(-1);

  function select(index: number) {
    selected.current = index;
    setOpenHome(index);
    renderer.current?.lookAt(index);
  }

  useEffect(() => {
    const container = host.current;
    if (!container || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;
    let disposed = false;
    let scene: VillageScene | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void import('@/lib/careerVillageScene').then(({ createVillageScene }) => {
        if (disposed) return;
        scene = createVillageScene(container, selected.current, index => {
          const input = inputs.current[index + 1];
          if (input) input.checked = true;
          select(index);
        }, () => {
          scene?.dispose();
          renderer.current = null;
          setLive(false);
        });
        renderer.current = scene;
        setLive(true);
      }).catch(() => {
        if (!disposed) setLive(false);
      });
    }, { rootMargin: '160px 0px' });
    observer.observe(container);
    return () => {
      disposed = true;
      observer.disconnect();
      renderer.current = null;
      scene?.dispose();
    };
  }, []);

  return (
    <section id="career-village" className={styles.village} aria-labelledby="career-village-title">
      <header className={`page-width ${styles.intro}`}>
        <h2 id="career-village-title">Career village</h2>
      </header>
      <figure className={styles.view} aria-label="Four homes on a terraced Sahyadri hillside" data-live={live || undefined}>
        <img className={styles.poster} src={portfolioPath('/images/career-village.webp')} width={1536} height={1024} loading="lazy" decoding="async" alt="" />
        <div className={styles.canvas} ref={host} aria-hidden="true" />
        {live && openHome >= 0 && <figcaption className={styles.inside}>
          {chapters[openHome].title}
          <span>{chapters[openHome].date}</span>
        </figcaption>}
      </figure>
      <div className={`page-width ${styles.deck}`}>
        <fieldset className={styles.choices}>
          <legend className="sr-only">Explore the career village</legend>
          {choices.map(({ id, title }, index) => (
            <label key={id} className={styles.choice}>
              <input ref={input => { inputs.current[index] = input; }} type="radio" name="career-village-view"
                value={id} defaultChecked={index === 0} aria-controls={`village-${id}`} onChange={() => select(index - 1)} />
              <span>{title}</span>
            </label>
          ))}
        </fieldset>
        <div className={styles.details}>
          <p id="village-overview" data-village-panel="overview">
            {live ? 'Choose a home to open its doors and see what’s inside.' : 'Choose a home to see what’s inside.'}
          </p>
          {chapters.map(({ id, title, date, exhibits, href }) => (
            <div key={id} id={`village-${id}`} data-village-panel={id} className={styles.chapter}>
              <dl className={styles.exhibits}>
                {exhibits.map(([name, detail]) => <div key={name}>
                  <dt>{name}</dt>
                  <dd>{detail}</dd>
                </div>)}
              </dl>
              <span className={styles.date}>{date}</span>
              <a href={href} aria-label={`Read more about ${title.toLowerCase()}`}>Read the chapter <span aria-hidden="true"><LineArrow /></span></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
