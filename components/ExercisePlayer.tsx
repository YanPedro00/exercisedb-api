'use client';

import { useState } from 'react';
import type { ExerciseImages } from '@/lib/data/types';

interface Props {
  images: ExerciseImages;
  name: string;
}

export function ExercisePlayer({ images, name }: Props) {
  const hasBothPoses = !!images.start && !!images.peak;
  const [pose, setPose] = useState<'start' | 'peak'>('start');

  const src = hasBothPoses ? images[pose] : images.main ?? images.peak ?? images.start;

  return (
    <div>
      <div className="player">{src ? <img src={src} alt={name} /> : null}</div>
      {hasBothPoses ? (
        <div className="toggle" style={{ marginTop: 12 }} role="group" aria-label="Pose">
          <button className={pose === 'start' ? 'on' : ''} onClick={() => setPose('start')}>Start</button>
          <button className={pose === 'peak' ? 'on' : ''} onClick={() => setPose('peak')}>Peak</button>
        </div>
      ) : null}
    </div>
  );
}
