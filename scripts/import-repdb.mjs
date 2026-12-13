#!/usr/bin/env node
/**
 * Imports the RepDB free-tier exercise dataset (vendored under
 * data/repdb-source/, see THIRD_PARTY_LICENSES/REPDB_LICENSE.md) into the
 * shapes the API + site read at runtime:
 *
 *   public/images/exercises/<file>.webp   self-hosted illustrations
 *   data/exercises.json                   full array
 *   data/exercises/<id>.json              one file per exercise
 *   data/by-bodypart/<part>.json          pre-split slices
 *   data/meta.json                        counts, facets, generatedAt, license
 *
 * Re-run after updating data/repdb-source/ (see RepDB's GitHub releases).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mapExercise } from './lib/mapRepdbExercise.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');
const SOURCE = path.join(DATA, 'repdb-source');
const PUBLIC_IMAGES = path.join(ROOT, 'public', 'images', 'exercises');

function writeJson(file, obj) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(obj, null, 2) + '\n');
}

function main() {
  const source = JSON.parse(fs.readFileSync(path.join(SOURCE, 'exercises.json'), 'utf8'));
  const docs = source.exercises ?? [];

  const exercises = [];
  const skipped = [];
  for (const doc of docs) {
    const ex = mapExercise(doc);
    if (!ex.id || !ex.name) {
      skipped.push({ id: doc.id, reason: 'missing id/name after mapping' });
      continue;
    }
    exercises.push(ex);
  }
  exercises.sort((a, b) => a.name.localeCompare(b.name));

  // Copy every referenced image from the vendored snapshot into public/.
  fs.rmSync(PUBLIC_IMAGES, { recursive: true, force: true });
  fs.mkdirSync(PUBLIC_IMAGES, { recursive: true });
  let imagesCopied = 0;
  const missingImages = [];
  for (const ex of exercises) {
    for (const publicPath of Object.values(ex.images)) {
      const file = publicPath.split('/').pop();
      const src = path.join(SOURCE, 'images', 'flat', file);
      const dest = path.join(PUBLIC_IMAGES, file);
      if (!fs.existsSync(src)) {
        missingImages.push(file);
        continue;
      }
      fs.copyFileSync(src, dest);
      imagesCopied++;
    }
  }

  // Clean + rewrite the data dir from scratch (idempotent regeneration),
  // but keep the vendored repdb-source/ snapshot untouched.
  fs.rmSync(path.join(DATA, 'exercises.json'), { force: true });
  fs.rmSync(path.join(DATA, 'exercises'), { recursive: true, force: true });
  fs.rmSync(path.join(DATA, 'by-bodypart'), { recursive: true, force: true });

  writeJson(path.join(DATA, 'exercises.json'), exercises);
  for (const ex of exercises) {
    writeJson(path.join(DATA, 'exercises', `${ex.id}.json`), ex);
  }

  const byPart = {};
  for (const ex of exercises) (byPart[ex.bodyPart] ||= []).push(ex);
  for (const [part, list] of Object.entries(byPart)) {
    writeJson(path.join(DATA, 'by-bodypart', `${part.replace(/\s+/g, '-')}.json`), list);
  }

  const uniq = (key) => [...new Set(exercises.map((e) => e[key]).filter(Boolean))].sort();

  const meta = {
    name: 'exercisedb',
    license: 'MIT (code) / RepDB free-tier (exercise data + images, attribution required)',
    generatedAt: new Date().toISOString(),
    counts: {
      exercises: exercises.length,
      images: imagesCopied,
    },
    facets: {
      bodyParts: uniq('bodyPart'),
      equipment: uniq('equipment'),
      targets: uniq('target'),
      difficulties: uniq('difficulty'),
    },
  };
  writeJson(path.join(DATA, 'meta.json'), meta);

  console.log(`✓ exercises: ${exercises.length} (skipped ${skipped.length})`);
  console.log(`✓ images copied: ${imagesCopied} (missing ${missingImages.length})`);
  console.log(`✓ bodyParts: ${meta.facets.bodyParts.length}, equipment: ${meta.facets.equipment.length}`);
  if (skipped.length) console.log('skipped:', skipped);
  if (missingImages.length) console.log('missing images:', missingImages.slice(0, 20));
}

main();
