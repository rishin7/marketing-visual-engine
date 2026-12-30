import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, CheckSquare, Search, Square, Wrench } from 'lucide-react';
import type { Direction, MetricPlaybook } from '../types';

interface MovementPlaybookCardsProps {
  metricId: string;
  metricName: string;
  dir: Direction;
  playbook: MetricPlaybook;
  upSummary?: string;
  downSummary?: string;
  compact?: boolean;
}

export function MovementPlaybookCards({
  metricId,
  metricName,
  dir,
  playbook,
  upSummary,
  downSummary,
  compact = false,
}: MovementPlaybookCardsProps) {
  const [checked, setChecked] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    setChecked(new Set());
  }, [metricId]);

  const toggle = (key: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const renderChecklist = (
    prefix: string,
    items: string[],
    icon: React.ReactNode,
    heading: string,
  ) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <div className="pb-subhead">
        {icon}
        <span>{heading}</span>
      </div>
      <div className="pb-list">
        {items.map((text, idx) => {
          const id = `${prefix}-${idx}`;
          const isDone = checked.has(id);
          return (
            <button
              key={id}
              type="button"
              className={`pb-item ${isDone ? 'done' : ''}`}
              onClick={() => toggle(id)}
              aria-pressed={isDone}
            >
              <span className="pb-check-icon" aria-hidden="true">
                {isDone ? <CheckSquare size={14} /> : <Square size={14} />}
              </span>
              <span>{text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  const upTone = dir === 'lower' ? 'bad' : dir === 'higher' ? 'good' : 'info';
  const downTone = dir === 'lower' ? 'good' : dir === 'higher' ? 'bad' : 'violet';

  const upLabel =
    dir === 'context'
      ? `When ${metricName} Increases / Expands (↑)`
      : `When ${metricName} Increases (↑)`;
  const downLabel =
    dir === 'context'
      ? `When ${metricName} Decreases / Narrows (↓)`
      : `When ${metricName} Decreases (↓)`;

  const upTag =
    dir === 'lower'
      ? 'Watch & fix'
      : dir === 'higher'
        ? 'Verify & scale'
        : 'Shifting up';
  const downTag =
    dir === 'lower'
      ? 'Verify quality'
      : dir === 'higher'
        ? 'Diagnose & fix'
        : 'Shifting down';

  return (
    <div className={compact ? 'pb-stack' : 'explorer-grid'}>
      <div className={`pb-card pb-${upTone}`}>
        <div className="pb-header">
          <div className="pb-title">
            <ArrowUp size={15} />
            <span>{upLabel}</span>
          </div>
          <span
            className={`pill ${
              upTone === 'good'
                ? 'pill-good'
                : upTone === 'bad'
                  ? 'pill-bad'
                  : 'pill-info'
            }`}
            style={{ fontSize: 10 }}
          >
            {upTag}
          </span>
        </div>
        {upSummary && <div className="pb-summary">{upSummary}</div>}
        {renderChecklist('up-c', playbook.whenUp.checks, <Search size={12} />, 'What to check first')}
        {renderChecklist('up-a', playbook.whenUp.actions, <Wrench size={12} />, 'What to do next')}
      </div>

      <div className={`pb-card pb-${downTone}`}>
        <div className="pb-header">
          <div className="pb-title">
            <ArrowDown size={15} />
            <span>{downLabel}</span>
          </div>
          <span
            className={`pill ${
              downTone === 'good'
                ? 'pill-good'
                : downTone === 'bad'
                  ? 'pill-bad'
                  : 'pill-violet'
            }`}
            style={{ fontSize: 10 }}
          >
            {downTag}
          </span>
        </div>
        {downSummary && <div className="pb-summary">{downSummary}</div>}
        {renderChecklist('dn-c', playbook.whenDown.checks, <Search size={12} />, 'What to check first')}
        {renderChecklist('dn-a', playbook.whenDown.actions, <Wrench size={12} />, 'What to do next')}
      </div>
    </div>
  );
}
