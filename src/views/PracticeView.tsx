import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Info,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { DIAGNOSTIC_SCENARIOS } from '../data/diagnostics';
import { CAUSE_EFFECT_QUIZZES } from '../data/quizzes';
import { ALL_TERMS, TERM_MAP } from '../data/terms';
import { TRACK_MAP, TRACKS } from '../data/tracks';
import {
  DIAGNOSTIC_TRACK_IDS,
  generateDiagnosticQuestions,
  generateFormulaLabQuestions,
  generateTermMatchQuestions,
  hasFormulaTemplatesForTrack,
} from '../lib/quizGen';
import { getTrackTerms } from '../lib/search';
import { formatIntervalLabel } from '../lib/srs';
import type { QuizItem, SrsRating } from '../types';

type QuizMode = 'mixed' | 'cause-effect' | 'term-match' | 'formula-lab' | 'diagnostic';

export function PracticeView() {
  const {
    state,
    practiceTab,
    setPracticeTab,
    practiceTrackFilter,
    setPracticeTrackFilter,
    dueTermIds,
    reviewTerm,
    queueForReview,
    recordQuizAttempt,
    openTerm,
  } = useLearner();

  // ===== FLASHCARD STATE =====
  const [deckScope, setDeckScope] = useState<'due' | 'track' | 'new'>('track');
  const [cardPromptType, setCardPromptType] = useState<'term' | 'definition' | 'ripple'>('term');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  const flashDeck = useMemo(() => {
    const base =
      practiceTrackFilter === 'all'
        ? ALL_TERMS
        : getTrackTerms(ALL_TERMS, practiceTrackFilter);
    if (deckScope === 'due') {
      const dueSet = new Set(dueTermIds);
      return base.filter((t) => dueSet.has(t.id));
    }
    if (deckScope === 'new') {
      return base.filter((t) => !state.progress[t.id] || state.progress[t.id].status === 'new');
    }
    return base;
  }, [practiceTrackFilter, deckScope, dueTermIds, state.progress]);

  const activeCard = flashDeck.length > 0 ? flashDeck[cardIdx % flashDeck.length] : null;

  // ===== QUIZ STUDIO STATE =====
  const [quizMode, setQuizMode] = useState<QuizMode>('mixed');
  const [quizCount, setQuizCount] = useState<number>(10);
  const [activeQuiz, setActiveQuiz] = useState<QuizItem[] | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [qScore, setQScore] = useState(0);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [quizDone, setQuizDone] = useState(false);

  const diagAvailable =
    practiceTrackFilter === 'all' || DIAGNOSTIC_TRACK_IDS.has(practiceTrackFilter);
  const formulaAvailable = hasFormulaTemplatesForTrack(practiceTrackFilter);

  const startQuiz = () => {
    const seed = Date.now();
    let pool: QuizItem[] = [];

    if (quizMode === 'cause-effect') {
      const filtered =
        practiceTrackFilter === 'all'
          ? CAUSE_EFFECT_QUIZZES
          : CAUSE_EFFECT_QUIZZES.filter((q) => q.trackId === practiceTrackFilter);
      pool = [...filtered].sort(() => Math.random() - 0.5).slice(0, quizCount);
    } else if (quizMode === 'term-match') {
      pool = generateTermMatchQuestions(ALL_TERMS, practiceTrackFilter, quizCount, seed);
    } else if (quizMode === 'formula-lab') {
      pool = generateFormulaLabQuestions(practiceTrackFilter, quizCount, seed);
    } else if (quizMode === 'diagnostic') {
      pool = diagAvailable
        ? generateDiagnosticQuestions(DIAGNOSTIC_SCENARIOS, quizCount, seed)
        : [];
    } else {
      const ce = (
        practiceTrackFilter === 'all'
          ? CAUSE_EFFECT_QUIZZES
          : CAUSE_EFFECT_QUIZZES.filter((q) => q.trackId === practiceTrackFilter)
      )
        .slice()
        .sort(() => Math.random() - 0.5);
      const tm = generateTermMatchQuestions(ALL_TERMS, practiceTrackFilter, quizCount, seed);
      const fl = generateFormulaLabQuestions(practiceTrackFilter, Math.ceil(quizCount / 3), seed + 1);
      const dg = diagAvailable
        ? generateDiagnosticQuestions(DIAGNOSTIC_SCENARIOS, 2, seed + 2)
        : [];
      pool = [...ce.slice(0, Math.ceil(quizCount * 0.45)), ...fl, ...dg, ...tm]
        .slice(0, quizCount)
        .sort(() => Math.random() - 0.5);
    }

    setActiveQuiz(pool);
    setQIdx(0);
    setPickedOpt(null);
    setQScore(0);
    setMissedIds([]);
    setQuizDone(false);
  };

  const handleGradeCard = (rating: SrsRating) => {
    if (!activeCard) return;
    reviewTerm(activeCard.id, rating);
    setSessionReviewed((n) => n + 1);
    setFlipped(false);
    setCardIdx((i) => i + 1);
  };

  const currentQ = activeQuiz && activeQuiz[qIdx] ? activeQuiz[qIdx] : null;

  const handlePickAnswer = (idx: number) => {
    if (!currentQ || pickedOpt !== null) return;
    setPickedOpt(idx);
    const correct = idx === currentQ.correctIndex;
    if (correct) setQScore((s) => s + 1);
    else if (currentQ.termId) {
      setMissedIds((prev) => Array.from(new Set([...prev, currentQ.termId!])));
    }
  };

  const handleNextQ = () => {
    if (!activeQuiz) return;
    if (qIdx + 1 >= activeQuiz.length) {
      setQuizDone(true);
      if (missedIds.length > 0) {
        queueForReview(missedIds);
      }
      recordQuizAttempt({
        mode: quizMode,
        trackId: practiceTrackFilter,
        score: qScore,
        total: activeQuiz.length,
        missedTermIds: missedIds,
      });
    } else {
      setQIdx((i) => i + 1);
      setPickedOpt(null);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1>Practice &amp; Spaced Review</h1>
          <p className="page-subtitle">
            Build long-term recall with SM-2 flashcards and test exact math + cause-and-effect intuition across every track.
          </p>
        </div>
        <div className="filter-tabs">
          <button
            type="button"
            id="tab-flashcards"
            className={`filter-tab ${practiceTab === 'flashcards' ? 'active' : ''}`}
            onClick={() => setPracticeTab('flashcards')}
          >
            <Layers size={13} style={{ verticalAlign: -2, marginRight: 5 }} />
            Flashcards ({dueTermIds.length} due)
          </button>
          <button
            type="button"
            id="tab-quiz"
            className={`filter-tab ${practiceTab === 'quiz' ? 'active' : ''}`}
            onClick={() => setPracticeTab('quiz')}
          >
            <Brain size={13} style={{ verticalAlign: -2, marginRight: 5 }} />
            Quiz Studio
          </button>
        </div>
      </div>

      {/* Shared Track Selector */}
      <div className="card card-pad" style={{ padding: 12, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, fontWeight: 600 }}>
          <span>Track:</span>
          <select
            className="select"
            style={{ width: 'auto', minWidth: 220, padding: '6px 10px' }}
            value={practiceTrackFilter}
            onChange={(e) => {
              setPracticeTrackFilter(e.target.value);
              setCardIdx(0);
              setFlipped(false);
              setActiveQuiz(null);
            }}
          >
            <option value="all">All 12 Tracks ({ALL_TERMS.length} terms)</option>
            {TRACKS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title} ({getTrackTerms(ALL_TERMS, t.id).length})
              </option>
            ))}
          </select>
        </label>

        {practiceTab === 'flashcards' && (
          <>
            <select
              className="select"
              style={{ width: 'auto', padding: '6px 10px' }}
              value={deckScope}
              onChange={(e) => {
                setDeckScope(e.target.value as 'due' | 'track' | 'new');
                setCardIdx(0);
                setFlipped(false);
              }}
              aria-label="Deck scope"
            >
              <option value="track">All in Track</option>
              <option value="due">Due for Review ({dueTermIds.length})</option>
              <option value="new">New Unseen Terms</option>
            </select>
            <select
              className="select"
              style={{ width: 'auto', padding: '6px 10px' }}
              value={cardPromptType}
              onChange={(e) => {
                setCardPromptType(e.target.value as 'term' | 'definition' | 'ripple');
                setFlipped(false);
              }}
              aria-label="Card prompt style"
            >
              <option value="term">Term → Meaning</option>
              <option value="definition">Meaning → Term</option>
              <option value="ripple">Ripple Cause &amp; Effect</option>
            </select>
            <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)', marginLeft: 'auto' }}>
              Reviewed this session: {sessionReviewed}
            </span>
          </>
        )}
      </div>

      {/* FLASHCARD VIEW */}
      {practiceTab === 'flashcards' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {!activeCard ? (
            <div className="card card-pad" style={{ textAlign: 'center', padding: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <CheckCircle2 size={32} color="var(--good)" />
              <div style={{ fontSize: 16, fontWeight: 700 }}>
                {deckScope === 'due' ? 'You are all caught up on reviews!' : 'No cards left in this filter.'}
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setDeckScope('track')}
              >
                Practice All Terms in Track
              </button>
            </div>
          ) : (
            <>
              <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--ink-muted)' }} className="mono">
                Card {(cardIdx % flashDeck.length) + 1} of {flashDeck.length} · Click card to flip
              </div>

              <div className="flashcard-scene">
                <div
                  className={`flashcard-inner ${flipped ? 'flipped' : ''}`}
                  onClick={() => setFlipped((f) => !f)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      setFlipped((f) => !f);
                    }
                  }}
                >
                  {/* Front */}
                  <div className="flashcard-face">
                    <div className="chip-row" style={{ justifyContent: 'space-between' }}>
                      <span className="pill pill-brand">{TRACK_MAP[activeCard.trackId]?.shortTitle}</span>
                      <span className="pill">{cardPromptType === 'term' ? 'Recall meaning & ripples' : cardPromptType === 'definition' ? 'Recall term name' : 'Recall cause & effect'}</span>
                    </div>

                    <div style={{ textAlign: 'center', padding: '18px 8px' }}>
                      {cardPromptType === 'term' && (
                        <>
                          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.025em' }}>
                            {activeCard.term}
                          </div>
                          {activeCard.formula && (
                            <div className="mono" style={{ marginTop: 10, fontSize: 12.5, color: 'var(--ink-muted)' }}>
                              Has formula · Think of it before flipping
                            </div>
                          )}
                        </>
                      )}
                      {cardPromptType === 'definition' && (
                        <div style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.5 }}>
                          “{activeCard.plainSummary}”
                        </div>
                      )}
                      {cardPromptType === 'ripple' && (
                        <>
                          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-muted)', marginBottom: 8 }}>
                            What happens when this changes?
                          </div>
                          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>
                            {activeCard.term}
                          </div>
                          <div style={{ marginTop: 8, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                            Predict When ↑ / When ↓ before flipping.
                          </div>
                        </>
                      )}
                    </div>

                    <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--ink-muted)' }}>
                      Click or press Space to reveal answer
                    </div>
                  </div>

                  {/* Back */}
                  <div className="flashcard-face flashcard-back">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <strong style={{ fontSize: 17 }}>{activeCard.term}</strong>
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            openTerm(activeCard.id);
                          }}
                        >
                          Full Lesson →
                        </button>
                      </div>
                      <div style={{ fontSize: 13.8, color: 'var(--ink-primary)' }}>
                        {activeCard.plainSummary}
                      </div>
                      {activeCard.formula && (
                        <div className="formula-box" style={{ fontSize: 12.2, padding: '8px 10px' }}>
                          {activeCard.formula}
                        </div>
                      )}
                      {activeCard.whenUp && (
                        <div style={{ fontSize: 12.5, color: 'var(--info)', background: 'var(--info-soft)', padding: '7px 10px', borderRadius: 8 }}>
                          <strong>When ↑:</strong> {activeCard.whenUp}
                        </div>
                      )}
                      {activeCard.whenDown && (
                        <div style={{ fontSize: 12.5, color: 'var(--violet)', background: 'var(--violet-soft)', padding: '7px 10px', borderRadius: 8 }}>
                          <strong>When ↓:</strong> {activeCard.whenDown}
                        </div>
                      )}
                      <div style={{ fontSize: 12.2, color: 'var(--ink-secondary)' }}>
                        <strong>Example:</strong> {activeCard.example.result}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8 }}>
                {!flipped ? (
                  <button type="button" className="btn btn-primary" onClick={() => setFlipped(true)}>
                    Show Answer
                  </button>
                ) : (
                  ([
                    { r: 1 as SrsRating, label: 'Again', cls: 'btn-danger' },
                    { r: 2 as SrsRating, label: 'Hard', cls: 'btn-warn' },
                    { r: 3 as SrsRating, label: 'Good', cls: 'btn-primary' },
                    { r: 4 as SrsRating, label: 'Easy', cls: 'btn-good' },
                  ]).map(({ r, label, cls }) => (
                    <button
                      key={r}
                      type="button"
                      className={`btn ${cls}`}
                      onClick={() => handleGradeCard(r)}
                    >
                      {label}{' '}
                      <span className="mono" style={{ fontSize: 11, opacity: 0.85 }}>
                        {formatIntervalLabel(r, state.progress[activeCard.id])}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* QUIZ STUDIO VIEW */}
      {practiceTab === 'quiz' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {!activeQuiz && (
            <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <h2 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 800 }}>Configure Quiz Session</h2>
                <p style={{ margin: 0, fontSize: 13.2, color: 'var(--ink-secondary)' }}>
                  Missed terms are automatically queued for spaced review so you reinforce weak spots immediately.
                </p>
              </div>

              <div className="grid-2" style={{ gap: 12 }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 600 }}>Quiz Mode</span>
                  <select
                    className="select"
                    value={quizMode}
                    onChange={(e) => setQuizMode(e.target.value as QuizMode)}
                  >
                    <option value="mixed">Mixed Mastery (Recommended)</option>
                    <option value="cause-effect">Cause &amp; Effect (When ↑ / When ↓)</option>
                    <option value="term-match">Term Match (Terms ↔ Meanings)</option>
                    <option value="formula-lab">Formula Lab (Verified Math)</option>
                    <option value="diagnostic">Diagnostic Triage (Campaign Symptoms)</option>
                  </select>
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 600 }}>Session Length</span>
                  <select
                    className="select"
                    value={quizCount}
                    onChange={(e) => setQuizCount(Number(e.target.value))}
                  >
                    <option value={5}>Quick 5 Questions</option>
                    <option value={10}>Standard 10 Questions</option>
                    <option value={20}>Deep 20 Questions</option>
                    <option value={60}>All Available</option>
                  </select>
                </label>
              </div>

              {quizMode === 'diagnostic' && !diagAvailable && (
                <div className="notice-banner warn">
                  <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    Diagnostic symptom flowcharts currently cover Tracks 1–6 (Paid Ads &amp; Funnel). Switch Track to <strong>All 12 Tracks</strong> or pick <strong>Cause &amp; Effect</strong> / <strong>Term Match</strong> for this track.
                  </div>
                </div>
              )}

              {quizMode === 'formula-lab' && !formulaAvailable && (
                <div className="notice-banner warn">
                  <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    This track focuses on qualitative strategy concepts without parameterized Formula Lab calculators. Switch to <strong>All 12 Tracks</strong> or <strong>Term Match</strong>.
                  </div>
                </div>
              )}

              <div>
                <button
                  type="button"
                  id="btn-start-quiz"
                  className="btn btn-primary"
                  disabled={
                    (quizMode === 'diagnostic' && !diagAvailable) ||
                    (quizMode === 'formula-lab' && !formulaAvailable)
                  }
                  onClick={startQuiz}
                >
                  Start Quiz <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {activeQuiz && !quizDone && currentQ && (
            <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 780 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div className="chip-row">
                  <span className="pill pill-brand">{currentQ.metaLabel ?? 'Cause & Effect'}</span>
                  {currentQ.causalType && (
                    <span className={`pill ${currentQ.causalType === 'math' ? 'pill-info' : 'pill-warn'}`}>
                      {currentQ.causalType === 'math' ? 'Exact Math' : currentQ.causalType === 'directional' ? 'Typical Pattern' : 'Concept'}
                    </span>
                  )}
                </div>
                <span className="mono" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                  Q {qIdx + 1}/{activeQuiz.length} · Score: {qScore}
                </span>
              </div>

              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${((qIdx + 1) / activeQuiz.length) * 100}%` }} />
              </div>

              <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.45, whiteSpace: 'pre-line' }}>
                {currentQ.question}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                {currentQ.options.map((opt, idx) => {
                  const answered = pickedOpt !== null;
                  const cls = answered
                    ? idx === currentQ.correctIndex
                      ? 'correct'
                      : idx === pickedOpt
                        ? 'wrong'
                        : ''
                    : '';
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`quiz-option ${cls}`}
                      disabled={answered}
                      onClick={() => handlePickAnswer(idx)}
                    >
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--ink-muted)' }}>
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {pickedOpt !== null && (
                <>
                  <div className={`notice-banner ${pickedOpt === currentQ.correctIndex ? 'good' : 'bad'}`}>
                    <div>
                      <strong>{pickedOpt === currentQ.correctIndex ? 'Correct! ' : 'Review: '}</strong>
                      {currentQ.explanation}
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    {currentQ.termId && TERM_MAP[currentQ.termId] ? (
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => openTerm(currentQ.termId!)}
                      >
                        Open {TERM_MAP[currentQ.termId].term} Lesson
                      </button>
                    ) : <span />}
                    <button type="button" className="btn btn-primary" onClick={handleNextQ}>
                      {qIdx + 1 >= activeQuiz.length ? 'Finish Quiz' : 'Next Question'} <ArrowRight size={14} />
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {activeQuiz && quizDone && (
            <div className="card card-pad" style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
                Quiz Complete: {qScore} / {activeQuiz.length} (
                {Math.round((qScore / Math.max(1, activeQuiz.length)) * 100)}%)
              </h2>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                {missedIds.length > 0
                  ? `${missedIds.length} missed term${missedIds.length === 1 ? '' : 's'} were added to your due review queue.`
                  : 'Clean sweep — zero missed linked terms in this round!'}
              </p>
              {missedIds.length > 0 && (
                <div className="chip-row">
                  {missedIds.map((id) =>
                    TERM_MAP[id] ? (
                      <button key={id} type="button" className="btn btn-sm" onClick={() => openTerm(id)}>
                        {TERM_MAP[id].term}
                      </button>
                    ) : null,
                  )}
                </div>
              )}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-primary" onClick={startQuiz}>
                  <RotateCcw size={14} /> Run Another Session
                </button>
                <button type="button" className="btn" onClick={() => setActiveQuiz(null)}>
                  Change Mode
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
