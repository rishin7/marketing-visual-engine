import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Search,
  Sliders,
  X,
} from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { ALL_TERMS } from '../data/terms';
import { TRACK_MAP, TRACKS } from '../data/tracks';
import { getTrackTerms, searchTerms } from '../lib/search';

export function LearnView() {
  const {
    learnTrackFilter,
    setLearnTrackFilter,
    openTerm,
    state,
    toggleBookmark,
    getTermStatus,
    launchQuizForTrack,
  } = useLearner();

  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const bookmarkSet = useMemo(() => new Set(state.bookmarks), [state.bookmarks]);

  const filtered = useMemo(
    () =>
      searchTerms(ALL_TERMS, query, {
        trackId: learnTrackFilter,
        difficulty,
        statusFilter,
        getStatus: getTermStatus,
        bookmarks: bookmarkSet,
      }),
    [query, learnTrackFilter, difficulty, statusFilter, getTermStatus, bookmarkSet],
  );

  const activeTrack = learnTrackFilter !== 'all' ? TRACK_MAP[learnTrackFilter] : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1>{activeTrack ? activeTrack.title : 'Complete Marketing Library'}</h1>
          <p className="page-subtitle">
            {activeTrack
              ? activeTrack.description
              : `All ${ALL_TERMS.length} pre-loaded terms across 12 tracks — every card includes explanations, worked examples, ripples, and interactive When ↑ / When ↓ check & action playbooks.`}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => launchQuizForTrack(learnTrackFilter, 'flashcards')}
          >
            Drill Flashcards
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => launchQuizForTrack(learnTrackFilter, 'quiz')}
          >
            Quiz This Set
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="card card-pad" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 260px' }}>
            <Search
              size={15}
              color="var(--ink-muted)"
              style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              id="learn-search-input"
              className="input"
              style={{ paddingLeft: 34, paddingRight: query ? 32 : 12 }}
              placeholder="Search acronym, term, formula, or ripple (e.g., POAS, LTV, SPF, NRR)…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                style={{
                  position: 'absolute',
                  right: 8,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--ink-muted)',
                  padding: 2,
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <select
            className="select"
            style={{ width: 'auto', minWidth: 140 }}
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            aria-label="Filter by difficulty"
          >
            <option value="all">All levels</option>
            <option value="foundation">Foundation</option>
            <option value="core">Core</option>
            <option value="advanced">Advanced</option>
          </select>

          <select
            className="select"
            style={{ width: 'auto', minWidth: 145 }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by mastery status"
          >
            <option value="all">All statuses</option>
            <option value="new">New</option>
            <option value="learning">Learning</option>
            <option value="reviewing">Reviewing</option>
            <option value="mastered">Mastered</option>
            <option value="bookmarked">Bookmarked</option>
          </select>

          <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
            Showing {filtered.length} of {ALL_TERMS.length}
          </span>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Marketing Tracks">
          <button
            type="button"
            className={`filter-tab ${learnTrackFilter === 'all' ? 'active' : ''}`}
            onClick={() => setLearnTrackFilter('all')}
          >
            All ({ALL_TERMS.length})
          </button>
          {TRACKS.map((t) => {
            const count = getTrackTerms(ALL_TERMS, t.id).length;
            return (
              <button
                key={t.id}
                type="button"
                className={`filter-tab ${learnTrackFilter === t.id ? 'active' : ''}`}
                onClick={() => setLearnTrackFilter(t.id)}
              >
                {t.shortTitle} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Term Cards Grid */}
      {filtered.length === 0 ? (
        <div className="card card-pad" style={{ textAlign: 'center', padding: 40, color: 'var(--ink-muted)' }}>
          No terms match your current filters.{' '}
          <button
            type="button"
            className="term-link-btn"
            onClick={() => {
              setQuery('');
              setDifficulty('all');
              setStatusFilter('all');
              setLearnTrackFilter('all');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map((term) => {
            const status = getTermStatus(term.id);
            const isBookmarked = bookmarkSet.has(term.id);
            const track = TRACK_MAP[term.trackId];
            const firstRipple = term.ripples[0];
            return (
              <article
                key={term.id}
                className="card card-interactive"
                style={{
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 9,
                  cursor: 'pointer',
                }}
                onClick={() => openTerm(term.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0, flexWrap: 'wrap' }}>
                    <span
                      className="pill"
                      style={{ fontSize: 10.5, borderColor: `${track?.accent}33`, color: track?.accent, background: `${track?.accent}0f` }}
                    >
                      {track?.shortTitle}
                    </span>
                    {status === 'mastered' && (
                      <span className="pill pill-good" style={{ fontSize: 10.5 }}>
                        <CheckCircle2 size={11} /> Mastered
                      </span>
                    )}
                    {status === 'learning' && (
                      <span className="pill pill-warn" style={{ fontSize: 10.5 }}>Learning</span>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
                    style={{ border: 'none', background: 'transparent', padding: 2, color: isBookmarked ? 'var(--brand)' : 'var(--ink-muted)' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmark(term.id);
                    }}
                  >
                    {isBookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
                  </button>
                </div>

                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em' }}>
                    {term.term}
                  </h3>
                  <p style={{ margin: 0, fontSize: 12.8, color: 'var(--ink-secondary)', lineHeight: 1.48 }}>
                    {term.plainSummary}
                  </p>
                </div>

                {term.formula && (
                  <div className="mono" style={{ fontSize: 11.2, padding: '5px 8px', borderRadius: 6, background: 'var(--bg-inset)', color: 'var(--ink-primary)' }}>
                    {term.formula}
                  </div>
                )}

                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, paddingTop: 4 }}>
                  {firstRipple ? (
                    <span className="mono" style={{ fontSize: 10.8, color: 'var(--ink-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {firstRipple.statement}
                    </span>
                  ) : (
                    <span />
                  )}
                  {term.simLever && (
                    <span className="pill pill-brand" style={{ fontSize: 10 }} title="Linked to Live Simulator">
                      <Sliders size={10} /> Sim
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
