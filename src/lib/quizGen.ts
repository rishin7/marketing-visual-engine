import type { DiagnosticScenario, QuizItem, TermRecord } from '../types';
import { getTrackTerms } from './search';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithSeed<T>(arr: T[], rand: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Deterministic Quick Check for a single Term Lesson using same-track distractors.
 */
export function buildLessonQuickCheck(term: TermRecord, allTerms: TermRecord[]): QuizItem {
  const seed = term.id.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7);
  const rand = mulberry32(seed);
  const pool = allTerms.filter(
    (t) =>
      t.id !== term.id &&
      (t.trackId === term.trackId || t.secondaryTrackIds?.includes(term.trackId)),
  );
  const fallbackPool = allTerms.filter((t) => t.id !== term.id && t.trackId !== term.trackId);
  const distractors = shuffleWithSeed(pool, rand)
    .slice(0, 3)
    .concat(shuffleWithSeed(fallbackPool, rand))
    .slice(0, 3);

  const candidates = shuffleWithSeed([term, ...distractors], rand);
  const correctIndex = candidates.findIndex((c) => c.id === term.id);

  return {
    id: `quick-${term.id}`,
    kind: 'term-match',
    trackId: term.trackId,
    termId: term.id,
    question: `Which definition best describes ${term.term}?`,
    options: candidates.map((c) => c.plainSummary),
    correctIndex,
    explanation: `${term.term}: ${term.plainSummary}${term.formula ? ` Formula: ${term.formula}.` : ''}`,
    metaLabel: 'Quick Check',
  };
}

/**
 * Deterministic Term Match quiz generator across all tracks or a filtered track.
 */
export function generateTermMatchQuestions(
  allTerms: TermRecord[],
  trackId: string,
  count: number,
  seed = Date.now(),
): QuizItem[] {
  const rand = mulberry32(seed);
  const pool = trackId === 'all' ? allTerms : getTrackTerms(allTerms, trackId);
  const chosen = shuffleWithSeed(pool, rand).slice(0, Math.min(count, pool.length));

  return chosen.map((term, idx) => {
    const askTerm = idx % 2 === 0;
    const sameTrack = allTerms.filter((t) => t.id !== term.id && t.trackId === term.trackId);
    const others = allTerms.filter((t) => t.id !== term.id && t.trackId !== term.trackId);
    const distractors = shuffleWithSeed(sameTrack, rand)
      .slice(0, 3)
      .concat(shuffleWithSeed(others, rand))
      .slice(0, 3);
    const candidates = shuffleWithSeed([term, ...distractors], rand);
    const correctIndex = candidates.findIndex((c) => c.id === term.id);

    return {
      id: `tm-${term.id}-${seed}-${idx}`,
      kind: 'term-match',
      trackId: term.trackId,
      termId: term.id,
      question: askTerm
        ? `Which marketing term matches this definition?\n“${term.plainSummary}”`
        : `What is the clearest meaning of “${term.term}”?`,
      options: candidates.map((c) => (askTerm ? c.term : c.plainSummary)),
      correctIndex,
      explanation: `${term.term} — ${term.plainSummary}${term.whenUp ? ` When ↑: ${term.whenUp}` : ''}`,
      metaLabel: askTerm ? 'Identify Term' : 'Identify Meaning',
    };
  });
}

interface FormulaTemplate {
  id: string;
  trackId: string;
  termId: string;
  generate: (rand: () => number) => {
    question: string;
    answer: number;
    format: (v: number) => string;
    wrongMultipliers: number[];
    explanation: string;
  };
}

