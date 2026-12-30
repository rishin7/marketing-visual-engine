import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  GitBranch,
  Sliders,
  X,
} from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { ALL_TERMS, TERM_MAP } from '../data/terms';
import { TRACK_MAP } from '../data/tracks';
import { buildLessonQuickCheck } from '../lib/quizGen';
import { formatIntervalLabel } from '../lib/srs';
import { MiniCalc } from './MiniCalc';
import type { SrsRating } from '../types';

export function TermDrawer() {
  const {
    activeTermId,
    closeTerm,
    openTerm,
    state,
    toggleBookmark,
    toggleMastered,
    reviewTerm,
    saveNote,
    jumpToSimulatorLever,
    jumpToExplorer,
    getTermStatus,
  } = useLearner();

  const term = activeTermId ? TERM_MAP[activeTermId] : null;
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setSelectedOpt(null);
    setNoteDraft(activeTermId ? (state.notes[activeTermId] ?? '') : '');
    setSavedNotice(false);
  }, [activeTermId, state.notes]);

  const quickCheck = useMemo(
    () => (term ? buildLessonQuickCheck(term, ALL_TERMS) : null),
    [term],
  );

  if (!term) return null;

  const track = TRACK_MAP[term.trackId];
  const isBookmarked = state.bookmarks.includes(term.id);
  const status = getTermStatus(term.id);
  const srs = state.progress[term.id];

  const dirBadge =
    term.dir === 'higher'
      ? { cls: 'pill-good', text: '↑ Higher usually better' }
      : term.dir === 'lower'
        ? { cls: 'pill-bad', text: '↓ Lower usually better' }
        : { cls: 'pill-warn', text: '⚖ Context-dependent' };

  const statusBadge =
    status === 'mastered'
      ? { cls: 'pill-good', text: 'Mastered' }
      : status === 'reviewing'
        ? { cls: 'pill-info', text: 'Reviewing' }
        : status === 'learning'
          ? { cls: 'pill-warn', text: 'Learning' }
          : { cls: '', text: 'New' };

  const ratings: { r: SrsRating; label: string; cls: string }[] = [
    { r: 1, label: 'Again', cls: 'btn-danger' },
    { r: 2, label: 'Hard', cls: 'btn-warn' },
    { r: 3, label: 'Good', cls: 'btn-primary' },
    { r: 4, label: 'Easy', cls: 'btn-good' },
  ];

  return (
    <div
      className="backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-term-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeTerm();
      }}
    >
      <div className="drawer">
        <div className="drawer-header">
          <div style={{ minWidth: 0 }}>
            <div className="chip-row" style={{ marginBottom: 8 }}>
              <span className="pill pill-brand">{track?.shortTitle ?? term.trackId}</span>
              <span className={`pill ${dirBadge.cls}`}>{dirBadge.text}</span>
              <span className="pill">{term.difficulty}</span>
              <span className={`pill ${statusBadge.cls}`}>{statusBadge.text}</span>
            </div>
            <h2
              id="drawer-term-title"
              style={{ margin: 0, fontSize: 21, fontWeight: 800, letterSpacing: '-0.02em' }}
            >
              {term.term}
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => toggleBookmark(term.id)}
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark term'}
            >
              {isBookmarked ? <BookmarkCheck size={15} color="var(--brand)" /> : <Bookmark size={15} />}
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={closeTerm}
              aria-label="Close lesson drawer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          {/* Plain Summary & Deep Explanation */}
          <section>
            <div
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: 'var(--ink-primary)',
                marginBottom: 8,
              }}
            >
              {term.plainSummary}
            </div>
            <p style={{ margin: 0, fontSize: 13.8, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
              {term.explanation}
            </p>
          </section>

          {/* Interactive Lab Jump Links */}
          {(term.simLever || term.expId) && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {term.simLever && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => jumpToSimulatorLever(term.simLever!)}
                >
                  <Sliders size={13} /> Open in Live Simulator
                </button>
              )}
              {term.expId && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => jumpToExplorer(term.expId!)}
                >
                  <ArrowUpDown size={13} /> Explore When ↑ / When ↓ Graph
                </button>
              )}
            </div>
          )}

          {/* Why It Matters */}
          <section className="card card-pad" style={{ background: 'var(--bg-hover)', padding: 14 }}>
            <div className="section-label" style={{ marginBottom: 4 }}>Why It Matters</div>
            <div style={{ fontSize: 13.5, color: 'var(--ink-primary)' }}>{term.whyItMatters}</div>
          </section>

          {/* Formula & Variables */}
          {term.formula && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="section-label" style={{ marginBottom: 0 }}>Formula Breakdown</div>
              <div className="formula-box">{term.formula}</div>
              {term.formulaVars && term.formulaVars.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {term.formulaVars.map((fv, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        gap: 10,
                        fontSize: 12.8,
                        padding: '6px 10px',
                        borderRadius: 'var(--r-xs)',
                        background: 'var(--bg-hover)',
                        border: '1px solid var(--border-default)',
                      }}
                    >
                      <span className="mono" style={{ fontWeight: 700, minWidth: 110 }}>
                        {fv.termId && TERM_MAP[fv.termId] ? (
                          <button
                            type="button"
                            className="term-link-btn"
                            onClick={() => openTerm(fv.termId!)}
                          >
                            {fv.symbol}
                          </button>
                        ) : (
                          fv.symbol
                        )}
                      </span>
                      <span style={{ color: 'var(--ink-secondary)' }}>{fv.meaning}</span>
                    </div>
                  ))}
                </div>
              )}
              {term.calcId && <MiniCalc calcId={term.calcId} />}
            </section>
          )}

          {/* Worked Example */}
          <section className="card card-pad" style={{ background: 'var(--good-soft)', borderColor: 'var(--good-border)', padding: 14 }}>
            <div className="section-label" style={{ color: 'var(--good)', marginBottom: 6 }}>
              Worked Example
            </div>
            <div style={{ fontSize: 13.2, color: '#064e3b' }}>{term.example.scenario}</div>
            {term.example.calculation && (
              <div
                className="mono"
                style={{
                  marginTop: 8,
                  fontSize: 12.2,
                  background: 'rgba(255,255,255,0.75)',
                  padding: '6px 10px',
                  borderRadius: 'var(--r-xs)',
                  color: '#065f46',
                }}
              >
                {term.example.calculation}
              </div>
            )}
            <div style={{ marginTop: 7, fontSize: 13.2, fontWeight: 700, color: '#065f46' }}>
              Result: {term.example.result}
            </div>
          </section>

          {/* When Up / When Down */}
          {(term.whenUp || term.whenDown) && (
            <div className="grid-2" style={{ gap: 10 }}>
              {term.whenUp && (
                <div style={{ padding: 12, borderRadius: 'var(--r-sm)', border: '1px solid var(--info-border)', background: 'var(--info-soft)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, fontWeight: 700, color: 'var(--info)', marginBottom: 4 }}>
                    <ArrowUp size={13} /> When this increases (↑)
                  </div>
                  <div style={{ fontSize: 12.5, color: '#0c4a6e' }}>{term.whenUp}</div>
                </div>
              )}
              {term.whenDown && (
                <div style={{ padding: 12, borderRadius: 'var(--r-sm)', border: '1px solid var(--violet-border)', background: 'var(--violet-soft)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, fontWeight: 700, color: 'var(--violet)', marginBottom: 4 }}>
                    <ArrowDown size={13} /> When this decreases (↓)
                  </div>
                  <div style={{ fontSize: 12.5, color: '#4c1d95' }}>{term.whenDown}</div>
                </div>
              )}
            </div>
          )}

          {/* Cause & Effect Ripples */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <GitBranch size={13} /> Cause &amp; Effect Ripples
              </span>
            </div>
            {term.ripples.map((r, i) => (
              <div
                key={i}
                style={{
                  padding: '10px 12px',
                  borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--border-default)',
                  background: 'var(--bg-surface)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 3 }}>
                  <span className="mono" style={{ fontSize: 12.3, fontWeight: 700 }}>
                    {r.statement}
                  </span>
                  <span
                    className={`pill ${
                      r.type === 'math'
                        ? 'pill-brand'
                        : r.type === 'directional'
                          ? 'pill-warn'
                          : ''
                    }`}
                    style={{ fontSize: 10 }}
                  >
                    {r.type === 'math'
                      ? 'Exact Math'
                      : r.type === 'directional'
                        ? 'Typical Pattern'
                        : 'Context'}
                  </span>
                </div>
                <div style={{ fontSize: 12.6, color: 'var(--ink-secondary)' }}>
                  {r.explanation}
                </div>
              </div>
            ))}
          </section>

          {/* Common Mistake */}
          <section className="notice-banner warn">
            <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Common Mistake:</strong> {term.commonMistake}
            </div>
          </section>

          {/* Quick Check */}
          {quickCheck && (
            <section className="card card-pad" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 9 }}>
              <div className="section-label" style={{ marginBottom: 0 }}>Quick Check</div>
              <div style={{ fontSize: 13.5, fontWeight: 700 }}>{quickCheck.question}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {quickCheck.options.map((opt, idx) => {
                  const picked = selectedOpt !== null;
                  const isCorrect = idx === quickCheck.correctIndex;
                  const cls = picked
                    ? isCorrect
                      ? 'correct'
                      : idx === selectedOpt
                        ? 'wrong'
                        : ''
                    : '';
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`quiz-option ${cls}`}
                      style={{ padding: '9px 11px', fontSize: 12.6 }}
                      disabled={picked}
                      onClick={() => setSelectedOpt(idx)}
                    >
                      <span className="mono" style={{ fontWeight: 700, fontSize: 11.5 }}>
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {selectedOpt !== null && (
                <div
                  className={`notice-banner ${selectedOpt === quickCheck.correctIndex ? 'good' : 'bad'}`}
                  style={{ fontSize: 12.2 }}
                >
                  <div>
                    <strong>
                      {selectedOpt === quickCheck.correctIndex ? 'Correct! ' : 'Not quite — '}
                    </strong>
                    {quickCheck.explanation}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Personal Notes */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="section-label" style={{ marginBottom: 0 }}>Personal Study Notes</div>
            <textarea
              className="textarea"
              placeholder="Write your own example, product metric, or memory hook…"
              value={noteDraft}
              onChange={(e) => {
                setNoteDraft(e.target.value);
                setSavedNotice(false);
              }}
            />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 11.5, color: 'var(--good)' }}>
                {savedNotice ? 'Note saved locally.' : ''}
              </span>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  saveNote(term.id, noteDraft);
                  setSavedNotice(true);
                }}
              >
                Save Note
              </button>
            </div>
          </section>

          {/* Related Terms */}
          {term.relatedIds.length > 0 && (
            <section>
              <div className="section-label">Related Terms</div>
              <div className="chip-row">
                {term.relatedIds
                  .filter((id) => TERM_MAP[id])
                  .map((id) => (
                    <button
                      key={id}
                      type="button"
                      className="btn btn-sm"
                      onClick={() => openTerm(id)}
                    >
                      {TERM_MAP[id].term}
                    </button>
                  ))}
              </div>
            </section>
          )}
        </div>

        {/* SRS Rating Footer */}
        <div className="drawer-footer">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {ratings.map(({ r, label, cls }) => (
              <button
                key={r}
                type="button"
                className={`btn btn-sm ${cls}`}
                onClick={() => reviewTerm(term.id, r)}
              >
                {label}{' '}
                <span className="mono" style={{ opacity: 0.85, fontSize: 10.5 }}>
                  {formatIntervalLabel(r, srs)}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className={`btn btn-sm ${status === 'mastered' ? 'btn-good' : ''}`}
            onClick={() => toggleMastered(term.id)}
          >
            <CheckCircle2 size={14} />
            {status === 'mastered' ? 'Mastered' : 'Mark Mastered'}
          </button>
        </div>
      </div>
    </div>
  );
}
