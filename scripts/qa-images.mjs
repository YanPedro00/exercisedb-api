#!/usr/bin/env node
/**
 * Sanity check: every image path referenced in data/exercises.json exists as
 * a real, non-empty file under public/. Self-hosted images can't 401 like
 * the old CDN-hosted ones did, but a bad import script could still produce
 * dangling references — this catches that.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const exercises = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'exercises.json'), 'utf8'));

let checked = 0;
const problems = [];
for (const ex of exercises) {
  for (const [pose, publicPath] of Object.entries(ex.images ?? {})) {
    checked++;
    const file = path.join(ROOT, 'public', publicPath);
    if (!fs.existsSync(file)) {
      problems.push(`${ex.id} ${pose}: missing ${publicPath}`);
      continue;
    }
    if (fs.statSync(file).size === 0) problems.push(`${ex.id} ${pose}: empty file ${publicPath}`);
  }
}

console.log(`✓ ${checked} image references checked across ${exercises.length} exercises · ${problems.length} problems`);
if (problems.length) {
  console.log(problems.slice(0, 20).join('\n'));
  process.exit(1);
}
