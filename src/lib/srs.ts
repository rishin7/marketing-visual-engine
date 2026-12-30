import type { SrsRating, SrsState } from '../types';

export const DAY_MS = 24 * 60 * 60 * 1000;
export const TEN_MIN_MS = 10 * 60 * 1000;
export const DEFAULT_EASE = 2.5;
export const MIN_EASE = 1.3;

export function createInitialSrsState(now = Date.now()): SrsState {
  return {
    reps: 0,
    intervalDays: 0,
    ease: DEFAULT_EASE,
    lapses: 0,
    dueAt: now,
    lastReviewedAt: 0,
    status: 'new',
  };
}

export function reviewSrsCard(
  prev: SrsState | undefined,
  rating: SrsRating,
  now = Date.now(),
): SrsState {
  const current = prev ?? createInitialSrsState(now);
  let { reps, intervalDays, ease, lapses } = current;
  let dueAt = now;

  if (rating === 1) {
    // Again: reset streak, re-queue in ~10 minutes
    reps = 0;
    lapses += 1;
    intervalDays = 0;
    ease = Math.max(MIN_EASE, Number((ease - 0.2).toFixed(2)));
    dueAt = now + TEN_MIN_MS;
  } else if (rating === 2) {
    // Hard
    intervalDays = reps === 0 ? 1 : Math.max(1, Math.round(intervalDays * 1.2));
    ease = Math.max(MIN_EASE, Number((ease - 0.15).toFixed(2)));
    reps = Math.max(1, reps);
    dueAt = now + intervalDays * DAY_MS;
  } else if (rating === 3) {
    // Good
    if (reps === 0) intervalDays = 1;
    else if (reps === 1) intervalDays = 6;
    else intervalDays = Math.max(1, Math.round(intervalDays * ease));
    reps += 1;
    dueAt = now + intervalDays * DAY_MS;
  } else {
    // Easy
    if (reps === 0) intervalDays = 4;
    else intervalDays = Math.max(2, Math.round(intervalDays * ease * 1.3));
    ease = Number((ease + 0.15).toFixed(2));
    reps += 1;
    dueAt = now + intervalDays * DAY_MS;
  }

  const status =
    reps >= 2 && intervalDays >= 6
      ? 'mastered'
      : rating === 1
        ? 'learning'
        : 'reviewing';

  return {
    reps,
    intervalDays,
    ease,
    lapses,
    dueAt,
    lastReviewedAt: now,
    status,
  };
}

export function markTermMastered(prev: SrsState | undefined, now = Date.now()): SrsState {
  const ease = prev ? Math.max(MIN_EASE, prev.ease) : DEFAULT_EASE;
  return {
    reps: Math.max(2, prev?.reps ?? 0),
    intervalDays: Math.max(14, prev?.intervalDays ?? 0),
    ease,
    lapses: prev?.lapses ?? 0,
    dueAt: now + 14 * DAY_MS,
    lastReviewedAt: now,
    status: 'mastered',
  };
}

export function isDue(state: SrsState | undefined, now = Date.now()): boolean {
  if (!state || state.status === 'new') return false;
  return state.dueAt <= now;
}

export function formatIntervalLabel(rating: SrsRating, state: SrsState | undefined): string {
  const next = reviewSrsCard(state, rating, 0);
  if (next.intervalDays === 0) return '10m';
  if (next.intervalDays === 1) return '1d';
  if (next.intervalDays < 30) return `${next.intervalDays}d`;
  const months = (next.intervalDays / 30).toFixed(1).replace(/\.0$/, '');
  return `${months}mo`;
}

export function getDueQueue(
  termIds: string[],
  progress: Record<string, SrsState>,
  now = Date.now(),
): string[] {
  return termIds
    .filter((id) => isDue(progress[id], now))
    .sort((a, b) => (progress[a]?.dueAt ?? 0) - (progress[b]?.dueAt ?? 0));
}
