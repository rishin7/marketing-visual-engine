import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIAGNOSTIC_SCENARIOS } from '../src/data/diagnostics';
import { EXPLORER_METRICS } from '../src/data/explorer';
import { TERM_PLAYBOOKS } from '../src/data/playbooks';
import { CAUSE_EFFECT_QUIZZES } from '../src/data/quizzes';
import { SLIDERS } from '../src/data/simulator';
import { ALL_TERMS, TERM_BY_EXP_ID } from '../src/data/terms';
import { TRACKS } from '../src/data/tracks';
import { CHECK_FNS, MINI_CALCS } from '../src/lib/formulas';
import {
  DIAGNOSTIC_TRACK_IDS,
  buildLessonQuickCheck,
  generateDiagnosticQuestions,
  generateFormulaLabQuestions,
  generateTermMatchQuestions,
} from '../src/lib/quizGen';
import { getTrackTerms } from '../src/lib/search';

const html = readFileSync(resolve(process.cwd(), 'marketing_visual_engine.html'), 'utf8');

function extractOriginalTermNames(): string[] {
  const start = html.indexOf('const MARKETING_TERMS = ');
  const exprStart = start + 'const MARKETING_TERMS = '.length;
  let depth = 0;
  let inStr: string | null = null;
  let esc = false;
  let inLineC = false;
  let inBlockC = false;
  for (let i = exprStart; i < html.length; i++) {
    const c = html[i];
    const n = html[i + 1];
    if (inLineC) { if (c === '\n') inLineC = false; continue; }
    if (inBlockC) { if (c === '*' && n === '/') { inBlockC = false; i++; } continue; }
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (c === '\\') { esc = true; continue; }
      if (c === inStr) inStr = null;
      continue;
    }
    if (c === '/' && n === '/') { inLineC = true; i++; continue; }
    if (c === '/' && n === '*') { inBlockC = true; i++; continue; }
    if (c === '\'' || c === '"' || c === '`') { inStr = c; continue; }
    if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') depth--;
    else if (c === ';' && depth === 0) {
      // eslint-disable-next-line no-new-func
      const arr = new Function(`return (${html.slice(exprStart, i)});`)() as { term: string }[];
      return arr.map((x) => x.term);
    }
  }
  throw new Error('Could not parse MARKETING_TERMS');
}