const FORMULA_TEMPLATES: FormulaTemplate[] = [
  {
    id: 'roas',
    trackId: 'paid-ads',
    termId: 'roas',
    generate: (rand) => {
      const spend = (Math.floor(rand() * 8) + 2) * 10000;
      const mult = [1.5, 2, 2.5, 3, 4, 5][Math.floor(rand() * 6)];
      const rev = spend * mult;
      return {
        question: `A campaign spends ₹${spend.toLocaleString('en-IN')} and generates ₹${rev.toLocaleString('en-IN')} in revenue. What is its ROAS?`,
        answer: mult,
        format: (v) => `${v.toFixed(2)}x`,
        wrongMultipliers: [0.5, 1.5, 2],
        explanation: `ROAS = Revenue ÷ Ad Spend = ${rev.toLocaleString('en-IN')} ÷ ${spend.toLocaleString('en-IN')} = ${mult.toFixed(2)}x.`,
      };
    },
  },
  {
    id: 'cpc-from-cpm-ctr',
    trackId: 'paid-ads',
    termId: 'cpc',
    generate: (rand) => {
      const cpm = [200, 250, 300, 400, 500][Math.floor(rand() * 5)];
      const ctr = [1.0, 2.0, 2.5, 4.0, 5.0][Math.floor(rand() * 5)];
      const cpc = cpm / (1000 * (ctr / 100));
      return {
        question: `CPM is ₹${cpm} and CTR is ${ctr.toFixed(1)}%. What is the resulting CPC?`,
        answer: cpc,
        format: (v) => `₹${v.toFixed(2)}`,
        wrongMultipliers: [0.5, 1.8, 2.5],
        explanation: `CPC = CPM ÷ (1,000 × CTR) = ${cpm} ÷ (1,000 × ${(ctr / 100).toFixed(3)}) = ₹${cpc.toFixed(2)}.`,
      };
    },
  },
  {
    id: 'cpa',
    trackId: 'paid-ads',
    termId: 'cpa',
    generate: (rand) => {
      const orders = [20, 25, 40, 50, 80, 100][Math.floor(rand() * 6)];
      const targetCpa = [300, 400, 500, 600, 800][Math.floor(rand() * 5)];
      const spend = orders * targetCpa;
      return {
        question: `You spend ₹${spend.toLocaleString('en-IN')} and generate ${orders} purchases. What is your CPA?`,
        answer: targetCpa,
        format: (v) => `₹${Math.round(v).toLocaleString('en-IN')}`,
        wrongMultipliers: [0.6, 1.4, 2.0],
        explanation: `CPA = Ad Spend ÷ Purchases = ${spend.toLocaleString('en-IN')} ÷ ${orders} = ₹${targetCpa}.`,
      };
    },
  },
  {
    id: 'break-even-roas',
    trackId: 'unit-economics',
    termId: 'break-even-roas',
    generate: (rand) => {
      const margin = [25, 40, 50, 60, 80][Math.floor(rand() * 5)];
      const ber = 1 / (margin / 100);
      return {
        question: `Your Gross Margin is ${margin}%. What is your Break-Even ROAS?`,
        answer: ber,
        format: (v) => `${v.toFixed(2)}x`,
        wrongMultipliers: [0.75, 1.35, 1.8],
        explanation: `Break-Even ROAS = 1 ÷ Gross Margin = 1 ÷ ${(margin / 100).toFixed(2)} = ${ber.toFixed(2)}x.`,
      };
    },
  },
  {
    id: 'poas',
    trackId: 'paid-ads',
    termId: 'poas',
    generate: (rand) => {
      const spend = 50000;
      const roas = [2, 3, 4, 5][Math.floor(rand() * 4)];
      const margin = [25, 40, 50, 60][Math.floor(rand() * 4)];
      const gp = spend * roas * (margin / 100);
      const poas = gp / spend;
      return {
        question: `At ${roas.toFixed(1)}x ROAS and ${margin}% Gross Margin, what is POAS (Gross Profit ÷ Ad Spend)?`,
        answer: poas,
        format: (v) => `${v.toFixed(2)}x`,
        wrongMultipliers: [0.5, 1.6, 2.2],
        explanation: `POAS = ROAS × Gross Margin = ${roas.toFixed(1)} × ${(margin / 100).toFixed(2)} = ${poas.toFixed(2)}x.`,
      };
    },
  },
  {
    id: 'ctr',
    trackId: 'paid-ads',
    termId: 'ctr',
    generate: (rand) => {
      const impr = [10000, 20000, 50000, 100000][Math.floor(rand() * 4)];
      const ctr = [0.8, 1.5, 2.0, 3.0, 4.5][Math.floor(rand() * 5)];
      const clicks = Math.round(impr * (ctr / 100));
      return {
        question: `An ad gets ${clicks.toLocaleString('en-IN')} clicks from ${impr.toLocaleString('en-IN')} impressions. What is CTR?`,
        answer: ctr,
        format: (v) => `${v.toFixed(2)}%`,
        wrongMultipliers: [0.5, 1.5, 2.5],
        explanation: `CTR = (Clicks ÷ Impressions) × 100 = (${clicks} ÷ ${impr}) × 100 = ${ctr.toFixed(2)}%.`,
      };
    },
  },
  {
    id: 'mer',
    trackId: 'paid-ads',
    termId: 'mer',
    generate: (rand) => {
      const totalSpend = [100000, 200000, 500000][Math.floor(rand() * 3)];
      const mer = [3, 4, 5, 6, 8][Math.floor(rand() * 5)];
      const totalRev = totalSpend * mer;
      return {
        question: `Total revenue (paid + organic + repeat) is ₹${totalRev.toLocaleString('en-IN')} and total ad spend is ₹${totalSpend.toLocaleString('en-IN')}. What is MER?`,
        answer: mer,
        format: (v) => `${v.toFixed(2)}x`,
        wrongMultipliers: [0.5, 1.4, 2.0],
        explanation: `MER = Total Revenue ÷ Total Ad Spend = ${mer.toFixed(2)}x.`,
      };
    },
  },
  {
    id: 'ltv-ecom',
    trackId: 'unit-economics',
    termId: 'ltv-clv',
    generate: (rand) => {
      const aov = [1000, 2000, 2500, 3000][Math.floor(rand() * 4)];
      const repeat = [1.5, 2.0, 2.5, 3.0][Math.floor(rand() * 4)];
      const margin = [40, 50, 60][Math.floor(rand() * 3)];
      const ltv = aov * repeat * (margin / 100);
      return {
        question: `Using the repeat-order gross-margin LTV model: AOV is ₹${aov.toLocaleString('en-IN')}, avg orders is ${repeat.toFixed(1)}, Gross Margin is ${margin}%. What is LTV?`,
        answer: ltv,
        format: (v) => `₹${Math.round(v).toLocaleString('en-IN')}`,
        wrongMultipliers: [0.5, 1.5, 2.0],
        explanation: `LTV = AOV × Avg Orders × Gross Margin = ${aov} × ${repeat} × ${(margin / 100).toFixed(2)} = ₹${Math.round(ltv).toLocaleString('en-IN')}.`,
      };
    },
  },
  {
    id: 'churn-lifespan',
    trackId: 'unit-economics',
    termId: 'churn-rate',
    generate: (rand) => {
      const churn = [2, 4, 5, 10, 20][Math.floor(rand() * 5)];
      const life = 1 / (churn / 100);
      return {
        question: `A subscription product has a constant ${churn}% monthly customer churn rate. What is the expected average customer lifespan?`,
        answer: life,
        format: (v) => `${v.toFixed(1)} months`,
        wrongMultipliers: [0.5, 1.6, 2.5],
        explanation: `Expected Lifespan = 1 ÷ Monthly Churn Rate = 1 ÷ ${(churn / 100).toFixed(2)} = ${life.toFixed(1)} months.`,
      };
    },
  },
  {
    id: 'ctor',
    trackId: 'email-lifecycle',
    termId: 'ctor-click-to-open-rate',
    generate: (rand) => {
      const opens = [1000, 2000, 4000, 5000][Math.floor(rand() * 4)];
      const ctor = [8, 10, 12, 15, 20][Math.floor(rand() * 5)];
      const clicks = Math.round(opens * (ctor / 100));
      return {
        question: `An email earns ${opens.toLocaleString('en-IN')} unique opens and ${clicks.toLocaleString('en-IN')} unique clicks. What is its CTOR?`,
        answer: ctor,
        format: (v) => `${v.toFixed(1)}%`,
        wrongMultipliers: [0.5, 1.5, 2.0],
        explanation: `CTOR = (Unique Clicks ÷ Unique Opens) × 100 = (${clicks} ÷ ${opens}) × 100 = ${ctor.toFixed(1)}%.`,
      };
    },
  },
  {
    id: 'k-factor',
    trackId: 'content-social',
    termId: 'viral-coefficient-k-factor',
    generate: (rand) => {
      const invites = [2, 4, 5, 6][Math.floor(rand() * 4)];
      const cvr = [10, 15, 20, 25][Math.floor(rand() * 4)];
      const k = invites * (cvr / 100);
      return {
        question: `Each user sends an average of ${invites} invites and ${cvr}% convert. What is the Viral Coefficient (K-Factor)?`,
        answer: k,
        format: (v) => v.toFixed(2),
        wrongMultipliers: [0.5, 1.5, 2.2],
        explanation: `K = Invites per User × Conversion Rate = ${invites} × ${(cvr / 100).toFixed(2)} = ${k.toFixed(2)}.`,
      };
    },
  },
  {
    id: 'nrr',
    trackId: 'b2b-demand',
    termId: 'nrr-net-revenue-retention',
    generate: (rand) => {
      const start = 100000;
      const exp = [15000, 20000, 25000, 30000][Math.floor(rand() * 4)];
      const cont = [3000, 5000][Math.floor(rand() * 2)];
      const churn = [5000, 10000][Math.floor(rand() * 2)];
      const nrr = ((start + exp - cont - churn) / start) * 100;
      return {
        question: `A cohort starts at $100K MRR, adds $${exp / 1000}K expansion, loses $${cont / 1000}K to contraction and $${churn / 1000}K to churn. What is NRR?`,
        answer: nrr,
        format: (v) => `${v.toFixed(0)}%`,
        wrongMultipliers: [0.8, 0.9, 1.15],
        explanation: `NRR = (Start + Expansion − Contraction − Churn) ÷ Start = ${(start + exp - cont - churn) / 1000}K ÷ 100K = ${nrr.toFixed(0)}%.`,
      };
    },
  },
  {
    id: 'pipeline-velocity',
    trackId: 'b2b-demand',
    termId: 'pipeline-velocity',
    generate: (rand) => {
      const opps = [20, 30, 40, 50][Math.floor(rand() * 4)];
      const acv = [10000, 15000, 20000][Math.floor(rand() * 3)];
      const win = [20, 25, 30][Math.floor(rand() * 3)];
      const days = [30, 50, 60][Math.floor(rand() * 3)];
      const vel = (opps * acv * (win / 100)) / days;
      return {
        question: `Pipeline has ${opps} qualified opps, $${(acv / 1000)}K ACV, ${win}% win rate, and a ${days}-day sales cycle. What is daily Pipeline Velocity?`,
        answer: vel,
        format: (v) => `$${Math.round(v).toLocaleString('en-US')}/day`,
        wrongMultipliers: [0.5, 1.5, 2.0],
        explanation: `Velocity = (Opps × ACV × Win Rate) ÷ Cycle Days = (${opps} × ${acv} × ${(win / 100).toFixed(2)}) ÷ ${days} = $${Math.round(vel).toLocaleString('en-US')}/day.`,
      };
    },
  },
  {
    id: 'grp',
    trackId: 'analytics-pr',
    termId: 'grp-trp',
    generate: (rand) => {
      const reach = [30, 40, 50, 60][Math.floor(rand() * 4)];
      const freq = [2, 3, 4, 5][Math.floor(rand() * 4)];
      const grp = reach * freq;
      return {
        question: `An offline TV campaign reaches ${reach}% of its audience at an average frequency of ${freq}. How many GRPs did it deliver?`,
        answer: grp,
        format: (v) => `${Math.round(v)} GRP`,
        wrongMultipliers: [0.5, 1.5, 2.0],
        explanation: `GRP = Reach % × Average Frequency = ${reach} × ${freq} = ${grp} GRPs.`,
      };
    },
  },
];

