import { useEffect, useMemo, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import {
  AlertTriangle,
  Info,
  Pin,
  RotateCcw,
  Save,
  Stethoscope,
} from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { BASELINE, PRESETS, RIPPLE_RULES, SLIDERS } from '../data/simulator';
import { TERM_MAP } from '../data/terms';
import {
  computeMetrics,
  formatCompactMoney,
  formatMoney,
  formatNum,
  safeDiv,
} from '../lib/math';
import type { ComputedMetrics, PresetConfig, RippleChipTone, SliderKey } from '../types';

type ChartAxis = 'ctr' | 'cvr' | 'cpm' | 'aov' | 'freq' | 'margin';

function chipClass(tone: RippleChipTone): string {
  if (tone === 'good') return 'pill-good';
  if (tone === 'bad') return 'pill-bad';
  if (tone === 'warn') return 'pill-warn';
  return '';
}

function DeltaPill({
  curr,
  base,
  higherIsBetter = true,
  label,
}: {
  curr: number;
  base: number;
  higherIsBetter?: boolean;
  label: string;
}) {
  if (!Number.isFinite(base) || base === 0) return null;
  const diffPct = ((curr - base) / Math.abs(base)) * 100;
  if (Math.abs(diffPct) < 0.4) {
    return (
      <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-muted)' }}>
        0% {label}
      </span>
    );
  }
  const up = diffPct > 0;
  const good = higherIsBetter ? up : !up;
  return (
    <span
      className="mono"
      style={{
        fontSize: 10.5,
        fontWeight: 700,
        color: good ? 'var(--good)' : 'var(--bad)',
      }}
    >
      {up ? '▲' : '▼'} {Math.abs(diffPct).toFixed(0)}% {label}
    </span>
  );
}

