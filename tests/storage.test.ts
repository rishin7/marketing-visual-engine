import { describe, expect, it } from 'vitest';
import {
  bumpDailyActivity,
  createDefaultLearnerState,
  exportLearnerJson,
  mergeLearnerStates,
  parseImportedBackup,
} from '../src/lib/storage';
import { markTermMastered } from '../src/lib/srs';

describe('storage validation, backup round-trip, and streaks', () => {
  it('round-trips exported JSON cleanly', () => {
    const s = createDefaultLearnerState(1000);
    s.profile.name = 'Rishin';
    s.profile.theme = 'dark';
    s.bookmarks = ['roas', 'cpm'];
    s.notes = { roas: 'Check break-even first' };
    s.progress = { roas: markTermMastered(undefined, 2000) };

    const json = exportLearnerJson(s);
    const parsed = parseImportedBackup(json);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state.profile.name).toBe('Rishin');
      expect(parsed.state.profile.theme).toBe('dark');
      expect(parsed.state.bookmarks).toEqual(['roas', 'cpm']);
      expect(parsed.state.notes.roas).toBe('Check break-even first');
      expect(parsed.state.progress.roas.status).toBe('mastered');
    }

    const legacy = JSON.parse(json);
    delete legacy.profile.theme;
    const legacyParsed = parseImportedBackup(JSON.stringify(legacy));
    expect(legacyParsed.ok).toBe(true);
    if (legacyParsed.ok) {
      expect(legacyParsed.state.profile.theme).toBe('light');
    }
  });

  it('rejects corrupted JSON and unsupported schema versions gracefully', () => {
    const badJson = parseImportedBackup('{not-valid');
    expect(badJson.ok).toBe(false);

    const badVer = parseImportedBackup(JSON.stringify({ schemaVersion: 99, profile: {} }));
    expect(badVer.ok).toBe(false);
    if (!badVer.ok) expect(badVer.error).toContain('Unsupported backup version');

    const badObj = parseImportedBackup('[]');
    expect(badObj.ok).toBe(false);
  });

  it('increments streak on consecutive days and resets after gap', () => {
    const s0 = createDefaultLearnerState(0);
    const d1 = bumpDailyActivity(s0, { learned: 1 }, '2026-12-28');
    expect(d1.streak.current).toBe(1);
    const d2 = bumpDailyActivity(d1, { reviewed: 2 }, '2026-12-29');
    expect(d2.streak.current).toBe(2);
    expect(d2.streak.longest).toBe(2);
    const sameDay = bumpDailyActivity(d2, { reviewed: 1 }, '2026-12-29');
    expect(sameDay.streak.current).toBe(2);
    expect(sameDay.dailyLog['2026-12-29'].reviewed).toBe(3);
    const afterGap = bumpDailyActivity(sameDay, { learned: 1 }, '2026-12-31');
    expect(afterGap.streak.current).toBe(1);
    expect(afterGap.streak.longest).toBe(2);
  });

  it('merges backups without losing newer progress or bookmarks', () => {
    const base = createDefaultLearnerState(0);
    base.bookmarks = ['roas'];
    base.progress.roas = markTermMastered(undefined, 5000);
    const inc = createDefaultLearnerState(0);
    inc.bookmarks = ['cpm', 'roas'];
    inc.progress.roas = markTermMastered(undefined, 1000);
    inc.progress.cpm = markTermMastered(undefined, 3000);

    const merged = mergeLearnerStates(base, inc);
    expect(merged.bookmarks.sort()).toEqual(['cpm', 'roas']);
    expect(merged.progress.roas.lastReviewedAt).toBe(5000);
    expect(merged.progress.cpm.status).toBe('mastered');
  });
});
