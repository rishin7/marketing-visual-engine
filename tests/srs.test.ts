import { describe, expect, it } from 'vitest';
import {
  DAY_MS,
  MIN_EASE,
  getDueQueue,
  markTermMastered,
  reviewSrsCard,
} from '../src/lib/srs';

describe('SM-2 spaced repetition engine', () => {
  it('progresses Good ratings through 1d -> 6d -> ease multiple and marks mastered', () => {
    const t0 = 1_700_000_000_000;
    const s1 = reviewSrsCard(undefined, 3, t0);
    expect(s1.reps).toBe(1);
    expect(s1.intervalDays).toBe(1);
    expect(s1.status).toBe('reviewing');
    expect(s1.dueAt).toBe(t0 + DAY_MS);

    const s2 = reviewSrsCard(s1, 3, t0 + DAY_MS);
    expect(s2.reps).toBe(2);
    expect(s2.intervalDays).toBe(6);
    expect(s2.status).toBe('mastered');

    const s3 = reviewSrsCard(s2, 3, s2.dueAt);
    expect(s3.intervalDays).toBe(15);
  });

  it('resets reps on Again and floors ease at 1.3', () => {
    let s = reviewSrsCard(undefined, 3, 0);
    for (let i = 0; i < 12; i++) {
      s = reviewSrsCard(s, 1, 0);
    }
    expect(s.reps).toBe(0);
    expect(s.intervalDays).toBe(0);
    expect(s.status).toBe('learning');
    expect(s.ease).toBe(MIN_EASE);
    expect(s.lapses).toBe(12);
  });

  it('sorts due queue oldest-due first and supports manual mastery', () => {
    const now = 10 * DAY_MS;
    const mastered = markTermMastered(undefined, now);
    expect(mastered.status).toBe('mastered');
    expect(mastered.dueAt).toBeGreaterThan(now);

    const progress = {
      a: { ...mastered, dueAt: now - 1000 },
      b: { ...mastered, dueAt: now - 5000 },
      c: { ...mastered, dueAt: now + 5000 },
    };
    expect(getDueQueue(['a', 'b', 'c'], progress, now)).toEqual(['b', 'a']);
  });
});