export function hasFormulaTemplatesForTrack(trackId: string): boolean {
  return trackId === 'all' || FORMULA_TEMPLATES.some((t) => t.trackId === trackId);
}

export function generateFormulaLabQuestions(
  trackId: string,
  count: number,
  seed = Date.now(),
): QuizItem[] {
  const rand = mulberry32(seed);
  const templates =
    trackId === 'all'
      ? FORMULA_TEMPLATES
      : FORMULA_TEMPLATES.filter((t) => t.trackId === trackId);
  if (templates.length === 0) return [];

  const chosen: FormulaTemplate[] = [];
  const shuffled = shuffleWithSeed(templates, rand);
  for (let i = 0; i < count; i++) {
    chosen.push(shuffled[i % shuffled.length]);
    if (i >= templates.length && i >= Math.min(count, templates.length)) break;
  }

  return chosen.slice(0, Math.min(count, templates.length)).map((tpl, idx) => {
    const gen = tpl.generate(rand);
    const correctLabel = gen.format(gen.answer);
    const wrongLabels: string[] = [];
    for (const m of gen.wrongMultipliers) {
      const lbl = gen.format(gen.answer * m);
      if (lbl !== correctLabel && !wrongLabels.includes(lbl)) {
        wrongLabels.push(lbl);
      }
    }
    const opts = shuffleWithSeed([correctLabel, ...wrongLabels.slice(0, 3)], rand);
    return {
      id: `fl-${tpl.id}-${seed}-${idx}`,
      kind: 'formula-lab',
      trackId: tpl.trackId,
      termId: tpl.termId,
      question: gen.question,
      options: opts,
      correctIndex: opts.indexOf(correctLabel),
      explanation: gen.explanation,
      causalType: 'math',
      metaLabel: 'Formula Lab',
    };
  });
}

