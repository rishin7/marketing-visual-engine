import {
  ArrowRight,
  ArrowUpDown,
  BookOpen,
  Brain,
  CheckCircle2,
  Flame,
  Sliders,
  Stethoscope,
  Target,
} from 'lucide-react';
import { ProgressRing } from '../components/ProgressRing';
import { useLearner } from '../context/LearnerContext';
import { ALL_TERMS } from '../data/terms';
import { TRACKS } from '../data/tracks';
import { getTrackTerms } from '../lib/search';

export function TodayView() {
  const {
    state,
    navigate,
    openTerm,
    dueTermIds,
    masteredCount,
    learningCount,
    todayActivity,
    setLearnTrackFilter,
    launchQuizForTrack,
  } = useLearner();

  const totalTerms = ALL_TERMS.length;
  const overallPct = totalTerms > 0 ? (masteredCount / totalTerms) * 100 : 0;
  const dailyDone = todayActivity.learned + todayActivity.reviewed;
  const dailyTarget = state.profile.dailyNewGoal + state.profile.dailyReviewGoal;
  const dailyPct = dailyTarget > 0 ? Math.min(100, (dailyDone / dailyTarget) * 100) : 0;

  const recentQuiz = state.quizHistory[0];
  const nextLessonTerm =
    ALL_TERMS.find((t) => !state.progress[t.id] || state.progress[t.id].status === 'new') ??
    ALL_TERMS[0];

  const greetingName = state.profile.name.trim();
  const perfTracks = TRACKS.filter((t) => t.group === 'performance');
  const fullTracks = TRACKS.filter((t) => t.group === 'full-funnel');

  const avgQuizPct =
    state.quizHistory.length > 0
      ? Math.round(
          (state.quizHistory.slice(0, 10).reduce((acc, q) => acc + (q.total > 0 ? q.score / q.total : 0), 0) /
            Math.min(10, state.quizHistory.length)) *
            100,
        )
      : null;

  const renderTrackCard = (track: (typeof TRACKS)[number]) => {
    const terms = getTrackTerms(ALL_TERMS, track.id);
    const done = terms.filter((t) => state.progress[t.id]?.status === 'mastered').length;
    const pct = terms.length > 0 ? Math.round((done / terms.length) * 100) : 0;
    return (
      <button
        key={track.id}
        type="button"
        className="card card-pad card-interactive"
        style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 10, padding: 16, width: '100%', height: '100%' }}
        onClick={() => {
          setLearnTrackFilter(track.id);
          navigate('learn');
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: track.accent,
              flexShrink: 0,
            }}
          />
          <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginLeft: 'auto' }}>
            {done}/{terms.length}
          </span>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 3 }}>{track.title}</div>
          <div style={{ fontSize: 12, color: 'var(--ink-secondary)', lineHeight: 1.4 }}>
            {track.description}
          </div>
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 5 }}>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%`, background: track.accent }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--ink-muted)' }}>
            <span>{pct}% mastered</span>
            <span>{track.order <= 6 ? 'Core + Ripples' : 'Full-Funnel'}</span>
          </div>
        </div>
      </button>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1>{greetingName ? `Welcome back, ${greetingName}` : 'Your Marketing Mastery Studio'}</h1>
          <p className="page-subtitle">
            {dueTermIds.length > 0
              ? `You have ${dueTermIds.length} term${dueTermIds.length === 1 ? '' : 's'} ready for spaced review today.`
              : `Learn ${totalTerms} verified marketing terms and master exact cause-and-effect metric ripples.`}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn" onClick={() => navigate('simulator')}>
            <Sliders size={15} /> Open Simulator
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              dueTermIds.length > 0
                ? launchQuizForTrack('all', 'flashcards')
                : openTerm(nextLessonTerm.id)
            }
          >
            <Brain size={15} />
            {dueTermIds.length > 0 ? `Review ${dueTermIds.length} Due` : 'Start Next Lesson'}
          </button>
        </div>
      </div>

      {/* Top KPI Summary */}
      <div className="grid-4">
        <div className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16 }}>
          <ProgressRing value={overallPct} size={68} stroke={6} color="var(--brand)" />
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
              Total Mastery
            </div>
            <div className="mono" style={{ fontSize: 20, fontWeight: 800 }}>
              {masteredCount} / {totalTerms}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-secondary)' }}>
              {learningCount} in active rotation
            </div>
          </div>
        </div>

        <div className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16 }}>
          <ProgressRing value={dailyPct} size={68} stroke={6} color="var(--good)" />
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
              Today&apos;s Goal
            </div>
            <div className="mono" style={{ fontSize: 20, fontWeight: 800 }}>
              {dailyDone} / {dailyTarget}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-secondary)' }}>
              {todayActivity.learned} new · {todayActivity.reviewed} reviewed
            </div>
          </div>
        </div>

        <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 700, color: 'var(--warn)', textTransform: 'uppercase' }}>
            <Flame size={14} /> Study Streak
          </div>
          <div className="mono" style={{ fontSize: 24, fontWeight: 800 }}>
            {state.streak.current} {state.streak.current === 1 ? 'day' : 'days'}
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-secondary)' }}>
            Best streak: {state.streak.longest}d
          </div>
        </div>

        <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 700, color: 'var(--info)', textTransform: 'uppercase' }}>
            <Target size={14} /> Quiz Accuracy
          </div>
          <div className="mono" style={{ fontSize: 24, fontWeight: 800 }}>
            {avgQuizPct !== null ? `${avgQuizPct}%` : '—'}
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-secondary)' }}>
            {recentQuiz
              ? `Last: ${recentQuiz.score}/${recentQuiz.total}`
              : 'Take a quiz to track accuracy'}
          </div>
        </div>
      </div>

      {/* Continue Lesson & Quick Lab Row */}
      <div className="grid-2">
        <div
          className="card card-pad"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 14,
            background: 'linear-gradient(135deg, #ffffff 0%, #eff6ff 100%)',
            borderColor: 'var(--brand-border)',
          }}
        >
          <div>
            <span className="pill pill-brand" style={{ marginBottom: 10 }}>
              <BookOpen size={12} /> Next Up
            </span>
            <h2 style={{ margin: '0 0 6px', fontSize: 19, fontWeight: 800, letterSpacing: '-0.02em' }}>
              {nextLessonTerm.term}
            </h2>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
              {nextLessonTerm.plainSummary}
            </p>
            {nextLessonTerm.formula && (
              <div className="mono" style={{ marginTop: 10, fontSize: 12, color: 'var(--brand)', fontWeight: 600 }}>
                {nextLessonTerm.formula}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => openTerm(nextLessonTerm.id)}>
              Open Lesson <ArrowRight size={13} />
            </button>
            <button type="button" className="btn btn-sm" onClick={() => launchQuizForTrack(nextLessonTerm.trackId, 'quiz')}>
              Quiz This Track
            </button>
          </div>
        </div>

        <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="section-label" style={{ marginBottom: 2 }}>Cause &amp; Effect Practice Labs</div>
          <button
            type="button"
            className="btn"
            style={{ justifyContent: 'space-between', padding: '12px 14px' }}
            onClick={() => navigate('simulator')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <Sliders size={16} color="var(--brand)" />
              <span><strong>Live Simulator</strong> — drag 9 levers &amp; watch funnel/profit move</span>
            </span>
            <ArrowRight size={15} color="var(--ink-muted)" />
          </button>
          <button
            type="button"
            className="btn"
            style={{ justifyContent: 'space-between', padding: '12px 14px' }}
            onClick={() => navigate('explorer')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <ArrowUpDown size={16} color="var(--violet)" />
              <span><strong>When ↑ / When ↓</strong> — 16-node dependency graph &amp; formula see-saw</span>
            </span>
            <ArrowRight size={15} color="var(--ink-muted)" />
          </button>
          <button
            type="button"
            className="btn"
            style={{ justifyContent: 'space-between', padding: '12px 14px' }}
            onClick={() => navigate('diagnostic')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <Stethoscope size={16} color="var(--good)" />
              <span><strong>Diagnostic Map</strong> — 7 campaign symptom playbooks</span>
            </span>
            <ArrowRight size={15} color="var(--ink-muted)" />
          </button>
        </div>
      </div>

      {/* Tracks Grid */}
      <section>
        <div className="section-label">
          <span>Tracks 1–6 · Performance, Paid Media &amp; Growth Engine (87 core terms)</span>
          <span style={{ textTransform: 'none', fontWeight: 500, fontSize: 12 }}>
            Unique mastery counts (no double-counting)
          </span>
        </div>
        <div className="grid-3">{perfTracks.map(renderTrackCard)}</div>
      </section>

      <section>
        <div className="section-label">
          <span>Tracks 7–12 · Full-Funnel Marketing Mastery</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, textTransform: 'none', fontWeight: 500, fontSize: 12 }}>
            <CheckCircle2 size={13} color="var(--good)" /> Includes cross-listed core concepts
          </span>
        </div>
        <div className="grid-3">{fullTracks.map(renderTrackCard)}</div>
      </section>
    </div>
  );
}
