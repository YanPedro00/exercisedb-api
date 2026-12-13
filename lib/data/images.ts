import type { Exercise } from './types';

/** The single best representative image for a card/grid (peak pose preferred). */
export function primaryImage(ex: Exercise): string | undefined {
  return ex.images.peak ?? ex.images.main ?? ex.images.start;
}
