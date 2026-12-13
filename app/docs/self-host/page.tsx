import type { Metadata } from 'next';
import { REPO_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Self-hosting — Exercise API',
  description: 'Deploy your own exercise API with Docker or Node. No database, no API key.',
};

export default function SelfHost() {
  return (
    <>
      <h1>Self-hosting</h1>
      <p>There is no database and no API key. The dataset and every illustration ship as static files in the repo, so there&apos;s nothing to go down except this process.</p>

      <h2>Run with Docker</h2>
      <pre><code>{`git clone ${REPO_URL}
cd exercisedb
docker build -t exercisedb .
docker run -p 3000:3000 exercisedb`}</code></pre>

      <h2>Run locally with Node</h2>
      <pre><code>{`git clone ${REPO_URL}
cd exercisedb
npm install
npm run dev      # dev server on :3000
npm run build && npm start   # production`}</code></pre>

      <h2>Environment</h2>
      <ul>
        <li><code>DEMO_MODE</code> — set to <code>true</code> only for a public showcase to enable the 4-req/IP limit. Leave unset for unlimited.</li>
        <li><code>NEXT_PUBLIC_SITE_URL</code> — your canonical URL (used in metadata &amp; sitemap).</li>
        <li><code>UPSTASH_REDIS_REST_URL</code> / <code>UPSTASH_REDIS_REST_TOKEN</code> — optional, for durable cross-region demo rate limiting.</li>
      </ul>

      <h2>Updating the dataset</h2>
      <p>
        Exercise data and illustrations come from RepDB. To pull a newer release, replace{' '}
        <code>data/repdb-source/</code> with the new snapshot and re-run{' '}
        <code>npm run import:data</code>.
      </p>
    </>
  );
}