describe('term library & quiz content integrity', () => {
  it('preserves all 87 original term names verbatim with zero duplicates', () => {
    const origNames = extractOriginalTermNames();
    expect(origNames.length).toBe(87);

    const coreNames = new Set(
      ALL_TERMS.filter((t) => t.origin === 'core-engine').map((t) => t.originalTermName ?? t.term),
    );
    const missing = origNames.filter((n) => !coreNames.has(n));
    expect(missing).toEqual([]);

    const ids = ALL_TERMS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has valid track, expId, calcId, relatedIds, and non-empty pedagogical fields on every term', () => {
    const validTracks = new Set(TRACKS.map((t) => t.id));
    const validExpIds = new Set(EXPLORER_METRICS.map((e) => e.id));
    const validCalcs = new Set(Object.keys(MINI_CALCS));
    const validTermIds = new Set(ALL_TERMS.map((t) => t.id));
    const validLevers = new Set(SLIDERS.map((s) => s.key));

    for (const sl of SLIDERS) {
      expect(validTermIds.has(sl.termId), `Slider ${sl.key} references missing termId ${sl.termId}`).toBe(true);
    }

    for (const t of ALL_TERMS) {
      expect(validTracks.has(t.trackId), `${t.id} invalid trackId ${t.trackId}`).toBe(true);
      for (const st of t.secondaryTrackIds ?? []) {
        expect(validTracks.has(st), `${t.id} invalid secondaryTrackId ${st}`).toBe(true);
      }
      if (t.expId) expect(validExpIds.has(t.expId), `${t.id} invalid expId ${t.expId}`).toBe(true);
      if (t.calcId) expect(validCalcs.has(t.calcId), `${t.id} invalid calcId ${t.calcId}`).toBe(true);
      if (t.simLever) expect(validLevers.has(t.simLever), `${t.id} invalid simLever ${t.simLever}`).toBe(true);
      for (const rel of t.relatedIds) {
        expect(validTermIds.has(rel), `${t.id} broken relatedId ${rel}`).toBe(true);
      }
      expect(t.plainSummary.trim().length, `${t.id} empty plainSummary`).toBeGreaterThan(8);
      expect(t.explanation.trim().length, `${t.id} empty explanation`).toBeGreaterThan(15);
      expect(t.whyItMatters.trim().length, `${t.id} empty whyItMatters`).toBeGreaterThan(8);
      expect(t.commonMistake.trim().length, `${t.id} empty commonMistake`).toBeGreaterThan(8);
      expect(t.example.scenario.trim().length, `${t.id} empty example.scenario`).toBeGreaterThan(5);
      expect(t.example.result.trim().length, `${t.id} empty example.result`).toBeGreaterThan(1);
      expect(t.ripples.length, `${t.id} missing ripples`).toBeGreaterThan(0);
    }
  });

  it('passes every machine-verified worked numeric example check', () => {
    let checked = 0;
    for (const t of ALL_TERMS) {
      if (t.example.check) {
        checked += 1;
        const { fn, inputs, expected, tolerance = 0.05 } = t.example.check;
        const helper = CHECK_FNS[fn];
        expect(helper, `${t.id} references unknown CHECK_FNS.${fn}`).toBeDefined();
        const actual = helper(inputs);
        expect(
          Math.abs(actual - expected),
          `${t.id} check ${fn}(${JSON.stringify(inputs)}) = ${actual}, expected ${expected}`,
        ).toBeLessThanOrEqual(tolerance);
      }
    }
    expect(checked).toBeGreaterThan(20);
  });

  it('validates unique mastery counting across cross-listed tracks', () => {
    const uniqueCount = new Set(ALL_TERMS.map((t) => t.id)).size;
    const sumAcrossTracks = TRACKS.reduce((sum, tr) => sum + getTrackTerms(ALL_TERMS, tr.id).length, 0);
    expect(sumAcrossTracks).toBeGreaterThan(uniqueCount); // cross-listing active!
    expect(uniqueCount).toBe(ALL_TERMS.length);
  });

  it('validates static quizzes and deterministic quiz generators', () => {
    const validTerms = new Set(ALL_TERMS.map((t) => t.id));
    expect(CAUSE_EFFECT_QUIZZES.length).toBeGreaterThanOrEqual(48);
    for (const q of CAUSE_EFFECT_QUIZZES) {
      expect(q.options.length).toBe(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      if (q.termId) expect(validTerms.has(q.termId), `${q.id} bad termId ${q.termId}`).toBe(true);
    }

    const qc = buildLessonQuickCheck(ALL_TERMS[0], ALL_TERMS);
    expect(qc.options.length).toBe(4);
    expect(new Set(qc.options).size).toBe(4);

    const tm = generateTermMatchQuestions(ALL_TERMS, 'all', 10, 42);
    expect(tm.length).toBe(10);

    const fl = generateFormulaLabQuestions('all', 10, 42);
    expect(fl.length).toBe(10);
    for (const item of fl) {
      expect(item.options.length).toBe(4);
      expect(item.correctIndex).toBeGreaterThanOrEqual(0);
      if (item.termId) expect(validTerms.has(item.termId), `Formula lab bad termId ${item.termId}`).toBe(true);
    }

    const dg = generateDiagnosticQuestions(DIAGNOSTIC_SCENARIOS, 5, 42);
    expect(dg.length).toBe(5);
    expect(DIAGNOSTIC_TRACK_IDS.has('brand-positioning')).toBe(false);
  });

  it('provides bespoke When Up & When Down check/action playbooks for every single term and explorer metric', () => {
    const validIds = new Set(ALL_TERMS.map((t) => t.id));
    const pbIds = Object.keys(TERM_PLAYBOOKS);
    const missing = ALL_TERMS.filter((t) => !TERM_PLAYBOOKS[t.id]).map((t) => t.id);
    const extras = pbIds.filter((id) => !validIds.has(id));
    expect(missing).toEqual([]);
    expect(extras).toEqual([]);

    for (const t of ALL_TERMS) {
      const pb = TERM_PLAYBOOKS[t.id];
      for (const side of ['whenUp', 'whenDown'] as const) {
        const list = pb[side];
        expect(list.checks.length, `${t.id}.${side}.checks < 2`).toBeGreaterThanOrEqual(2);
        expect(list.actions.length, `${t.id}.${side}.actions < 2`).toBeGreaterThanOrEqual(2);
        expect(new Set(list.checks).size, `${t.id}.${side}.checks dup`).toBe(list.checks.length);
        expect(new Set(list.actions).size, `${t.id}.${side}.actions dup`).toBe(list.actions.length);
        for (const item of [...list.checks, ...list.actions]) {
          expect(item.trim().length, `${t.id}.${side} short item`).toBeGreaterThan(10);
        }
      }
    }

    for (const em of EXPLORER_METRICS) {
      const linked = TERM_BY_EXP_ID[em.id];
      expect(linked, `Explorer metric ${em.id} missing linked term`).toBeDefined();
      expect(TERM_PLAYBOOKS[linked.id], `Explorer metric ${em.id} missing playbook`).toBeDefined();
    }
  });
});
