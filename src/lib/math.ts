import type {
  ComputedMetrics,
  CurrencyCode,
  DiagnosticScenario,
  EffectiveSimState,
  SimState,
} from '../types';

/** Exact illustrative INR/USD rate preserved from marketing_visual_engine.html (not live FX). */
export const CURRENCY_RATE = 80;

export function safeDiv(num: number, den: number, fallback = 0): number {
  if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return fallback;
  const out = num / den;
  return Number.isFinite(out) ? out : fallback;
}

export function formatMoney(
  inrVal: number,
  currency: CurrencyCode,
  decimals = 0,
): string {
  const safeVal = Number.isFinite(inrVal) ? inrVal : 0;
  const val = currency === 'INR' ? safeVal : safeVal / CURRENCY_RATE;
  const symbol = currency === 'INR' ? '₹' : '$';
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  const absVal = Math.abs(val);
  const formatted = absVal.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${val < 0 ? '-' : ''}${symbol}${formatted}`;
}

export function formatCompactMoney(inrVal: number, currency: CurrencyCode): string {
  const safeVal = Number.isFinite(inrVal) ? inrVal : 0;
  const val = currency === 'INR' ? safeVal : safeVal / CURRENCY_RATE;
  const symbol = currency === 'INR' ? '₹' : '$';
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (currency === 'INR') {
    if (abs >= 1e7) return `${sign}${symbol}${(abs / 1e7).toFixed(2)}Cr`;
    if (abs >= 1e5) return `${sign}${symbol}${(abs / 1e5).toFixed(2)}L`;
    if (abs >= 1e3) return `${sign}${symbol}${(abs / 1e3).toFixed(1)}K`;
  } else {
    if (abs >= 1e6) return `${sign}${symbol}${(abs / 1e6).toFixed(2)}M`;
    if (abs >= 1e3) return `${sign}${symbol}${(abs / 1e3).toFixed(1)}K`;
  }
  return formatMoney(inrVal, currency, 0);
}

export function formatNum(num: number, currency: CurrencyCode = 'INR'): string {
  const safeNum = Number.isFinite(num) ? num : 0;
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  return Math.round(safeNum).toLocaleString(locale);
}

/**
 * Exact illustrative ad-fatigue model preserved from marketing_visual_engine.html.
 * Triggers when frequency > 3.5x.
 */
export function getEffectiveState(
  s: SimState,
  applyFatigue = true,
): EffectiveSimState {
  let effCpm = s.cpm;
  let effCtr = s.ctr;
  let fatigueActive = false;
  let cpmPenaltyPct = 0;
  let ctrPenaltyPct = 0;

  if (applyFatigue && s.freq > 3.5) {
    fatigueActive = true;
    const excess = s.freq - 3.5;
    cpmPenaltyPct = Math.min(120, Math.round(excess * 18));
    ctrPenaltyPct = Math.min(60, Math.round(excess * 11));
    effCpm = s.cpm * (1 + cpmPenaltyPct / 100);
    effCtr = Math.max(0.2, s.ctr * (1 - ctrPenaltyPct / 100));
  }
  return { ...s, effCpm, effCtr, fatigueActive, cpmPenaltyPct, ctrPenaltyPct };
}

/**
 * Exact funnel & unit-economics math preserved from marketing_visual_engine.html.
 */
export function computeMetrics(
  s: SimState,
  applyFatigue = true,
): ComputedMetrics {
  const e = getEffectiveState(s, applyFatigue);
  const impressions = safeDiv(e.spend, e.effCpm) * 1000;
  const reach = safeDiv(impressions, e.freq);
  const clicks = impressions * (e.effCtr / 100);
  const lpvs = clicks * (e.lpv / 100);
  const purchases = lpvs * (e.cvr / 100);
  const revenue = purchases * e.aov;
  const grossProfit = revenue * (e.margin / 100);
  const netProfit = grossProfit - e.spend;

  const cpc = safeDiv(e.spend, clicks);
  const costPerLpv = safeDiv(e.spend, lpvs);
  const cpa = safeDiv(e.spend, purchases);
  const roas = safeDiv(revenue, e.spend);
  const poas = safeDiv(grossProfit, e.spend);
  const breakEvenRoas = safeDiv(1, e.margin / 100);
  const ltv = e.aov * e.repeat * (e.margin / 100);
  const ltvCac = safeDiv(ltv, cpa);

  return {
    impressions,
    reach,
    clicks,
    lpvs,
    purchases,
    revenue,
    grossProfit,
    netProfit,
    cpc,
    costPerLpv,
    cpa,
    roas,
    poas,
    breakEvenRoas,
    ltv,
    ltvCac,
    effCpm: e.effCpm,
    effCtr: e.effCtr,
    fatigueActive: e.fatigueActive,
    cpmPenaltyPct: e.cpmPenaltyPct,
    ctrPenaltyPct: e.ctrPenaltyPct,
  };
}

/**
 * Exact threshold priority preserved from autoDiagnoseFromSimulator in marketing_visual_engine.html.
 */
export function autoDiagnoseFromSimulator(
  simState: SimState,
  applyFatigue: boolean,
  currency: CurrencyCode,
): { scenarioId: DiagnosticScenario['id']; note: string } {
  const m = computeMetrics(simState, applyFatigue);
  if (simState.freq > 3.5) {
    return {
      scenarioId: 'adDied',
      note: `Detected from Simulator: High Frequency (${simState.freq.toFixed(1)}x) triggering Ad Fatigue.`,
    };
  }
  if (m.effCtr >= 2.5 && (simState.lpv < 70 || simState.cvr < 1.5)) {
    return {
      scenarioId: 'clickNoBuy',
      note: `Detected from Simulator: Strong CTR (${m.effCtr.toFixed(1)}%) but weak LPV (${simState.lpv}%) / CVR (${simState.cvr}%).`,
    };
  }
  if (m.effCtr < 1.2) {
    return {
      scenarioId: 'noClicks',
      note: `Detected from Simulator: Low Effective CTR (${m.effCtr.toFixed(2)}%) starving traffic.`,
    };
  }
  if (m.effCpm > 400) {
    return {
      scenarioId: 'highCpm',
      note: `Detected from Simulator: Expensive CPM (${formatMoney(m.effCpm, currency)}).`,
    };
  }
  if (m.roas < m.breakEvenRoas) {
    return {
      scenarioId: 'lowRoas',
      note: `Detected from Simulator: ROAS (${m.roas.toFixed(2)}x) is below Break-Even (${m.breakEvenRoas.toFixed(2)}x).`,
    };
  }
  return {
    scenarioId: 'lowRoas',
    note: `Simulator looks healthy (${m.roas.toFixed(2)}x ROAS vs ${m.breakEvenRoas.toFixed(2)}x Break-Even)! Explore scaling checks below.`,
  };
}
