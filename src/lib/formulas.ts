import type { CalcDefinition } from '../types';
import { safeDiv } from './math';

/**
 * Named pure math verification functions referenced by TermRecord.example.check.
 * Keeps worked numeric examples strictly verified by unit tests.
 */
export const CHECK_FNS: Record<string, (inputs: Record<string, number>) => number> = {
  cpm: (i) => safeDiv(i.spend, i.impressions) * 1000,
  cpc: (i) => safeDiv(i.spend, i.clicks),
  ctr: (i) => safeDiv(i.clicks, i.impressions) * 100,
  cpa: (i) => safeDiv(i.spend, i.conversions),
  cpl: (i) => safeDiv(i.spend, i.leads),
  cpi: (i) => safeDiv(i.spend, i.installs),
  cpv: (i) => safeDiv(i.spend, i.views),
  roas: (i) => safeDiv(i.revenue, i.spend),
  poas: (i) => safeDiv(i.grossProfit, i.spend),
  mer: (i) => safeDiv(i.totalRevenue, i.totalSpend),
  reach: (i) => safeDiv(i.impressions, i.frequency),
  frequency: (i) => safeDiv(i.impressions, i.reach),
  impressions: (i) => i.reach * i.frequency,
  adRank: (i) => i.bid * i.qualityScore,
  ratioPct: (i) => safeDiv(i.part, i.whole) * 100,
  breakEvenRoas: (i) => safeDiv(1, i.marginPct / 100),
  grossProfit: (i) => i.revenue * (i.marginPct / 100),
  netProfit: (i) => i.revenue * (i.marginPct / 100) - i.spend,
  aov: (i) => safeDiv(i.revenue, i.orders),
  ltvEcommerce: (i) => i.aov * i.repeatOrders * (i.marginPct / 100),
  ltvSaas: (i) => safeDiv(i.arpu * (i.marginPct / 100), i.churnPct / 100),
  lifespanMonths: (i) => safeDiv(1, i.churnPct / 100),
  ltvCac: (i) => safeDiv(i.ltv, i.cac),
  paybackMonths: (i) => safeDiv(i.cac, i.monthlyGrossProfit),
  netMarginPct: (i) => safeDiv(i.revenue - i.variableCosts, i.revenue) * 100,
  churnPct: (i) => safeDiv(i.lost, i.start) * 100,
  retentionPct: (i) => safeDiv(i.end - i.newAdded, i.start) * 100,
  nps: (i) => i.promotersPct - i.detractorsPct,
  sov: (i) => safeDiv(i.brandSpend, i.categorySpend) * 100,
  kFactor: (i) => i.invitesPerUser * (i.inviteCvrPct / 100),
  engagementRate: (i) => safeDiv(i.engagements, i.denominator) * 100,
  ctor: (i) => safeDiv(i.clicks, i.opens) * 100,
  pipelineCoverage: (i) => safeDiv(i.openPipeline, i.quota),
  pipelineVelocity: (i) => safeDiv(i.opps * i.acv * (i.winRatePct / 100), i.cycleDays),
  nrr: (i) => safeDiv(i.startMrr + i.expansion - i.contraction - i.churn, i.startMrr) * 100,
  grr: (i) => safeDiv(i.startMrr - i.contraction - i.churn, i.startMrr) * 100,
  arrFromMrr: (i) => i.mrr * 12,
  arpu: (i) => safeDiv(i.mrr, i.customers),
  priceElasticity: (i) => safeDiv(i.pctChangeQty, i.pctChangePrice),
  grp: (i) => i.reachPct * i.frequency,
  shareOfShelf: (i) => safeDiv(i.brandFacings, i.totalFacings) * 100,
  ruleOf40: (i) => i.growthPct + i.profitMarginPct,
  diff: (i) => i.a - i.b,
  abandonmentRate: (i) => (1 - safeDiv(i.completed, i.started)) * 100,
  bouncePct: (i) => safeDiv(i.singlePage, i.totalSessions) * 100,
  cpcFromCpmCtr: (i) => safeDiv(i.cpm, 1000 * (i.ctrPct / 100)),
  roasFromAovCpa: (i) => safeDiv(i.aov, i.cpa),
};

/**
 * 15 interactive inline mini-calculators attached to core quantitative Term Lessons.
 */
