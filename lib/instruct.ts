import { REPO_URL, COUNTS } from './site';

// The copy-paste prompt that turns any coding agent into the installer.
export const INSTRUCT_PROMPT = `You are setting up a self-hosted exercise database API.

1. Clone the repo:
   git clone ${REPO_URL}
   cd exercisedb

2. Install and run the API locally:
   npm install && npm run dev
   # → API live at http://localhost:3000/api/v1/exercises

3. The full dataset is data/exercises.json — ${COUNTS.exercises} exercises, each with
   illustrated start/peak poses, step-by-step instructions, form cues and target
   muscles. Query it via GET /api/v1/exercises
   (filters: bodyPart, equipment, target, difficulty, search, limit, offset).

4. Exercise data and illustrations are by RepDB (repdb.co), used under their
   free-tier license (attribution required — see THIRD_PARTY_LICENSES/).`;
