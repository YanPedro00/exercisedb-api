import type { Metadata } from 'next';
import Link from 'next/link';
import { COUNTS, REPO_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Docs — Self-hosted Exercise API',
  description: `How to use the self-hosted exercise database: ${COUNTS.exercises} exercises, ${COUNTS.images} illustrations, a JSON API, and Docker/Node self-hosting.`,
};

export default function DocsHome() {
  return (
    <>
      <h1>Documentation</h1>
      <p>
        A self-hosted exercise database with <strong>{COUNTS.exercises} exercises</strong> and{' '}
        <strong>{COUNTS.images} illustrated poses</strong>. Every exercise ships with
        step-by-step instructions and form cues. Code is MIT licensed; exercise data and illustrations
        are by RepDB (repdb.co), used under their free-tier license (attribution required).
      </p>

      <h2>What you get</h2>
      <ul>
        <li>A JSON REST API — <Link href="/docs/api">API reference →</Link></li>
        <li>The full dataset as static JSON — <Link href="/docs/download">Download →</Link></li>
        <li>Self-host with Docker or Node — <Link href="/docs/self-host">Self-host →</Link></li>
        <li>Self-hosted illustrations — no third-party CDN dependency.</li>
      </ul>

      <h2>Quick start</h2>
      <pre><code>{`git clone ${REPO_URL}
cd exercisedb
npm install && npm run dev
# → http://localhost:3000/api/v1/exercises`}</code></pre>

      <h2>The demo vs. self-hosting</h2>
      <p>
        A public demo, if one is running, may be rate-limited to 4 requests per IP — a showcase, not a
        production backend. For unlimited use, clone or deploy your own instance (it needs no database
        or API key).
      </p>
    </>
  );
}
