import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIAGNOSTIC_SCENARIOS } from '../src/data/diagnostics';
import { DEP_EDGES, DEP_NODES, EXPLORER_METRICS } from '../src/data/explorer';
import { BASELINE, PRESETS, RIPPLE_RULES } from '../src/data/simulator';
import {
  CURRENCY_RATE,
  autoDiagnoseFromSimulator,
  computeMetrics,
  getEffectiveState,
  safeDiv,
} from '../src/lib/math';

const html = readFileSync(resolve(process.cwd(), 'marketing_visual_engine.html'), 'utf8');

function extractFromHtml<T>(name: string): T {
  const start = html.indexOf(`const ${name} = `);
  if (start < 0) throw new Error(`Missing ${name} in marketing_visual_engine.html`);
  const exprStart = start + `const ${name} = `.length;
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
    if (c === '{' || c === '[') depth++;
    else if (c === '}' || c === ']') depth--;
    else if (c === ';' && depth === 0) {
      const code = html.slice(exprStart, i);
      // eslint-disable-next-line no-new-func
      return new Function('BASELINE', `return (${code});`)(BASELINE) as T;
    }
  }
  throw new Error(`Unterminated ${name}`);
}

describe('simulator parity with marketing_visual_engine.html', () => {
  it('matches exact BASELINE, CURRENCY_RATE, and 5 PRESETS', () => {
    const origBase = extractFromHtml<typeof BASELINE>('BASELINE');
    const origPresets = extractFromHtml<Record<string, { values: typeof BASELINE }>>('PRESETS');
    expect(BASELINE).toEqual(origBase);
    expect(CURRENCY_RATE).toBe(80);
    expect(PRESETS.length).toBe(5);
    for (const p of PRESETS) {
      expect(p.values).toEqual(origPresets[p.id].values);
    }
  });

  it('handles division by zero safely without NaN or Infinity', () => {
    expect(safeDiv(100, 0)).toBe(0);
    expect(safeDiv(100, 0, -1)).toBe(-1);
    const zeroed = computeMetrics({ ...BASELINE, cpm: 0, ctr: 0, lpv: 0, cvr: 0, margin: 0, freq: 0 });
    for (const val of Object.values(zeroed)) {
      if (typeof val === 'number') {
        expect(Number.isFinite(val)).toBe(true);
      }
    }
  });

  it('matches fatigue penalty math verbatim above 3.5x frequency', () => {
    const noFatigue = getEffectiveState({ ...BASELINE, freq: 6.2 }, false);
    expect(noFatigue.fatigueActive).toBe(false);
    expect(noFatigue.effCpm).toBe(BASELINE.cpm);

    const fatigued = getEffectiveState({ ...BASELINE, cpm: 320, ctr: 1.5, freq: 6.2 }, true);
    expect(fatigued.fatigueActive).toBe(true);
    expect(fatigued.cpmPenaltyPct).toBe(Math.min(120, Math.round((6.2 - 3.5) * 18)));
    expect(fatigued.ctrPenaltyPct).toBe(Math.min(60, Math.round((6.2 - 3.5) * 11)));
    expect(fatigued.effCpm).toBeCloseTo(320 * (1 + fatigued.cpmPenaltyPct / 100), 6);
    expect(fatigued.effCtr).toBeCloseTo(Math.max(0.2, 1.5 * (1 - fatigued.ctrPenaltyPct / 100)), 6);
  });

  it('matches exact funnel calculations for baseline preset', () => {
    const m = computeMetrics(BASELINE, true);
    expect(m.impressions).toBeCloseTo(200000, 2);
    expect(m.reach).toBeCloseTo(200000 / 1.8, 2);
    expect(m.clicks).toBeCloseTo(4000, 2);
    expect(m.lpvs).toBeCloseTo(3400, 2);
    expect(m.purchases).toBeCloseTo(102, 2);
    expect(m.revenue).toBeCloseTo(255000, 2);
    expect(m.grossProfit).toBeCloseTo(153000, 2);
    expect(m.netProfit).toBeCloseTo(103000, 2);
    expect(m.roas).toBeCloseTo(5.1, 4);
    expect(m.poas).toBeCloseTo(3.06, 4);
    expect(m.breakEvenRoas).toBeCloseTo(1 / 0.6, 4);
    expect(m.ltv).toBeCloseTo(2500 * 1.8 * 0.6, 4);
  });

  it('matches all 16 DEP_NODES, 19 DEP_EDGES, 18 EXPLORER_METRICS, RIPPLE_RULES, and 7 DIAGNOSTIC_SCENARIOS', () => {
    const origNodes = extractFromHtml<typeof DEP_NODES>('DEP_NODES');
    const origEdges = extractFromHtml<typeof DEP_EDGES>('DEP_EDGES');
    const origExplorer = extractFromHtml<typeof EXPLORER_METRICS>('EXPLORER_METRICS');
    const origRipples = extractFromHtml<typeof RIPPLE_RULES>('RIPPLE_RULES');
    const origDiag = extractFromHtml<typeof DIAGNOSTIC_SCENARIOS>('DIAGNOSTIC_SCENARIOS');

    expect(DEP_NODES).toEqual(origNodes);
    expect(DEP_EDGES).toEqual(origEdges);
    expect(RIPPLE_RULES).toEqual(origRipples);
    expect(EXPLORER_METRICS.map((m) => [m.id, m.direction, m.simLever])).toEqual(
      origExplorer.map((m) => [m.id, m.direction, m.simLever]),
    );
    expect(DIAGNOSTIC_SCENARIOS.map((s) => [s.id, s.symptom, s.nodes.map((n) => n.status)])).toEqual(
      origDiag.map((s) => [s.id, s.symptom, s.nodes.map((n) => n.status)]),
    );
  });

  it('matches autoDiagnoseFromSimulator threshold priority order', () => {
    expect(autoDiagnoseFromSimulator({ ...BASELINE, freq: 4.0 }, true, 'INR').scenarioId).toBe('adDied');
    expect(autoDiagnoseFromSimulator({ ...BASELINE, ctr: 3.0, lpv: 60 }, true, 'INR').scenarioId).toBe('clickNoBuy');
    expect(autoDiagnoseFromSimulator({ ...BASELINE, ctr: 0.9 }, true, 'INR').scenarioId).toBe('noClicks');
    expect(autoDiagnoseFromSimulator({ ...BASELINE, cpm: 500 }, true, 'INR').scenarioId).toBe('highCpm');
    expect(autoDiagnoseFromSimulator({ ...BASELINE, cvr: 0.5, ctr: 2.0 }, true, 'INR').scenarioId).toBe('lowRoas');
  });
});
