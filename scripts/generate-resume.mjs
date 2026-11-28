import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { profile } from '../src/content/profile.ts';

// Node 22 supports stripping this content-only TypeScript module's types.
// A single content source keeps the website, résumé route and PDF aligned.
const result = spawnSync(process.env.PORTFOLIO_PYTHON ?? 'python3', [
  fileURLToPath(new URL('./generate-resume.py', import.meta.url)),
  fileURLToPath(new URL('../public/resume/dnyaneshwar-garudkar.pdf', import.meta.url)),
], { input: JSON.stringify(profile), encoding: 'utf8' });
if (result.error) throw result.error;
if (result.status !== 0) throw new Error(result.stderr || 'Résumé generation failed');
process.stdout.write(result.stdout);
