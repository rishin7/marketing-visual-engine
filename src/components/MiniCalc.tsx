import { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { MINI_CALCS } from '../lib/formulas';

interface MiniCalcProps {
  calcId: string;
}

export function MiniCalc({ calcId }: MiniCalcProps) {
  const def = MINI_CALCS[calcId];
  const initialValues = () =>
    Object.fromEntries((def?.inputs ?? []).map((i) => [i.key, i.defaultValue]));

  const [values, setValues] = useState<Record<string, number>>(initialValues);

  if (!def) return null;

  const result = def.compute(values);

  return (
    <div
      style={{
        background: 'var(--bg-hover)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--r-md)',
        padding: 15,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: 13 }}>
          <Calculator size={15} color="var(--brand)" />
          <span>{def.title}</span>
        </div>
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={() => setValues(initialValues())}
          title="Reset inputs"
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
        {def.formulaText}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
        {def.inputs.map((inp) => (
          <label key={inp.key} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink-secondary)' }}>
              {inp.label}
            </span>
            <input
              type="number"
              className="input mono"
              style={{ padding: '6px 9px', fontSize: 12.5 }}
              value={Number.isFinite(values[inp.key]) ? values[inp.key] : 0}
              min={inp.min}
              max={inp.max}
              step={inp.step}
              onChange={(e) => {
                const parsed = parseFloat(e.target.value);
                setValues((prev) => ({
                  ...prev,
                  [inp.key]: Number.isFinite(parsed) ? parsed : 0,
                }));
              }}
            />
          </label>
        ))}
      </div>

      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--brand-border)',
          borderRadius: 'var(--r-sm)',
          padding: '10px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
          <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink-secondary)' }}>
            Computed Result
          </span>
          <span className="mono" style={{ fontSize: 20, fontWeight: 800, color: 'var(--brand)' }}>
            {result.formatted}
          </span>
        </div>
        {result.secondary && (
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
            {result.secondary}
          </div>
        )}
        <div style={{ fontSize: 12, color: 'var(--ink-secondary)', marginTop: 3 }}>
          {result.interpretation}
        </div>
      </div>
    </div>
  );
}
