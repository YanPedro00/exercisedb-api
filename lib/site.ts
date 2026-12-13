import metaJson from '@/data/meta.json';
import type { Meta } from '@/lib/data/types';

const meta = metaJson as Meta;

// Canonical site URL. Override with NEXT_PUBLIC_SITE_URL once deployed.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '');

export const REPO_URL = 'https://github.com/buzops9/exercisedb';

export const COUNTS = meta.counts;

export const SITE_NAME = 'Exercise API';
export const TAGLINE = 'A self-hosted exercise API with illustrated start/peak poses for every move.';
export const DESCRIPTION = `Self-hosted exercise database & API: ${COUNTS.exercises} exercises with illustrated poses, form cues and step-by-step instructions. MIT licensed code; exercise data and illustrations by RepDB (repdb.co).`;
