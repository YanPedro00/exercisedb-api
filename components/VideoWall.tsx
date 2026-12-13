'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

export interface CardItem {
  id: string;
  slug: string;
  name: string;
  bodyPart: string;
  target: string;
  equipment: string;
  image?: string;
}

function Card({ item }: { item: CardItem }) {
  return (
    <Link href={`/exercise/${item.slug}`} className="card">
      <div className="media">{item.image ? <img src={item.image} alt={item.name} loading="lazy" /> : null}</div>
      <div className="cap">
        <div className="nm">{item.name}</div>
        <div className="mt">{item.bodyPart} · {item.target}</div>
      </div>
    </Link>
  );
}

export function VideoWall({ items }: { items: CardItem[] }) {
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const n = q.trim().toLowerCase();
    if (!n) return items;
    return items.filter(
      (i) =>
        i.name.toLowerCase().includes(n) ||
        i.bodyPart.toLowerCase().includes(n) ||
        i.target.toLowerCase().includes(n) ||
        i.equipment.toLowerCase().includes(n),
    );
  }, [q, items]);

  return (
    <div id="exercises" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2>Browse the exercises</h2>
            <p>{filtered.length} of {items.length} exercises · illustrated start/peak poses</p>
          </div>
          <span className="demo-pill">Live demo</span>
        </div>

        <div className="toolbar">
          <input
            className="input"
            placeholder="Search exercises, muscles, equipment…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <div className="grid">
          {filtered.slice(0, 120).map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
        {filtered.length > 120 ? (
          <p style={{ color: 'var(--faint)', marginTop: 18, textAlign: 'center' }}>
            Showing 120 of {filtered.length}. The full set of {items.length} is in the API and the dataset.
          </p>
        ) : null}
      </div>
    </div>
  );
}
