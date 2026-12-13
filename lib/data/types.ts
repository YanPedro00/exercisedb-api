export interface ExerciseImages {
  start?: string;
  peak?: string;
  main?: string;
}

export interface Exercise {
  id: string;
  name: string;
  bodyPart: string;
  target: string;
  secondaryMuscles: string[];
  equipment: string;
  difficulty: string;
  category: string;
  mechanic: string;
  forceType: string;
  compound: boolean;
  unilateral: boolean;
  bodyweight: boolean;
  met: number | null;
  shortDescription: string;
  steps: string[];
  formCues: string[];
  commonMistakes: string[];
  goals: string[];
  tags: string[];
  images: ExerciseImages;
}

export interface Meta {
  name: string;
  license: string;
  generatedAt: string;
  counts: { exercises: number; images: number };
  facets: { bodyParts: string[]; equipment: string[]; targets: string[]; difficulties: string[] };
}

export interface ExerciseFilter {
  bodyPart?: string;
  equipment?: string;
  target?: string;
  difficulty?: string;
  search?: string;
  limit?: number;
  offset?: number;
}
