import { COUNTS } from './site';

export const FAQS = [
  {
    q: 'Is this exercise API really free?',
    a: `The code is MIT licensed and free to self-host — no API key, no sign-up, no usage limits. It includes ${COUNTS.exercises} exercises. The exercise data and illustrations are provided by RepDB (repdb.co) under their free tier, which requires visible attribution.`,
  },
  {
    q: 'Do the exercises come with video?',
    a: `Not in this free tier — each of the ${COUNTS.exercises} exercises ships with illustrated start/peak poses (or a single pose for holds and stretches), step-by-step instructions and form cues. Real animations are a paid RepDB upgrade.`,
  },
  {
    q: 'Do I need an API key or a database?',
    a: 'No. The dataset is static JSON + WebP images served in-memory/from disk, so there is no database and no key.',
  },
  {
    q: 'Can I self-host the exercise API?',
    a: 'Yes — clone the repo and run it locally or deploy it anywhere that runs Node/Docker. Self-hosted instances have no rate limit. The public demo, if one is running, is capped at 4 requests per IP.',
  },
  {
    q: 'How do I download all the exercise data and images?',
    a: 'The full dataset is data/exercises.json in the repo, and every illustration ships in public/images/exercises/.',
  },
  {
    q: 'What can I build with it?',
    a: 'Workout apps, fitness trackers, personal-training tools, AI coaching agents, or any product that needs exercise names, instructions and muscle targeting.',
  },
];
