import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(readFileSync(join(root, 'docs/design/frozen-baseline.manifest.json'), 'utf8'));
const scopes = ['assets', 'public', 'scripts', 'src'];
const configuration = ['.gitignore', '.nvmrc', 'next.config.ts', 'package-lock.json', 'package.json', 'tsconfig.json'];

function filesWithin(directory) {
  return readdirSync(join(root, directory), { withFileTypes: true }).flatMap(entry => {
    if (entry.name === '.DS_Store' && entry.isFile()) return [];
    const path = `${directory}/${entry.name}`;
    if (entry.isSymbolicLink()) throw new Error(`Unexpected symlink in frozen source: ${path}`);
    if (entry.isDirectory()) return filesWithin(path);
    return entry.isFile() ? [path] : [];
  });
}

const current = new Set([...configuration, ...scopes.flatMap(filesWithin)]);
const expected = manifest.files;
const differences = [];
const latest = manifest.amendments.at(-1);
if (manifest.revision !== latest.revision) {
  differences.push(`REVISION expected ${latest.revision} from the latest amendment, received ${manifest.revision}`);
}
const requiredNode = readFileSync(join(root, '.nvmrc'), 'utf8').trim().replace(/^v/, '');
if (process.versions.node !== requiredNode) {
  differences.push(`RUNTIME expected Node ${requiredNode}, received ${process.versions.node}; run nvm use`);
}

for (const path of current) {
  if (!Object.hasOwn(expected, path)) {
    differences.push(`ADDED ${path}`);
    continue;
  }
  const digest = createHash('sha256').update(readFileSync(join(root, path))).digest('hex');
  if (digest !== expected[path]) differences.push(`CHANGED ${path}`);
}
for (const path of Object.keys(expected)) {
  if (!current.has(path)) differences.push(`MISSING ${path}`);
}

if (differences.length) {
  console.error(`Frozen baseline differs:\n${differences.sort().join('\n')}`);
  console.error('Review the requested change and its verification before updating the freeze record.');
  process.exitCode = 1;
} else {
  console.log(`Frozen baseline verified: ${current.size} source, configuration and runtime asset files.`);
}
