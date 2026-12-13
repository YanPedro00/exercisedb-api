# Exercise API

**A self-hosted exercise database and REST API with illustrated start/peak poses for every move.**

708 exercises, 1,231 illustrations (512×512 WebP), plus step-by-step instructions, form cues, target
muscles and MET values for every exercise. No API key, no database, self-hostable with Docker or Node.

> **Exercise data and illustrations by [RepDB](https://repdb.co)**, used under their free-tier license.
> Attribution is required if you redistribute this project — see
> [`THIRD_PARTY_LICENSES/REPDB_ATTRIBUTION.md`](THIRD_PARTY_LICENSES/REPDB_ATTRIBUTION.md). The API code
> itself (this repo) is [MIT licensed](./LICENSE).

<p>
  <img alt="MIT License (code)" src="https://img.shields.io/badge/license-MIT%20(code)-brightgreen">
  <img alt="Exercises" src="https://img.shields.io/badge/exercises-708-blue">
  <img alt="Illustrations" src="https://img.shields.io/badge/illustrations-1231-orange">
  <img alt="No API key" src="https://img.shields.io/badge/API%20key-not%20required-brightgreen">
</p>

## Quick start

```bash
git clone https://github.com/buzops9/exercisedb
cd exercisedb
npm install && npm run dev
# API at http://localhost:3000/api/v1/exercises
```

## Set it up with an AI agent

Paste the following into Claude Code, Cursor, or any coding agent to have it perform the setup:

```text
You are setting up a self-hosted exercise database with illustrated poses.

1. Clone the repo:
   git clone https://github.com/buzops9/exercisedb
   cd exercisedb

2. Install and run the API locally:
   npm install && npm run dev
   # API live at http://localhost:3000/api/v1/exercises

3. The full dataset is data/exercises.json — 708 exercises, each with
   illustrated start/peak poses, step-by-step instructions, form cues and
   target muscles. Query it via GET /api/v1/exercises
   (filters: bodyPart, equipment, target, difficulty, search, limit, offset).
```

## API reference

Base URL `/api/v1`. Responses are JSON with a `{ success, count?, data }` envelope. No auth.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/exercises` | List and filter. Query: `bodyPart, equipment, target, difficulty, search, limit, offset` |
| GET | `/api/v1/exercises/:id` | One exercise by id |
| GET | `/api/v1/search?q=` | Search by name, target, muscle or tag |
| GET | `/api/v1/bodyparts` | Body-part facets with counts |
| GET | `/api/v1/equipment` | Equipment facets with counts |
| GET | `/api/v1/targets` | Target-muscle facets with counts |

```json
{
  "success": true,
  "count": 1,
  "data": [{
    "id": "bulgarian-split-squat",
    "name": "Bulgarian Split Squat",
    "bodyPart": "upper legs",
    "target": "gluteus maximus",
    "equipment": "dumbbell",
    "difficulty": "intermediate",
    "steps": ["…"],
    "formCues": ["Keep most of your weight on the front leg", "Track your front knee over your toes"],
    "commonMistakes": [],
    "images": {
      "start": "/images/exercises/bulgarian-split-squat-start.webp",
      "peak": "/images/exercises/bulgarian-split-squat-peak.webp"
    }
  }]
}
```

A machine-readable [`openapi.yaml`](./openapi.yaml) is included in the repository root.

## Ways to use it

**Clone it** — paste the agent prompt above, or follow the quick start.

**Host it yourself** — no database, no key:

```bash
docker build -t exercisedb .
docker run -p 3000:3000 exercisedb
```

**Download the data**

- Full dataset: [`data/exercises.json`](./data/exercises.json) (708 exercises)
- Per-exercise: `data/exercises/<id>.json` — by body part: `data/by-bodypart/<part>.json`
- Illustrations: `public/images/exercises/*.webp`

## Dataset

Each exercise includes: `name`, `bodyPart`, `target`, `secondaryMuscles`, `equipment`, `difficulty`,
`category`, `mechanic`, `forceType`, `compound`, `unilateral`, `bodyweight`, `met`, `shortDescription`,
`steps`, `formCues`, `goals`, `tags`, `images {start, peak}` or `images {main}`.

- 708 exercises across 9 body parts, 64 equipment types
- 1,231 illustrations — a start and a peak pose for most exercises, a single pose for stretches/holds
- Difficulty split: beginner, intermediate, advanced

The free RepDB tier is static illustrations only — no animation. Real animated demos are a paid RepDB
upgrade; see [repdb.co/pricing](https://repdb.co/pricing) if that's ever needed.

## Self-hosting notes

- No database. The dataset and every illustration are static files read in memory/from disk, so deploys
  cost nothing and nothing can go down except this process.
- `DEMO_MODE=true` enables a per-IP request limit for public demos; leave it unset for unlimited
  self-hosted use.
- To pull a newer RepDB release, replace `data/repdb-source/` with the new snapshot and re-run
  `npm run import:data`.

## License

API code is [MIT licensed](./LICENSE) and may be used freely in commercial and personal projects.
Exercise data and illustrations are by [RepDB](https://repdb.co), used under their free-tier license
(free for commercial in-app use, attribution required, no redistribution as a standalone dataset) — see
[`THIRD_PARTY_LICENSES/REPDB_LICENSE.md`](THIRD_PARTY_LICENSES/REPDB_LICENSE.md).

This repository started as a fork of
[amiinwani/free-exercise-db-with-videos](https://github.com/amiinwani/free-exercise-db-with-videos); its
original video-based dataset was replaced with RepDB's dataset after the original CDN-hosted videos
stopped resolving.

---

Keywords: exercise api, exercise database, workout api, fitness api, self-hosted exercise api, gym
exercises json, exercise illustrations.
