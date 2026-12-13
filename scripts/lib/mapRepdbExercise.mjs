// Pure mapper: RepDB free-tier exercise doc -> public camelCase Exercise.
// No I/O, no dependencies — safe to unit test in isolation.
//
// RepDB schema reference: https://github.com/RepDB/exercise-dataset
// Free tier has no video/animation — only start/peak (or main) static WebP
// illustrations, so this intentionally has no `videos`/`thumbnails` fields.

const str = (v) => (typeof v === 'string' ? v : '');
const arr = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string' && x.length) : []);
const snakeToSpace = (v) => str(v).replace(/_/g, ' ');

/** Rewrite a repo-relative `images/flat/<file>.webp` source path to the served public URL. */
function publicImagePath(sourcePath) {
  if (!sourcePath) return undefined;
  const file = sourcePath.split('/').pop();
  return `/images/exercises/${file}`;
}

function mapImages(images) {
  const flat = images?.flat ?? {};
  const out = {};
  if (flat.start) out.start = publicImagePath(flat.start);
  if (flat.peak) out.peak = publicImagePath(flat.peak);
  if (flat.main) out.main = publicImagePath(flat.main);
  return out;
}

/**
 * @param {object} doc source RepDB exercise record (from exercises.json)
 * @returns {object} public Exercise (camelCase)
 */
export function mapExercise(doc) {
  const primaryMuscles = arr(doc.primary_muscles);
  return {
    id: str(doc.id),
    name: str(doc.name_en),
    bodyPart: snakeToSpace(doc.body_part),
    target: snakeToSpace(primaryMuscles[0]),
    secondaryMuscles: arr(doc.secondary_muscles).map(snakeToSpace),
    equipment: doc.equipment ? snakeToSpace(doc.equipment) : '',
    difficulty: str(doc.difficulty),
    category: str(doc.category),
    mechanic: str(doc.mechanic),
    forceType: str(doc.force_type),
    compound: doc.mechanic === 'compound',
    unilateral: doc.is_unilateral === true,
    bodyweight: doc.is_bodyweight === true,
    met: typeof doc.met === 'number' ? doc.met : null,
    shortDescription: str(doc.description_en),
    steps: arr(doc.instructions_en),
    formCues: arr(doc.tips_en),
    commonMistakes: [],
    goals: arr(doc.goals),
    tags: arr(doc.tags),
    images: mapImages(doc.images),
  };
}
