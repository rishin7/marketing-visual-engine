import { useState } from 'react';
import { ArrowDown, ArrowUp, BookOpen, Sliders } from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { DEP_EDGES, DEP_NODES, EXPLORER_METRICS } from '../data/explorer';
import { TERM_PLAYBOOKS } from '../data/playbooks';
import { TERM_BY_EXP_ID } from '../data/terms';
import { MovementPlaybookCards } from '../components/MovementPlaybookCards';
import type { RippleChipTone } from '../types';

function chipTone(tone: RippleChipTone): string {
  if (tone === 'good') return 'pill-good';
  if (tone === 'bad') return 'pill-bad';
  if (tone === 'warn') return 'pill-warn';
  return '';
}

export function ExplorerView() {
  const {
    activeExplorerId,
    setActiveExplorerId,
    jumpToSimulatorLever,
    openTerm,
  } = useLearner();

  const [tiltMode, setTiltMode] = useState<'base' | 'num' | 'den'>('base');

  const metric =
    EXPLORER_METRICS.find((m) => m.id === activeExplorerId) ?? EXPLORER_METRICS[0];
  const linkedTerm = TERM_BY_EXP_ID[metric.id];

  const upstream = new Set<string>();
  const downstream = new Set<string>();
  for (const [from, to] of DEP_EDGES) {
    if (to === metric.id) upstream.add(from);
    if (from === metric.id) downstream.add(to);
  }
  const nodeMap = Object.fromEntries(DEP_NODES.map((n) => [n.id, n]));

  const dirCls =
    metric.direction === 'higher'
      ? 'pill-good'
      : metric.direction === 'lower'
        ? 'pill-bad'
        : 'pill-warn';

  const beamAngle = tiltMode === 'num' ? -9 : tiltMode === 'den' ? 9 : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1>When ↑ / When ↓ Dependency Explorer</h1>
          <p className="page-subtitle">
            Exact 16-node causal map and all 18 core metrics — click any node or pill to see what moves upstream, downstream, and why.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {metric.simLever && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => jumpToSimulatorLever(metric.simLever!)}
            >
              <Sliders size={13} /> Test in Live Simulator
            </button>
          )}
          {linkedTerm && (
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => openTerm(linkedTerm.id)}
            >
              <BookOpen size={13} /> Full Lesson
            </button>
          )}
        </div>
      </div>

      {/* Interactive 16-Node SVG Graph */}
      <div className="card card-pad" style={{ overflowX: 'auto' }}>
        <div className="section-label">
          <span>Interactive Cause &amp; Effect Map (Click any node)</span>
          <div style={{ display: 'flex', gap: 12, textTransform: 'none', fontWeight: 600, fontSize: 11.5 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--svg-up)' }} />
              Upstream Driver
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--svg-sel-fill)' }} />
              Selected
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--svg-down)' }} />
              Downstream Ripple
            </span>
          </div>
        </div>

        <svg
          viewBox="0 0 940 250"
          style={{ width: '100%', minWidth: 680, height: 'auto', display: 'block', userSelect: 'none' }}
          role="img"
          aria-label="Marketing metrics dependency graph"
        >
          <defs>
            <marker id="arr-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" style={{ fill: 'var(--svg-edge-dim)' }} />
            </marker>
            <marker id="arr-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" style={{ fill: 'var(--svg-up)' }} />
            </marker>
            <marker id="arr-down" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" style={{ fill: 'var(--svg-down)' }} />
            </marker>
          </defs>

          {DEP_EDGES.map(([from, to], idx) => {
            const a = nodeMap[from];
            const b = nodeMap[to];
            if (!a || !b) return null;
            const isUp = to === metric.id;
            const isDown = from === metric.id;
            const stroke = isUp ? 'var(--svg-up)' : isDown ? 'var(--svg-down)' : 'var(--svg-edge-dim)';
            const mk = isUp ? 'url(#arr-up)' : isDown ? 'url(#arr-down)' : 'url(#arr-dim)';
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const len = Math.hypot(dx, dy) || 1;
            const x1 = a.x + (dx / len) * 46;
            const y1 = a.y + (dy / len) * 19;
            const x2 = b.x - (dx / len) * 50;
            const y2 = b.y - (dy / len) * 21;
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                style={{ stroke }}
                strokeWidth={isUp || isDown ? 2.4 : 1.3}
                markerEnd={mk}
              />
            );
          })}

          {DEP_NODES.map((n) => {
            const isSel = n.id === metric.id;
            const isUp = upstream.has(n.id);
            const isDown = downstream.has(n.id);
            const fill = isSel
              ? 'var(--svg-sel-fill)'
              : isUp
                ? 'var(--svg-up-fill)'
                : isDown
                  ? 'var(--svg-down-fill)'
                  : 'var(--svg-node-bg)';
            const stroke = isSel
              ? 'var(--svg-sel-stroke)'
              : isUp
                ? 'var(--svg-up)'
                : isDown
                  ? 'var(--svg-down)'
                  : 'var(--svg-node-stroke)';
            const txt = isSel ? '#FFFFFF' : 'var(--svg-node-text)';
            return (
              <g
                key={n.id}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  setActiveExplorerId(n.id);
                  setTiltMode('base');
                }}
              >
                <rect
                  x={n.x - 46}
                  y={n.y - 18}
                  width={92}
                  height={36}
                  rx={9}
                  style={{ fill, stroke }}
                  strokeWidth={isSel ? 2.2 : 1.4}
                />
                <text
                  x={n.x}
                  y={n.y + 4.5}
                  textAnchor="middle"
                  style={{ fill: txt }}
                  fontSize={12}
                  fontWeight={isSel ? 700 : 600}
                  fontFamily="Inter, sans-serif"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* All 18 Metric Pills */}
      <div className="filter-tabs" role="tablist" aria-label="18 Core Metrics">
        {EXPLORER_METRICS.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`filter-tab ${metric.id === m.id ? 'active' : ''}`}
            onClick={() => {
              setActiveExplorerId(m.id);
              setTiltMode('base');
            }}
          >
            {m.name}
          </button>
        ))}
      </div>

      {/* Metric Formula See-Saw Stage */}
      <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div className="chip-row" style={{ marginBottom: 6 }}>
              <span className={`pill ${dirCls}`}>{metric.dirLabel}</span>
              {metric.simLever && <span className="pill pill-brand">Interactive in Simulator</span>}
            </div>
            <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
              {metric.name} <span style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink-secondary)' }}>— {metric.full}</span>
            </h2>
          </div>
          <div className="formula-box">{metric.formula}</div>
        </div>

        {/* Formula See-Saw */}
        <div
          style={{
            padding: 16,
            borderRadius: 'var(--r-md)',
            background: 'var(--bg-hover)',
            border: '1px solid var(--border-default)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-secondary)' }}>
              Interactive Formula See-Saw — see what shifts the number:
            </span>
            <div className="filter-tabs">
              <button type="button" className={`filter-tab ${tiltMode === 'base' ? 'active' : ''}`} style={{ padding: '4px 10px', fontSize: 11.5 }} onClick={() => setTiltMode('base')}>
                Baseline
              </button>
              <button type="button" className={`filter-tab ${tiltMode === 'num' ? 'active' : ''}`} style={{ padding: '4px 10px', fontSize: 11.5 }} onClick={() => setTiltMode('num')}>
                {metric.numLabel} ↑
              </button>
              <button type="button" className={`filter-tab ${tiltMode === 'den' ? 'active' : ''}`} style={{ padding: '4px 10px', fontSize: 11.5 }} onClick={() => setTiltMode('den')}>
                {metric.denLabel} ↑
              </button>
            </div>
          </div>

          <div style={{ maxWidth: 480, margin: '8px auto 6px', width: '100%', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 700, marginBottom: 34 }}>
              <span style={{ color: 'var(--info)' }}>Numerator: {metric.numLabel}</span>
              <span style={{ color: 'var(--violet)' }}>Denominator: {metric.denLabel}</span>
            </div>
            <div style={{ position: 'relative', padding: '14px 0 10px' }}>
              <div className="see-saw-beam" style={{ transform: `rotate(${beamAngle}deg)` }} />
              <div
                style={{
                  width: 0,
                  height: 0,
                  margin: '2px auto 0',
                  borderLeft: '9px solid transparent',
                  borderRight: '9px solid transparent',
                  borderBottom: '12px solid var(--border-strong)',
                }}
              />
            </div>
          </div>

          <div className="mono" style={{ textAlign: 'center', fontSize: 13.5, fontWeight: 700, padding: '8px 12px', background: 'var(--bg-surface)', borderRadius: 8, border: '1px solid var(--border-default)' }}>
            {tiltMode === 'base'
              ? metric.mathBase
              : tiltMode === 'num'
                ? metric.mathNumUp
                : metric.mathDenUp}
          </div>
        </div>

        {/* When Up / When Down Side-by-Side */}
        <div className="explorer-grid">
          <div className="card card-pad" style={{ borderTop: `3px solid ${metric.direction === 'lower' ? 'var(--bad)' : 'var(--good)'}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 15.5, fontWeight: 800, marginBottom: 10 }}>
              <ArrowUp size={17} /> When {metric.name} Increases (↑)
            </div>
            <div className="chip-row" style={{ marginBottom: 12 }}>
              {metric.up.ripples.map(([label, tone], i) => (
                <span key={i} className={`pill mono ${chipTone(tone)}`}>
                  {label}
                </span>
              ))}
            </div>
            <div className="section-label" style={{ marginBottom: 4 }}>What usually caused it</div>
            <ul style={{ margin: '0 0 12px', paddingLeft: 18, fontSize: 13.2, color: 'var(--ink-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {metric.up.reality.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
            <div className="notice-banner good" style={{ fontSize: 12.6 }}>
              <div><strong>Action:</strong> {metric.up.action}</div>
            </div>
          </div>

          <div className="card card-pad" style={{ borderTop: `3px solid ${metric.direction === 'lower' ? 'var(--good)' : 'var(--bad)'}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 15.5, fontWeight: 800, marginBottom: 10 }}>
              <ArrowDown size={17} /> When {metric.name} Decreases (↓)
            </div>
            <div className="chip-row" style={{ marginBottom: 12 }}>
              {metric.down.ripples.map(([label, tone], i) => (
                <span key={i} className={`pill mono ${chipTone(tone)}`}>
                  {label}
                </span>
              ))}
            </div>
            <div className="section-label" style={{ marginBottom: 4 }}>What usually caused it</div>
            <ul style={{ margin: '0 0 12px', paddingLeft: 18, fontSize: 13.2, color: 'var(--ink-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {metric.down.reality.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
            <div className="notice-banner" style={{ fontSize: 12.6 }}>
              <div><strong>Action:</strong> {metric.down.action}</div>
            </div>
          </div>
        </div>

        {/* Interactive What to Check & What to Do Playbook */}
        {linkedTerm && TERM_PLAYBOOKS[linkedTerm.id] && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 6 }}>
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>What to Check &amp; Do When {metric.name} Moves (Interactive Checklist)</span>
              <span style={{ textTransform: 'none', fontWeight: 500, fontSize: 11.5 }}>
                Tick off steps while diagnosing a campaign
              </span>
            </div>
            <MovementPlaybookCards
              metricId={`exp-${metric.id}`}
              metricName={metric.name}
              dir={metric.direction}
              playbook={TERM_PLAYBOOKS[linkedTerm.id]}
            />
          </div>
        )}
      </div>
    </div>
  );
}
