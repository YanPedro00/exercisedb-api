import type { Metadata } from 'next';
import { REPO_URL, COUNTS } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Download the data — Exercise API',
  description: 'Download the full exercise dataset as JSON, with every illustration bundled in the repo.',
};

const RAW = `${REPO_URL}/blob/main/data`;

export default function Download() {
  return (
    <>
      <h1>Download the data</h1>
      <p>Everything is plain files in the repo — no signup, no key.</p>

      <h2>The dataset (JSON)</h2>
      <ul>
        <li><a href={`${RAW}/exercises.json`} target="_blank" rel="noreferrer"><code>data/exercises.json</code></a> — all {COUNTS.exercises} exercises in one array</li>
        <li><code>data/exercises/&lt;id&gt;.json</code> — one file per exercise</li>
        <li><code>data/by-bodypart/&lt;part&gt;.json</code> — pre-split by body part</li>
        <li><code>data/meta.json</code> — counts &amp; facet lists</li>
      </ul>

      <h2>Illustrations</h2>
      <p>
        All {COUNTS.images} illustrations ship in <code>public/images/exercises/</code> and are served
        directly by this app — no third-party CDN dependency. Exercise data and illustrations are by{' '}
        <a href="https://repdb.co" target="_blank" rel="noreferrer">RepDB (repdb.co)</a>, used under their
        free-tier license — keep the attribution if you redistribute this project.
      </p>

      <h2>Fetch from the API instead</h2>
      <pre><code>curl https://your-instance/api/v1/exercises &gt; exercises.json</code></pre>
    </>
  );
}
