import type { ReactNode } from 'react';
import { portfolioPath } from '@/lib/portfolio-path';
import styles from './sketch.module.css';

type Choice = {
  value: string;
  label: string;
  result: ReactNode;
};

type SketchProps = {
  id: string;
  title: string;
  scenario: string;
  prompt: string;
  choices: [Choice, Choice];
  children: ReactNode;
  className: string;
  embedded?: boolean;
};

/** One paper insert per article. Native radios keep the sketch usable before hydration. */
export function NotebookSketch({ id, title, scenario, prompt, choices, children, className, embedded }: SketchProps) {
  const Heading = embedded ? 'h3' : 'h2';
  const heading = `${id}-title`;
  const description = embedded ? 'timeout' : `${id}-scenario`;

  return (
    <form className={`${styles.sketch} ${className}`} id={id} aria-labelledby={heading}
      data-embedded={embedded || undefined} data-appear={embedded ? 'fade' : undefined}>
      <Heading id={heading}>{title}</Heading>
      {!embedded && <p id={description}>{scenario}</p>}
      <svg className={styles.drawing} aria-hidden="true" viewBox="0 0 540 202" fill="none"
        stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
      <div role="radiogroup" aria-labelledby={heading} aria-describedby={description} className={styles.choices}>
        {choices.map(({ value, label }) => (
          <label key={value}><input type="radio" name={id} value={value} />{label}</label>
        ))}
      </div>
      <div className={styles.result} role="status" aria-atomic="true">
        <p className={styles.prompt}>{prompt}</p>
        <p className={styles.first}>{choices[0].result}</p>
        <p className={styles.second}>{choices[1].result}</p>
      </div>
      <div className={styles.actions}>
        <button type="reset">Reset sketch</button>
        {!embedded && <a href={portfolioPath('/notes#sketches')}>All sketches</a>}
      </div>
    </form>
  );
}
