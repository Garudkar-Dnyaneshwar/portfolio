'use client';

import { portfolioPath } from '@/lib/portfolio-path';
import { type CSSProperties, useEffect, useId, useRef } from 'react';
import styles from './ProductionAIWork.module.css';

const applications = [
  { verb: 'Read', title: 'Documents & images', detail: 'Extract and structure information.', thought: ['Unstructured in.', 'Useful context out.'], path: ['Documents & images', 'Extraction', 'Structured information'] },
  { verb: 'Find', title: 'Knowledge & answers', detail: 'Retrieve context. Ground the answer.', thought: ['The right context.', 'A grounded answer.'], path: ['Knowledge', 'Retrieval', 'Source context'] },
  { verb: 'Create', title: 'Content & visuals', detail: 'Generate copy and image assets.', thought: ['An idea takes', 'a useful form.'], path: ['Context', 'Generation', 'Copy & images'] },
  { verb: 'Act', title: 'Tools & workflows', detail: 'Connect models to business actions.', thought: ['Beyond a reply.', 'Into the workflow.'], path: ['A request', 'Tool calling', 'Business action'] },
] as const;

// Trace the visible paper, glass frame and plate edges in the original artwork.
// The complete image supplies the ribbon between the pieces once they align.
const informationPieces = [
  { name: 'base', edge: 'M508 865L579 845L844 890L1288 808L1386 843L824 957L508 876Z', x: '3%', y: '1%', turn: '-3deg', origin: '63% 87%' },
  { name: 'lower-paper', edge: 'M520 804L589 777L833 830L1280 755L1390 781L845 895L520 817Z', x: '-5%', y: '-1%', turn: '4deg', origin: '62% 81%' },
  { name: 'middle-glass', edge: 'M513 733L584 714L838 767L1275 696L1379 725L837 835L513 747Z', x: '2%', y: '-4%', turn: '-4deg', origin: '62% 75%' },
  { name: 'upper-paper', edge: 'M530 674L594 651L825 701L1278 641L1378 677L837 771L530 692Z', x: '4%', y: '-9%', turn: '3deg', origin: '62% 69%' },
  { name: 'upper-glass', edge: 'M534 612L1076 526L1372 610L1373 622L824 706L534 629Z', x: '4%', y: '-15%', turn: '-7deg', origin: '62% 60%' },
  { name: 'loose-sheet', edge: 'M64 394Q197 439 305 465Q383 509 421 536Q466 550 523 582Q382 622 254 650Q143 536 64 394Z', x: '-1%', y: '8%', turn: '11deg', origin: '19% 51%' },
  { name: 'curled-page', edge: 'M217 397Q311 381 359 348Q420 283 473 305Q537 314 601 388Q661 444 715 447Q658 497 635 571Q581 539 523 482Q426 391 345 416Q257 450 217 397Z', x: '10%', y: '-7%', turn: '-10deg', origin: '30% 43%' },
  { name: 'opening-page', edge: 'M67 220Q207 207 323 102Q410 209 508 164Q451 221 333 278L148 367Q112 273 67 220Z', x: '-1%', y: '-3%', turn: '-12deg', origin: '19% 24%' },
  { name: 'glass-frame', edge: 'M503 275L565 128L736 205L675 355Z', x: '15%', y: '-4%', turn: '16deg', origin: '40% 24%' },
] as const;

/** Readable native selection; artwork illustrates information becoming structure. */
export function ProductionAIWork({ summary }: { summary: string }) {
  const imageId = useId();
  const actionChoice = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function openLinkedExample() {
      if (window.location.hash === '#ai-tool-workflows' && actionChoice.current) actionChoice.current.checked = true;
    }
    openLinkedExample();
    window.addEventListener('hashchange', openLinkedExample);
    return () => window.removeEventListener('hashchange', openLinkedExample);
  }, []);
  return (
    <section id="ai-work" className={`${styles.case} section-space page-width`} aria-labelledby="production-work-title" data-nav-section="work">
      <div className={styles.opening}>
        <header className={styles.intro} data-appear-group>
          <p className="chapter-label folio-note" data-appear="fade">Applied AI</p>
          <h2 id="production-work-title" data-appear="heading">Models meet<br /><span>real work.</span></h2>
        </header>
        <div className={styles.art} aria-hidden="true" data-information-art>
          <svg viewBox="0 0 1536 1024" focusable="false">
            <defs>
              <image id={imageId} href={portfolioPath('/images/information-sculpture-v1.webp')} width="1536" height="1024" />
              {informationPieces.map(({ name, edge }) => <clipPath key={name} id={`${imageId}-${name}`}><path d={edge} /></clipPath>)}
            </defs>
            <g className={styles.pieces}>
              {informationPieces.map(({ name, x, y, turn, origin }) => (
                <g className={styles.piece} key={name} data-information-piece={name}
                  style={{ '--piece-x': x, '--piece-y': y, '--piece-turn': turn, transformOrigin: origin } as CSSProperties}>
                  <use href={`#${imageId}`} clipPath={`url(#${imageId}-${name})`} />
                </g>
              ))}
            </g>
            <use className={styles.assembled} href={`#${imageId}`} data-information-assembled />
          </svg>
        </div>
      </div>
      <fieldset id="ai-tool-workflows" className={styles.spread} data-appear="fade">
        <legend className="sr-only">Explore AI application areas</legend>
        <div className={styles.choices}>
          {applications.map((application, index) => <label key={application.verb} className={styles.choice}>
            <input type="radio" name="ai-area" value={application.verb.toLowerCase()} defaultChecked={index === 0} ref={application.verb === 'Act' ? actionChoice : undefined} aria-controls={`ai-${application.verb.toLowerCase()}-panel`} />
            <span>{application.verb}<span aria-hidden="true">↗</span></span>
            <small>{application.title}</small>
          </label>)}
        </div>
        <div className={styles.panels}>
          {applications.map(application => <div className={styles.panel} data-area={application.verb.toLowerCase()} id={`ai-${application.verb.toLowerCase()}-panel`} key={application.verb}>
            <div className={styles.panelCopy}>
              <h3>{application.thought.map(line => <span key={line}>{line}</span>)}</h3>
              <p>{application.detail}</p>
            </div>
            <ol className={styles.path} aria-label={`${application.title}: application flow`}>{application.path.map(step => <li key={step}>{step}</li>)}</ol>
          </div>)}
        </div>
      </fieldset>
      <p className={styles.examples} data-appear="fade">{summary}</p>
    </section>
  );
}
