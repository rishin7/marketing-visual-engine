import { useEffect, useState } from 'react';
import { ArrowRight, Info, Zap } from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { DIAGNOSTIC_SCENARIOS } from '../data/diagnostics';

export function DiagnosticView() {
  const {
    activeDiagnosticId,
    setActiveDiagnosticId,
    diagnosticNote,
    setDiagnosticNote,
    runAutoDiagnose,
  } = useLearner();

  const scenario =
    DIAGNOSTIC_SCENARIOS.find((s) => s.id === activeDiagnosticId) ?? DIAGNOSTIC_SCENARIOS[0];

  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    const primaryIdx = scenario.nodes.findIndex((n) => n.status === 'primary');
    setSelectedIdx(primaryIdx >= 0 ? primaryIdx : 0);
  }, [scenario.id]);

  const activeNode = scenario.nodes[selectedIdx] ?? scenario.nodes[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1>Campaign Diagnostic Map</h1>
          <p className="page-subtitle">
            Pick a campaign symptom (or diagnose straight from your current Live Simulator sliders) to isolate the bottleneck step-by-step.
          </p>
        </div>
        <button type="button" className="btn btn-warn" onClick={runAutoDiagnose}>
          <Zap size={14} /> Diagnose My Current Simulator
        </button>
      </div>

      {/* Symptom Selector */}
      <div className="filter-tabs" role="tablist" aria-label="Diagnostic Symptoms">
        {DIAGNOSTIC_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            className={`filter-tab ${scenario.id === sc.id ? 'active' : ''}`}
            onClick={() => {
              setActiveDiagnosticId(sc.id);
              setDiagnosticNote('');
            }}
          >
            {sc.symptom}
          </button>
        ))}
      </div>

      {diagnosticNote && (
        <div className="notice-banner warn">
          <Zap size={15} style={{ flexShrink: 0, marginTop: 2 }} />
          <span><strong>{diagnosticNote}</strong></span>
        </div>
      )}

      {/* Interactive Funnel Flowchart */}
      <div className="card card-pad">
        <div className="section-label">
          <span>Interactive Funnel Triage Flowchart (Click any node for its Playbook)</span>
          <span className="pill">Tracks 1–6</span>
        </div>
        <div className="diag-flow">
          {scenario.nodes.map((node, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'stretch', gap: 8, flex: 1 }}>
              <button
                type="button"
                className={`diag-node ${
                  node.status === 'primary'
                    ? 'primary-node'
                    : node.status === 'secondary'
                      ? 'secondary-node'
                      : ''
                } ${idx === selectedIdx ? 'active' : ''}`}
                onClick={() => setSelectedIdx(idx)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)' }}>
                    {node.stage}
                  </span>
                  {node.status === 'primary' && (
                    <span className="pill pill-bad" style={{ fontSize: 9.5, padding: '1px 6px' }}>
                      Inspect 1st
                    </span>
                  )}
                  {node.status === 'secondary' && (
                    <span className="pill pill-warn" style={{ fontSize: 9.5, padding: '1px 6px' }}>
                      Check 2nd
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 14.5, fontWeight: 800 }}>{node.metric}</div>
                <div className="mono" style={{ fontSize: 11.2, color: 'var(--ink-secondary)' }}>
                  {node.benchmark}
                </div>
              </button>
              {idx < scenario.nodes.length - 1 && (
                <div style={{ display: 'flex', alignItems: 'center', color: 'var(--border-strong)', flexShrink: 0 }} className="hide-mobile">
                  <ArrowRight size={16} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Playbook Panel */}
      {activeNode && (
        <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div>
              <div className="section-label" style={{ marginBottom: 2 }}>{activeNode.stage}</div>
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>{activeNode.metric}</h2>
            </div>
            <span className="mono pill pill-info">Rule of thumb: {activeNode.benchmark}</span>
          </div>
          <p style={{ margin: 0, fontSize: 14.2, lineHeight: 1.6, color: 'var(--ink-primary)' }}>
            {activeNode.playbook}
          </p>
        </div>
      )}

      <div className="notice-banner" style={{ fontSize: 12 }}>
        <Info size={15} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          <strong>Benchmark note:</strong> Thresholds shown in diagnostic cards (e.g., Hook &gt; 30%, LPV &gt; 80%, CVR &gt; 2.5%) are illustrative ecommerce/paid-social rules of thumb from the original engine — always compare against your own historical baseline, price point, and channel.
        </span>
      </div>
    </div>
  );
}
