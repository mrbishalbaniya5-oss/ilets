import type { BandScore, IeltsSkill } from '@/types/ielts';

export const IELTS_BAND_STEPS: readonly BandScore[] = [
  1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9,
] as const;

export const IELTS_SKILL_TIMINGS_MINUTES: Record<IeltsSkill, number> = {
  listening: 32,
  reading: 60,
  writing: 60,
  speaking: 14,
};

/**
 * Official IELTS overall band rounding:
 * Averages ending in .25 round up to .5; averages ending in .75 round up to next whole band.
 */
export function roundIeltsBand(average: number): BandScore {
  const clamped = Math.max(0, Math.min(9, average));
  const rounded = Math.round(clamped * 2) / 2;
  return rounded as BandScore;
}
