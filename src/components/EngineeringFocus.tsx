import { portfolioPath } from '@/lib/portfolio-path';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import { gradualMigrationNote, aiDevelopmentNote } from '@/content/engineering-notes';
import { profile } from '@/content/profile';
import styles from './EngineeringFocus.module.css';

const reflection = 'AI makes coding faster. What matters most is how you think through and solve the problem.';

const toolMarks: Partial<Record<string, string>> = {
  React: 'react.svg',
  Redux: 'redux.svg',
  'Next.js': 'nextjs.svg',
  'AngularJS 1.6': 'angularjs.svg',
  'Angular 2+': 'angular.svg',
  Konva: 'konva.png',
  'Node.js': 'nodejs.svg',
  'Express.js': 'express.svg',
  JavaScript: 'javascript.svg',
  'Python (proofs of concept)': 'python.svg',
  MySQL: 'mysql.svg',
  MongoDB: 'mongodb.svg',
  Firebase: 'firebase.svg',
  'MCP tooling': 'mcp.svg',
  OpenAI: 'openai.svg',
  Gemini: 'gemini.webp',
  Codex: 'codex.svg',
  Claude: 'claude.svg',
  Cursor: 'cursor.svg',
};

const monochromeMarks = new Set(['nextjs.svg', 'express.svg', 'mcp.svg', 'codex.svg', 'cursor.svg', 'openai.svg']);
const darkContrastMarks = new Set(['mysql.svg', 'redux.svg']);

function TechnologyMark({ file }: { file: string }) {
  return (
    <Image
      className={styles.logo}
      data-monochrome={monochromeMarks.has(file) || undefined}
      data-lighten={darkContrastMarks.has(file) || undefined}
      src={portfolioPath(`/images/technology/${file}`)}
      alt=""
      width={20}
      height={20}
      unoptimized
    />
  );
}

/** Concrete professional scope; no employer architecture or proficiency scores. */
export function EngineeringFocus() {
  const layers = [
    { title: profile.engineeringFoundations.label, tools: profile.engineeringFoundations.tools },
    {
      title: 'Full-stack development', tools: profile.softwareFoundation,
      work: 'I built a Konva image editor from scratch and moved Angular screens to React.',
      note: gradualMigrationNote, link: 'How I migrated one screen at a time',
    },
    { title: 'Applied AI & integration', tools: [...profile.aiProviders, 'Tool calling', 'Documents & images', 'Embeddings', 'Vector search', 'MCP tooling'],
      work: 'I built conversational chatbots end to end. I’ve also worked with Firebase-backed retrieval and vector search.',
    },
    {
      title: 'AI-assisted engineering', tools: profile.aiDevelopmentTools,
      note: aiDevelopmentNote, link: 'How I review an AI-generated draft',
    },
  ];

  return (
    <div className="engineering-focus">
      <dl className={styles.strata} data-scope-steps>
        {layers.map(({ title, tools, work, note, link }, index) => (
          <div className={styles.layer} key={title} data-scope-active={index === 0 || undefined} data-appear-group>
            <dt data-appear="heading" data-draft>{title}</dt>
            <dd data-appear-group>
              {work && <p className={styles.work} data-appear="copy" data-draft>{work}</p>}
              <div className={styles.tools} data-appear="copy" data-draft>
                {tools.map(tool => {
                  const file = toolMarks[tool];
                  return <span className={styles.tool} key={tool}>{file && <TechnologyMark file={file} />}{tool}</span>;
                })}
              </div>
              {note && <a className={styles.note} href={note.href} data-appear="fade" data-draft>{link}</a>}
            </dd>
          </div>
        ))}
      </dl>
      <p className={styles.reflection} data-skills-takeaway data-appear="fade" data-draft>
        <span className="sr-only">{reflection}</span>
        <span aria-hidden="true">
          {Array.from(reflection.matchAll(/\S+| /g), ({ 0: word, index = 0 }) => word === ' ' ? word : (
            <span key={index} className={styles.reflectionWord}>
              {Array.from(word, (letter, offset) => (
                <span key={offset} style={{ '--letter-progress': (index + offset + 1) / reflection.length } as CSSProperties}>
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}
