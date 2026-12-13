import { test } from 'node:test';
import assert from 'node:assert/strict';
// @ts-expect-error - importing plain .mjs mapper (no type declarations needed)
import { mapExercise } from '../../scripts/lib/mapRepdbExercise.mjs';

const SOURCE_DOC = {
  id: 'bulgarian-split-squat',
  name_en: 'Bulgarian Split Squat',
  name_de: 'Bulgarischer Split Squat',
  description_en: 'A single-leg squat with the rear foot elevated behind you.',
  category: 'strength',
  force_type: 'push',
  mechanic: 'compound',
  difficulty: 'intermediate',
  body_part: 'upper_legs',
  primary_muscles: ['quadriceps'],
  secondary_muscles: ['gluteus_maximus', 'hamstrings'],
  equipment: 'dumbbell',
  goals: ['hypertrophy', 'strength'],
  tags: ['knee_safe'],
  is_unilateral: true,
  is_bodyweight: false,
  met: 6,
  instructions_en: ['Elevate the rear foot behind you.', 'Lower until the front thigh is parallel.'],
  tips_en: ['Keep the front shin vertical.'],
  images: {
    flat: {
      start: 'images/flat/bulgarian-split-squat-start.webp',
      peak: 'images/flat/bulgarian-split-squat-peak.webp',
    },
  },
};

test('maps RepDB doc to camelCase public schema', () => {
  const ex = mapExercise(SOURCE_DOC);
  assert.equal(ex.id, 'bulgarian-split-squat');
  assert.equal(ex.name, 'Bulgarian Split Squat');
  assert.equal(ex.bodyPart, 'upper legs');
  assert.equal(ex.target, 'quadriceps');
  assert.deepEqual(ex.secondaryMuscles, ['gluteus maximus', 'hamstrings']);
  assert.equal(ex.equipment, 'dumbbell');
  assert.equal(ex.compound, true);
  assert.equal(ex.unilateral, true);
  assert.equal(ex.bodyweight, false);
  assert.equal(ex.met, 6);
  assert.deepEqual(ex.steps, ['Elevate the rear foot behind you.', 'Lower until the front thigh is parallel.']);
  assert.deepEqual(ex.formCues, ['Keep the front shin vertical.']);
  assert.deepEqual(ex.commonMistakes, []);
});

test('rewrites repo-relative image paths to public URLs', () => {
  const ex = mapExercise(SOURCE_DOC);
  assert.equal(ex.images.start, '/images/exercises/bulgarian-split-squat-start.webp');
  assert.equal(ex.images.peak, '/images/exercises/bulgarian-split-squat-peak.webp');
  assert.equal(ex.images.main, undefined);
});

test('handles a single-pose (main) exercise', () => {
  const ex = mapExercise({ ...SOURCE_DOC, images: { flat: { main: 'images/flat/90-90-hold-main.webp' } } });
  assert.equal(ex.images.main, '/images/exercises/90-90-hold-main.webp');
  assert.equal(ex.images.start, undefined);
  assert.equal(ex.images.peak, undefined);
});

test('treats bodyweight exercises with no equipment field as empty string', () => {
  const ex = mapExercise({ ...SOURCE_DOC, equipment: undefined, is_bodyweight: true });
  assert.equal(ex.equipment, '');
  assert.equal(ex.bodyweight, true);
});

test('falls back to empty target when primary_muscles is missing', () => {
  const ex = mapExercise({ ...SOURCE_DOC, primary_muscles: undefined });
  assert.equal(ex.target, '');
});