export function SimulatorView() {
  const {
    state,
    theme,
    simState,
    setSimState,
    applyFatigue,
    setApplyFatigue,
    highlightedLever,
    runAutoDiagnose,
    saveSnapshot,
    openTerm,
  } = useLearner();

  const currency = state.profile.currency;
  const [activePresetId, setActivePresetId] = useState<string>('baseline');
  const [pinnedMetrics, setPinnedMetrics] = useState<ComputedMetrics | null>(null);
  const [saveLabel, setSaveLabel] = useState('');
  const [showSaveBox, setShowSaveBox] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [chartAxis, setChartAxis] = useState<ChartAxis>('ctr');
  const [rippleBanner, setRippleBanner] = useState<{
    title: string;
    badge: string;
    chips: [string, RippleChipTone][];
    text: string;
  }>({
    title: 'Move any slider to inspect exact cause & effect ripples',
    badge: 'Live Engine',
    chips: [
      ['CTR ↑ → CPC ↓, ROAS ↑', 'good'],
      ['Freq ↑↑ → Fatigue → CPM ↑, CTR ↓', 'bad'],
      ['AOV ↑ → ROAS ↑ (zero ad spend)', 'good'],
    ],
    text: 'Every metric in the funnel connects mathematically. Drag a slider on the left or pick a preset above to see which numbers move up, which move down, and why.',
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  const baselineMetrics = useMemo(() => computeMetrics(BASELINE, true), []);
  const metrics = useMemo(() => computeMetrics(simState, applyFatigue), [simState, applyFatigue]);
  const compareRef = pinnedMetrics ?? baselineMetrics;
  const compareLabel = pinnedMetrics ? 'vs Pinned' : 'vs Baseline';

  const handleSliderChange = (key: SliderKey, nextVal: number) => {
    const prevVal = simState[key];
    const dir: 'up' | 'down' = nextVal >= prevVal ? 'up' : 'down';
    setActivePresetId('');
    setSimState((prev) => ({ ...prev, [key]: nextVal }));
    const rule = RIPPLE_RULES[key];
    if (rule) {
      const info = rule[dir];
      setRippleBanner({
        title: `${rule.name} ${dir === 'up' ? 'Increased (↑)' : 'Decreased (↓)'}`,
        badge: dir === 'up' ? '↑ Lever Up' : '↓ Lever Down',
        chips: info.chips,
        text: info.text,
      });
    }
  };

  const handlePreset = (preset: PresetConfig) => {
    setActivePresetId(preset.id);
    setSimState({ ...preset.values });
    setRippleBanner({
      title: `${preset.emoji} Scenario: ${preset.label}`,
      badge: 'Preset Loaded',
      chips: [
        [`Spend ${formatCompactMoney(preset.values.spend, currency)}`, 'neutral'],
        [`CTR ${preset.values.ctr}%`, 'neutral'],
        [`CVR ${preset.values.cvr}%`, 'neutral'],
        [`Freq ${preset.values.freq}x`, preset.values.freq > 3.5 ? 'bad' : 'good'],
      ],
      text: preset.desc,
    });
  };

  const handleReset = () => {
    handlePreset(PRESETS[0]);
    setApplyFatigue(true);
    setPinnedMetrics(null);
  };

  // Sensitivity chart (Chart.js bundled via npm)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const configs: Record<ChartAxis, { label: string; vals: number[]; fmt: (v: number) => string }> = {
      ctr: { label: 'CTR (%)', vals: [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6], fmt: (v) => `${v}%` },
      cvr: { label: 'CVR (%)', vals: [0.5, 1, 1.5, 2, 3, 4, 5, 6, 8], fmt: (v) => `${v}%` },
      cpm: { label: 'CPM', vals: [100, 150, 200, 250, 350, 450, 600, 800], fmt: (v) => formatMoney(v, currency, 0) },
      aov: { label: 'AOV', vals: [1000, 1500, 2000, 2500, 3500, 4500, 6000, 8000], fmt: (v) => formatCompactMoney(v, currency) },
      freq: { label: 'Frequency', vals: [1, 1.5, 2, 2.8, 3.5, 4.5, 5.5, 6.5, 8], fmt: (v) => `${v}x` },
      margin: { label: 'Margin (%)', vals: [20, 30, 40, 50, 60, 70, 80], fmt: (v) => `${v}%` },
    };
    const cfg = configs[chartAxis];
    const roasPoints = cfg.vals.map((v) => {
      const clone = { ...simState, [chartAxis]: v };
      return Number(computeMetrics(clone, applyFatigue).roas.toFixed(2));
    });
    const berPoints = cfg.vals.map((v) => {
      const mPct = chartAxis === 'margin' ? v : simState.margin;
      return Number(safeDiv(1, mPct / 100).toFixed(2));
    });

    const isDark = theme === 'dark';
    const gridColor = isDark ? '#1F2937' : '#E2E8F0';
    const tickColor = isDark ? '#94A3B8' : '#475569';
    const legendColor = isDark ? '#CBD5E1' : '#334155';
    const lineColor = isDark ? '#60A5FA' : '#1D4ED8';
    const fillColor = isDark ? 'rgba(96, 165, 250, 0.14)' : 'rgba(29, 78, 216, 0.1)';
    const berColor = isDark ? '#F87171' : '#DC2626';

    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: cfg.vals.map(cfg.fmt),
        datasets: [
          {
            label: 'Projected ROAS (x)',
            data: roasPoints,
            borderColor: lineColor,
            backgroundColor: fillColor,
            fill: true,
            tension: 0.3,
            borderWidth: 2.5,
            pointRadius: 3.5,
          },
          {
            label: 'Break-Even ROAS (x)',
            data: berPoints,
            borderColor: berColor,
            borderDash: [6, 5],
            borderWidth: 2,
            pointRadius: 0,
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: legendColor,
              boxWidth: 12,
              font: { family: 'Inter', size: 11.5 },
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: gridColor },
            ticks: {
              color: tickColor,
              font: { family: 'JetBrains Mono', size: 11 },
              callback: (v) => `${v}x`,
            },
          },
          x: {
            grid: { display: false },
            ticks: { color: tickColor, font: { family: 'JetBrains Mono', size: 10.5 } },
          },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
    };
  }, [simState, applyFatigue, chartAxis, currency, theme]);

  const funnelStages = [
    { label: 'Impressions', value: metrics.impressions, sub: `CPM ${formatMoney(metrics.effCpm, currency, 0)}`, pct: 100, color: '#2563EB' },
    { label: 'Reach', value: metrics.reach, sub: `${simState.freq.toFixed(1)}x Freq`, pct: Math.min(100, Math.max(8, safeDiv(metrics.reach, metrics.impressions) * 100)), color: '#0284C7' },
    { label: 'Clicks', value: metrics.clicks, sub: `${metrics.effCtr.toFixed(2)}% CTR`, pct: Math.min(100, Math.max(6, safeDiv(metrics.clicks, metrics.impressions) * 100 * 14)), color: '#0891B2' },
    { label: 'Landing Views', value: metrics.lpvs, sub: `${simState.lpv}% LPV`, pct: Math.min(100, Math.max(5, safeDiv(metrics.lpvs, metrics.impressions) * 100 * 14)), color: '#7C3AED' },
    { label: 'Purchases', value: metrics.purchases, sub: `${simState.cvr.toFixed(1)}% CVR`, pct: Math.min(100, Math.max(4, safeDiv(metrics.purchases, metrics.impressions) * 100 * 140)), color: '#047857' },
  ];

  const roasHealthy = metrics.roas >= metrics.breakEvenRoas;

  const kpis = [
    { label: 'ROAS', termId: 'roas', val: `${metrics.roas.toFixed(2)}x`, sub: `Break-even ${metrics.breakEvenRoas.toFixed(2)}x`, curr: metrics.roas, base: compareRef.roas, goodUp: true, tone: roasHealthy ? 'var(--good)' : 'var(--bad)' },
    { label: 'POAS', termId: 'poas', val: `${metrics.poas.toFixed(2)}x`, sub: 'Gross Profit ÷ Spend', curr: metrics.poas, base: compareRef.poas, goodUp: true, tone: metrics.poas >= 1 ? 'var(--good)' : 'var(--bad)' },
    { label: 'Net Profit', termId: 'contribution-margin', val: formatCompactMoney(metrics.netProfit, currency), sub: `Gross ${formatCompactMoney(metrics.grossProfit, currency)}`, curr: metrics.netProfit, base: compareRef.netProfit, goodUp: true, tone: metrics.netProfit >= 0 ? 'var(--good)' : 'var(--bad)' },
    { label: 'CPA / CAC', termId: 'cpa', val: formatMoney(metrics.cpa, currency, 0), sub: `${formatNum(metrics.purchases, currency)} sales`, curr: metrics.cpa, base: compareRef.cpa, goodUp: false, tone: 'var(--ink-primary)' },
    { label: 'CPC', termId: 'cpc', val: formatMoney(metrics.cpc, currency, 1), sub: `Cost/LPV ${formatMoney(metrics.costPerLpv, currency, 1)}`, curr: metrics.cpc, base: compareRef.cpc, goodUp: false, tone: 'var(--ink-primary)' },
    { label: 'Revenue', termId: 'aov-average-order-value', val: formatCompactMoney(metrics.revenue, currency), sub: `AOV ${formatMoney(simState.aov, currency, 0)}`, curr: metrics.revenue, base: compareRef.revenue, goodUp: true, tone: 'var(--ink-primary)' },
    { label: 'LTV (Gross)', termId: 'ltv-clv', val: formatMoney(metrics.ltv, currency, 0), sub: `${simState.repeat.toFixed(1)}x orders · ${simState.margin}% margin`, curr: metrics.ltv, base: compareRef.ltv, goodUp: true, tone: 'var(--ink-primary)' },
    { label: 'LTV : CAC', termId: 'ltv-cac-ratio', val: `${metrics.ltvCac.toFixed(2)} : 1`, sub: metrics.ltvCac >= 3 ? 'Strong headroom' : metrics.ltvCac >= 1.5 ? 'Watch payback' : 'Tight / unprofitable', curr: metrics.ltvCac, base: compareRef.ltvCac, goodUp: true, tone: metrics.ltvCac >= 3 ? 'var(--good)' : metrics.ltvCac >= 1.5 ? 'var(--warn)' : 'var(--bad)' },
  ];

  const formatSliderVal = (key: SliderKey, unit: string, val: number) => {
    if (unit === 'money') return formatMoney(val, currency, 0);
    if (unit === 'pct') return `${val.toFixed(key === 'lpv' || key === 'margin' ? 0 : 1)}%`;
    return `${val.toFixed(1)}x`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1>Live Cause &amp; Effect Simulator</h1>
          <p className="page-subtitle">
            Same exact funnel equations, fatigue physics, and presets as the original engine — click any metric label to open its full lesson.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            className={`btn btn-sm ${pinnedMetrics ? 'btn-warn' : ''}`}
            onClick={() => setPinnedMetrics((p) => (p ? null : metrics))}
          >
            <Pin size={13} /> {pinnedMetrics ? 'Unpin Snapshot' : 'Pin Comparison'}
          </button>
          <button type="button" className="btn btn-sm" onClick={() => setShowSaveBox((s) => !s)}>
            <Save size={13} /> Save Snapshot
          </button>
          <button type="button" className="btn btn-sm btn-primary" onClick={runAutoDiagnose}>
            <Stethoscope size={13} /> Auto-Diagnose
          </button>
          <button type="button" className="btn btn-sm" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </div>

      {/* Presets Row */}
      <div className="card card-pad" style={{ padding: '10px 14px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)', marginRight: 4 }}>
          Scenarios:
        </span>
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`btn btn-sm ${activePresetId === p.id ? 'btn-primary' : ''}`}
            onClick={() => handlePreset(p)}
          >
            {p.emoji} {p.label}
          </button>
        ))}
      </div>

      {showSaveBox && (
        <div className="card card-pad" style={{ padding: 12, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            className="input"
            style={{ maxWidth: 320 }}
            placeholder="Name this experiment (e.g., Bundle +20% AOV test)"
            value={saveLabel}
            onChange={(e) => setSaveLabel(e.target.value)}
          />
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              saveSnapshot(saveLabel, simState, applyFatigue);
              setSaveLabel('');
              setShowSaveBox(false);
              setSavedToast(true);
              window.setTimeout(() => setSavedToast(false), 2400);
            }}
          >
            Save to Profile
          </button>
        </div>
      )}
      {savedToast && (
        <div className="notice-banner good">Snapshot saved! Load it anytime from Profile → Saved Simulator Snapshots.</div>
      )}

      {/* Ripple Banner */}
      <div className="card card-pad" style={{ background: 'var(--ripple-gradient)', borderColor: 'var(--info-border)', padding: 15 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
          <strong style={{ fontSize: 14.5 }}>{rippleBanner.title}</strong>
          <span className="pill pill-info">{rippleBanner.badge}</span>
        </div>
        <div className="chip-row" style={{ marginBottom: 7 }}>
          {rippleBanner.chips.map(([txt, tone], i) => (
            <span key={i} className={`pill mono ${chipClass(tone)}`} style={{ fontSize: 11.2 }}>
              {txt}
            </span>
          ))}
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>{rippleBanner.text}</div>
      </div>

      {/* Main Simulator Grid */}
      <div className="sim-grid">
        {/* Left: 9 Levers */}
        <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="section-label" style={{ marginBottom: 0 }}>9 Control Levers</span>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={applyFatigue}
                onChange={(e) => setApplyFatigue(e.target.checked)}
              />
              Ad Fatigue model
            </label>
          </div>

          {metrics.fatigueActive && (
            <div className="notice-banner bad" style={{ padding: '8px 10px', fontSize: 11.8 }}>
              <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                Illustrative fatigue active (Freq &gt; 3.5x): CPM <strong>+{metrics.cpmPenaltyPct}%</strong> ({formatMoney(metrics.effCpm, currency, 0)}), CTR <strong>−{metrics.ctrPenaltyPct}%</strong> ({metrics.effCtr.toFixed(2)}%).
              </span>
            </div>
          )}

          {SLIDERS.map((sl) => (
            <div
              key={sl.key}
              id={`sim-lever-${sl.key}`}
              className={`slider-group ${highlightedLever === sl.key ? 'highlighted' : ''}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
                {TERM_MAP[sl.termId] ? (
                  <button
                    type="button"
                    className="term-link-btn"
                    style={{ fontSize: 12.6, color: 'var(--ink-primary)' }}
                    onClick={() => openTerm(sl.termId)}
                  >
                    {sl.label}
                  </button>
                ) : (
                  <span style={{ fontSize: 12.6, fontWeight: 600 }}>{sl.label}</span>
                )}
                <span className="mono" style={{ fontSize: 12.8, fontWeight: 700, color: 'var(--brand)' }}>
                  {formatSliderVal(sl.key, sl.unit, simState[sl.key])}
                </span>
              </div>
              <input
                type="range"
                id={`slider-${sl.key}`}
                min={sl.min}
                max={sl.max}
                step={sl.step}
                value={simState[sl.key]}
                onChange={(e) => handleSliderChange(sl.key, parseFloat(e.target.value))}
                aria-label={sl.label}
              />
              <div style={{ fontSize: 11, color: 'var(--ink-muted)', marginTop: 2 }}>{sl.hint}</div>
            </div>
          ))}
        </div>

        {/* Right: KPIs, Funnel, Chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
          {/* 8 KPI Cards */}
          <div className="grid-4" style={{ gap: 12 }}>
            {kpis.map((k) => (
              <div key={k.label} className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {TERM_MAP[k.termId] ? (
                    <button
                      type="button"
                      className="term-link-btn"
                      style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--ink-muted)' }}
                      onClick={() => openTerm(k.termId)}
                    >
                      {k.label}
                    </button>
                  ) : (
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                      {k.label}
                    </span>
                  )}
                </div>
                <div className="mono" style={{ fontSize: 21, fontWeight: 800, color: k.tone }}>
                  {k.val}
                </div>
                <div style={{ fontSize: 11.2, color: 'var(--ink-secondary)' }}>{k.sub}</div>
                <DeltaPill curr={k.curr} base={k.base} higherIsBetter={k.goodUp} label={compareLabel} />
              </div>
            ))}
          </div>

          {/* Funnel Visualizer */}
          <div className="card card-pad">
            <div className="section-label">
              <span>Live Acquisition Funnel</span>
              <span className={`pill ${roasHealthy ? 'pill-good' : 'pill-bad'}`}>
                {roasHealthy ? 'Above Break-Even ROAS' : 'Below Break-Even ROAS'}
              </span>
            </div>
            {funnelStages.map((st) => (
              <div key={st.label} className="funnel-row">
                <div style={{ fontSize: 12.8, fontWeight: 700 }}>{st.label}</div>
                <div className="funnel-track">
                  <div className="funnel-bar" style={{ width: `${st.pct}%`, background: st.color }} />
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="mono" style={{ fontSize: 13, fontWeight: 700 }}>
                    {formatNum(st.value, currency)}
                  </div>
                  <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-muted)' }}>
                    {st.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sensitivity Curve */}
          <div className="card card-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              <span className="section-label" style={{ marginBottom: 0 }}>ROAS Sensitivity Curve vs. Break-Even</span>
              <div className="filter-tabs">
                {(['ctr', 'cvr', 'cpm', 'aov', 'freq', 'margin'] as ChartAxis[]).map((ax) => (
                  <button
                    key={ax}
                    type="button"
                    className={`filter-tab ${chartAxis === ax ? 'active' : ''}`}
                    style={{ padding: '4px 10px', fontSize: 11.5 }}
                    onClick={() => setChartAxis(ax)}
                  >
                    {ax.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ height: 250, position: 'relative' }}>
              <canvas ref={canvasRef} />
            </div>
          </div>

          <div className="notice-banner" style={{ fontSize: 12 }}>
            <Info size={15} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong>Model transparency:</strong> Core funnel equations are exact math. The currency switch uses a fixed illustrative rate (`₹80 = $1`, not live FX), and the Ad Fatigue toggle above `3.5x` frequency uses an illustrative penalty curve (`+18%` CPM / `−11%` CTR per 1.0x excess, capped) preserved verbatim from the original engine.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
