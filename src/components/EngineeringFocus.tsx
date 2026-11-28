import { portfolioPath } from '@/lib/portfolio-path';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import { profile } from '@/content/profile';
import { technologyMarkGroups } from '@/content/technology-marks';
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
  Codex: 'codex.svg',
  Claude: 'claude.svg',
  Cursor: 'cursor.svg',
};

const monochromeMarks = new Set([
  'nextjs.svg', 'express.svg', 'mcp.svg', 'codex.svg', 'cursor.svg', 'openai.svg',
  'github.svg', 'linux.svg', 'motion.svg', 'radixui.svg', 'resend.svg', 'swr.svg',
  'threejs.svg', 'vercel.svg',
  'firebase-auth.svg', 'firebase-app-check.svg',
]);
const darkContrastMarks = new Set([
  'mysql.svg', 'redux.svg', 'dotnet.svg', 'ffmpeg.svg', 'java.svg', 'pwa.svg', 'recharts.svg', 'webgl.svg',
]);

function TechnologyMark({ file, name = '' }: { file: string; name?: string }) {
  const size = name || file === 'firebase.svg' ? 26 : 20;

  return (
    <Image
      className={styles.logo}
      data-monochrome={monochromeMarks.has(file) || undefined}
      data-lighten={darkContrastMarks.has(file) || undefined}
      src={portfolioPath(`/images/technology/${file}`)}
      alt={name}
      title={name || undefined}
      width={file === 'recharts.svg' ? 60 : size}
      height={size}
      unoptimized
    />
  );
}

/** Concrete professional scope; no employer architecture or proficiency scores. */
export function EngineeringFocus() {
  const layers = [
    { title: profile.engineeringFoundations.label, tools: profile.engineeringFoundations.tools, groups: technologyMarkGroups.foundations },
    { title: 'Full-stack development', tools: profile.softwareFoundation, groups: technologyMarkGroups.software },
    { title: 'Knowledge & integration', tools: ['Documents & images', 'Embeddings', 'Vector search', 'MCP tooling'], groups: technologyMarkGroups.integration },
    { title: 'AI-assisted engineering', tools: profile.aiDevelopmentTools, groups: technologyMarkGroups.ai, inlineMarks: true },
  ];

  return (
    <div className="engineering-focus">
      <dl className={styles.strata} data-scope-steps data-appear-group>
        {layers.map(({ title, tools, groups, inlineMarks }, index) => (
          <div className={styles.layer} key={title} data-scope-active={index === 0 || undefined} data-appear="copy">
            <dt>{title}</dt>
            <dd>
              {tools.map(tool => {
                const file = toolMarks[tool];
                return <span className={styles.tool} key={tool}>{file && <TechnologyMark file={file} />}{tool}</span>;
              })}
              <div className={styles.logoRows} data-inline={inlineMarks}>
                {groups.map(({ label, marks }) => (
                  <div className={styles.logoRow} key={label} role="group" aria-label={label}>
                    {marks.map(([name, file]) => <TechnologyMark key={name} name={name} file={file} />)}
                  </div>
                ))}
              </div>
            </dd>
          </div>
        ))}
      </dl>
      <p className={styles.reflection} data-skills-takeaway>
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