export const DIAGNOSTIC_TRACK_IDS = new Set([
  'paid-ads',
  'creative-video',
  'funnel-cro',
  'unit-economics',
  'core-strategy',
  'tracking-seo',
]);

export function generateDiagnosticQuestions(
  scenarios: DiagnosticScenario[],
  count: number,
  seed = Date.now(),
): QuizItem[] {
  const rand = mulberry32(seed);
  const shuffled = shuffleWithSeed(scenarios, rand).slice(0, Math.min(count, scenarios.length));
  return shuffled.map((sc, idx) => {
    const primary = sc.nodes.find((n) => n.status === 'primary') ?? sc.nodes[0];
    const primaryLabel = `${primary.stage} (${primary.metric})`;
    const candidates = new Set<string>([primaryLabel]);
    const otherNodes = scenarios
      .filter((other) => other.id !== sc.id)
      .flatMap((other) =>
        other.nodes
          .filter((n) => n.status === 'primary')
          .map((n) => `${n.stage} (${n.metric})`),
      );
    for (const label of shuffleWithSeed(otherNodes, rand)) {
      if (candidates.size >= 4) break;
      candidates.add(label);
    }
    const opts = shuffleWithSeed(Array.from(candidates), rand);
    return {
      id: `diag-${sc.id}-${seed}-${idx}`,
      kind: 'diagnostic',
      trackId: 'paid-ads',
      question: `Campaign Symptom: “${sc.symptom}”\nWhich stage and metric should you inspect FIRST?`,
      options: opts,
      correctIndex: opts.indexOf(primaryLabel),
      explanation: `${primaryLabel} — Rule of thumb: ${primary.benchmark}. ${primary.playbook}`,
      causalType: 'directional',
      metaLabel: 'Diagnostic Triage',
    };
  });
}