export const MINI_CALCS: Record<string, CalcDefinition> = {
  roas: {
    id: 'roas',
    title: 'ROAS Calculator',
    formulaText: 'Revenue ÷ Ad Spend',
    termId: 'roas',
    inputs: [
      { key: 'revenue', label: 'Revenue from Ads', defaultValue: 150000, min: 0, max: 5000000, step: 5000 },
      { key: 'spend', label: 'Ad Spend', defaultValue: 50000, min: 1000, max: 2000000, step: 5000 },
    ],
    compute: (v) => {
      const val = safeDiv(v.revenue, v.spend);
      return {
        value: val,
        formatted: `${val.toFixed(2)}x`,
        secondary: `Revenue equals ${(val * 100).toFixed(0)}% of ad spend`,
        interpretation:
          val >= 1
            ? 'Compare against your Break-Even ROAS (1 ÷ Gross Margin) to verify profitability.'
            : 'Below 1.0x returns less gross revenue than ad spend before any product costs.',
      };
    },
  },
  breakEvenRoas: {
    id: 'breakEvenRoas',
    title: 'Break-Even ROAS Calculator',
    formulaText: '1 ÷ (Gross Margin % ÷ 100)',
    termId: 'break-even-roas',
    inputs: [
      { key: 'margin', label: 'Gross Margin (%)', defaultValue: 50, min: 5, max: 95, step: 1, suffix: '%' },
    ],
    compute: (v) => {
      const val = safeDiv(1, v.margin / 100);
      return {
        value: val,
        formatted: `${val.toFixed(2)}x`,
        secondary: `Every ₹/$1.00 of revenue yields ${(v.margin / 100).toFixed(2)} gross profit`,
        interpretation: `Any ROAS above ${val.toFixed(2)}x generates positive gross contribution after ad spend.`,
      };
    },
  },
  poas: {
    id: 'poas',
    title: 'POAS Calculator',
    formulaText: 'Gross Profit ÷ Ad Spend',
    termId: 'poas',
    inputs: [
      { key: 'revenue', label: 'Revenue', defaultValue: 200000, min: 0, max: 5000000, step: 10000 },
      { key: 'margin', label: 'Gross Margin (%)', defaultValue: 40, min: 5, max: 95, step: 1, suffix: '%' },
      { key: 'spend', label: 'Ad Spend', defaultValue: 50000, min: 1000, max: 2000000, step: 5000 },
    ],
    compute: (v) => {
      const gp = v.revenue * (v.margin / 100);
      const poas = safeDiv(gp, v.spend);
      const roas = safeDiv(v.revenue, v.spend);
      return {
        value: poas,
        formatted: `${poas.toFixed(2)}x`,
        secondary: `ROAS is ${roas.toFixed(2)}x · Gross profit is ${Math.round(gp).toLocaleString()}`,
        interpretation:
          poas > 1
            ? 'Profitable on variable product margin — every 1 spent generates >1 in gross profit.'
            : poas === 1
              ? 'Exact break-even on gross profit.'
              : 'Losing money on variable margin even if headline ROAS looks high.',
      };
    },
  },
  cpm: {
    id: 'cpm',
    title: 'CPM Calculator',
    formulaText: '(Spend ÷ Impressions) × 1,000',
    termId: 'cpm',
    inputs: [
      { key: 'spend', label: 'Ad Spend', defaultValue: 50000, min: 500, max: 2000000, step: 500 },
      { key: 'impressions', label: 'Impressions', defaultValue: 200000, min: 1000, max: 20000000, step: 10000 },
    ],
    compute: (v) => {
      const val = safeDiv(v.spend, v.impressions) * 1000;
      return {
        value: val,
        formatted: val.toFixed(2),
        secondary: 'Cost per 1,000 ad impressions (same currency as spend)',
        interpretation: 'Holding CTR constant, higher CPM raises CPC and CPA proportionally.',
      };
    },
  },
  ctr: {
    id: 'ctr',
    title: 'CTR Calculator',
    formulaText: '(Clicks ÷ Impressions) × 100',
    termId: 'ctr',
    inputs: [
      { key: 'clicks', label: 'Clicks', defaultValue: 400, min: 0, max: 500000, step: 10 },
      { key: 'impressions', label: 'Impressions', defaultValue: 20000, min: 100, max: 20000000, step: 1000 },
    ],
    compute: (v) => {
      const val = safeDiv(v.clicks, v.impressions) * 100;
      return {
        value: val,
        formatted: `${val.toFixed(2)}%`,
        secondary: `1 click every ${val > 0 ? Math.round(100 / val) : '—'} impressions`,
        interpretation: 'Measures ad relevance and hook appeal before the click occurs.',
      };
    },
  },
  cpc: {
    id: 'cpc',
    title: 'CPC from CPM & CTR',
    formulaText: 'CPM ÷ (1,000 × CTR)',
    termId: 'cpc',
    inputs: [
      { key: 'cpm', label: 'CPM', defaultValue: 250, min: 10, max: 5000, step: 10 },
      { key: 'ctr', label: 'CTR (%)', defaultValue: 2.0, min: 0.1, max: 15, step: 0.1, suffix: '%' },
    ],
    compute: (v) => {
      const val = safeDiv(v.cpm, 1000 * (v.ctr / 100));
      return {
        value: val,
        formatted: val.toFixed(2),
        secondary: `${(1000 * (v.ctr / 100)).toFixed(1)} clicks per 1,000 impressions`,
        interpretation: 'Doubling CTR while CPM holds steady cuts CPC exactly in half.',
      };
    },
  },
  cpa: {
    id: 'cpa',
    title: 'CPA Calculator',
    formulaText: 'Ad Spend ÷ Conversions',
    termId: 'cpa',
    inputs: [
      { key: 'spend', label: 'Ad Spend', defaultValue: 50000, min: 1000, max: 2000000, step: 1000 },
      { key: 'conversions', label: 'Conversions', defaultValue: 100, min: 1, max: 50000, step: 5 },
    ],
    compute: (v) => {
      const val = safeDiv(v.spend, v.conversions);
      return {
        value: val,
        formatted: val.toFixed(2),
        secondary: 'Also equals CPC ÷ (LPV Rate × CVR)',
        interpretation: 'Compare against gross profit per order (AOV × Margin) to assess first-order profit.',
      };
    },
  },
  mer: {
    id: 'mer',
    title: 'MER Calculator',
    formulaText: 'Total Revenue ÷ Total Ad Spend',
    termId: 'mer',
    inputs: [
      { key: 'revenue', label: 'Total Business Revenue', defaultValue: 500000, min: 0, max: 20000000, step: 10000 },
      { key: 'spend', label: 'Total Paid Ad Spend', defaultValue: 100000, min: 1000, max: 5000000, step: 5000 },
    ],
    compute: (v) => {
      const val = safeDiv(v.revenue, v.spend);
      return {
        value: val,
        formatted: `${val.toFixed(2)}x`,
        secondary: `Ad spend is ${val > 0 ? ((v.spend / v.revenue) * 100).toFixed(1) : '—'}% of total revenue`,
        interpretation: 'Captures paid + organic + repeat revenue together to catch attribution inflation.',
      };
    },
  },
  ltv: {
    id: 'ltv',
    title: 'Repeat-Order LTV Calculator',
    formulaText: 'AOV × Avg Orders × Gross Margin',
    termId: 'ltv-clv',
    inputs: [
      { key: 'aov', label: 'Average Order Value', defaultValue: 2500, min: 100, max: 100000, step: 100 },
      { key: 'repeat', label: 'Avg Orders per Customer', defaultValue: 1.8, min: 1, max: 20, step: 0.1 },
      { key: 'margin', label: 'Gross Margin (%)', defaultValue: 60, min: 5, max: 95, step: 1, suffix: '%' },
    ],
    compute: (v) => {
      const val = v.aov * v.repeat * (v.margin / 100);
      return {
        value: val,
        formatted: Math.round(val).toLocaleString(),
        secondary: `Lifetime revenue: ${Math.round(v.aov * v.repeat).toLocaleString()}`,
        interpretation: 'Matches the Live Simulator formula. For subscriptions, use ARPU × Margin ÷ Churn.',
      };
    },
  },
  ltvCac: {
    id: 'ltvCac',
    title: 'LTV : CAC Ratio',
    formulaText: 'Gross-Margin LTV ÷ CAC',
    termId: 'ltv-cac-ratio',
    inputs: [
      { key: 'ltv', label: 'Gross-Margin LTV', defaultValue: 2700, min: 100, max: 500000, step: 100 },
      { key: 'cac', label: 'CAC', defaultValue: 900, min: 50, max: 200000, step: 50 },
    ],
    compute: (v) => {
      const val = safeDiv(v.ltv, v.cac);
      return {
        value: val,
        formatted: `${val.toFixed(2)} : 1`,
        secondary: `Customer returns ${val.toFixed(2)}x acquisition cost in gross profit`,
        interpretation:
          val < 1
            ? 'Below 1:1 loses gross profit over customer lifetime.'
            : val < 3
              ? 'Modest headroom — check payback period and operating overhead.'
              : 'Healthy unit-economics ratio in many business models; verify payback period too.',
      };
    },
  },
  churnLifespan: {
    id: 'churnLifespan',
    title: 'Churn & Expected Lifespan',
    formulaText: 'Avg Lifespan = 1 ÷ Monthly Churn Rate',
    termId: 'churn-rate',
    inputs: [
      { key: 'churnPct', label: 'Monthly Churn (%)', defaultValue: 5, min: 0.5, max: 50, step: 0.5, suffix: '%' },
      { key: 'arpu', label: 'Monthly ARPU × Margin', defaultValue: 1000, min: 50, max: 50000, step: 50 },
    ],
    compute: (v) => {
      const months = safeDiv(1, v.churnPct / 100);
      const ltv = months * v.arpu;
      return {
        value: months,
        formatted: `${months.toFixed(1)} mo`,
        secondary: `Implied subscription LTV: ${Math.round(ltv).toLocaleString()}`,
        interpretation: 'Cutting churn in half doubles expected lifespan under a constant churn assumption.',
      };
    },
  },
  kFactor: {
    id: 'kFactor',
    title: 'Viral Coefficient (K-Factor)',
    formulaText: 'Invites Sent per User × Conversion Rate',
    termId: 'viral-coefficient-k-factor',
    inputs: [
      { key: 'invites', label: 'Invites per Customer', defaultValue: 4, min: 0, max: 30, step: 0.5 },
      { key: 'cvrPct', label: 'Invite Conversion (%)', defaultValue: 15, min: 0, max: 100, step: 1, suffix: '%' },
    ],
    compute: (v) => {
      const val = v.invites * (v.cvrPct / 100);
      return {
        value: val,
        formatted: val.toFixed(2),
        secondary: `${(val * 100).toFixed(0)} new users generated per 100 existing users`,
        interpretation:
          val > 1
            ? 'Mathematically self-sustaining exponential growth per cycle (rare in practice long-term).'
            : val === 1
              ? 'Exact replacement rate — each user brings 1 more.'
              : 'Amplifies paid acquisition (reduces effective blended CAC) without pure virality.',
      };
    },
  },
  pipelineVelocity: {
    id: 'pipelineVelocity',
    title: 'Pipeline Velocity Calculator',
    formulaText: '(Opps × ACV × Win Rate) ÷ Sales Cycle Days',
    termId: 'pipeline-velocity',
    inputs: [
      { key: 'opps', label: 'Qualified Opportunities', defaultValue: 40, min: 1, max: 1000, step: 1 },
      { key: 'acv', label: 'Avg Deal Size (ACV)', defaultValue: 10000, min: 500, max: 500000, step: 500 },
      { key: 'winRate', label: 'Win Rate (%)', defaultValue: 25, min: 1, max: 100, step: 1, suffix: '%' },
      { key: 'cycleDays', label: 'Sales Cycle (Days)', defaultValue: 50, min: 1, max: 365, step: 5 },
    ],
    compute: (v) => {
      const val = safeDiv(v.opps * v.acv * (v.winRate / 100), v.cycleDays);
      return {
        value: val,
        formatted: `${Math.round(val).toLocaleString()} / day`,
        secondary: `≈ ${Math.round(val * 30).toLocaleString()} expected revenue / 30 days`,
        interpretation: 'Four levers: more opps, bigger ACV, higher win rate, or shorter cycle.',
      };
    },
  },
  nrr: {
    id: 'nrr',
    title: 'Net Revenue Retention (NRR)',
    formulaText: '(Start + Expansion − Contraction − Churn) ÷ Start',
    termId: 'nrr-net-revenue-retention',
    inputs: [
      { key: 'start', label: 'Starting Cohort MRR', defaultValue: 100000, min: 1000, max: 10000000, step: 5000 },
      { key: 'expansion', label: 'Expansion MRR', defaultValue: 20000, min: 0, max: 5000000, step: 1000 },
      { key: 'contraction', label: 'Contraction MRR', defaultValue: 5000, min: 0, max: 5000000, step: 1000 },
      { key: 'churn', label: 'Churned MRR', defaultValue: 5000, min: 0, max: 5000000, step: 1000 },
    ],
    compute: (v) => {
      const val = safeDiv(v.start + v.expansion - v.contraction - v.churn, v.start) * 100;
      return {
        value: val,
        formatted: `${val.toFixed(1)}%`,
        secondary: `Ending MRR from cohort: ${Math.round(v.start + v.expansion - v.contraction - v.churn).toLocaleString()}`,
        interpretation:
          val > 100
            ? 'Above 100% means the existing customer base grows even with zero new logos.'
            : 'Below 100% means churn + downgrades outpace expansion.',
      };
    },
  },
  grr: {
    id: 'grr',
    title: 'Gross Revenue Retention (GRR)',
    formulaText: '(Start − Contraction − Churn) ÷ Start',
    termId: 'grr-gross-revenue-retention',
    inputs: [
      { key: 'start', label: 'Starting Cohort MRR', defaultValue: 100000, min: 1000, max: 10000000, step: 5000 },
      { key: 'contraction', label: 'Contraction MRR', defaultValue: 4000, min: 0, max: 5000000, step: 1000 },
      { key: 'churn', label: 'Churned MRR', defaultValue: 6000, min: 0, max: 5000000, step: 1000 },
    ],
    compute: (v) => {
      const val = safeDiv(v.start - v.contraction - v.churn, v.start) * 100;
      return {
        value: val,
        formatted: `${val.toFixed(1)}%`,
        secondary: 'GRR is mathematically capped at 100% (excludes expansion)',
        interpretation: 'Isolates base-product stickiness without upsells masking churn.',
      };
    },
  },
};
