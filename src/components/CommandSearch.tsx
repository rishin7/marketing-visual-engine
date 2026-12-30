import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import { ALL_TERMS } from '../data/terms';
import { TRACK_MAP } from '../data/tracks';
import { searchTerms } from '../lib/search';

export function CommandSearch() {
  const { searchOpen, setSearchOpen, openTerm, navigate } = useLearner();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  const results = useMemo(() => searchTerms(ALL_TERMS, query).slice(0, 12), [query]);

  if (!searchOpen) return null;

  return (
    <div
      className="backdrop centered"
      role="dialog"
      aria-modal="true"
      aria-label="Global Search"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div className="modal-box" style={{ padding: 0, overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '13px 16px',
            borderBottom: '1px solid var(--border-default)',
          }}
        >
          <Search size={17} color="var(--ink-muted)" />
          <input
            ref={inputRef}
            className="input"
            style={{ border: 'none', boxShadow: 'none', padding: 0, fontSize: 14.5 }}
            placeholder={`Search all ${ALL_TERMS.length} terms, formulas, acronyms…`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ maxHeight: 400, overflowY: 'auto', padding: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {results.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--ink-muted)', fontSize: 13.5 }}>
              No matching terms for “{query}”.
            </div>
          ) : (
            results.map((term) => (
              <button
                key={term.id}
                type="button"
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: 'var(--r-sm)',
                  border: '1px solid transparent',
                  background: 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--bg-subtle)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
                onClick={() => {
                  setSearchOpen(false);
                  openTerm(term.id);
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 13.5 }}>{term.term}</div>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--ink-secondary)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {term.plainSummary}
                  </div>
                </div>
                <span className="pill" style={{ fontSize: 10.5 }}>
                  {TRACK_MAP[term.trackId]?.shortTitle}
                </span>
              </button>
            ))
          )}
        </div>

        <div
          style={{
            borderTop: '1px solid var(--border-default)',
            padding: '10px 14px',
            background: 'var(--bg-hover)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
            fontSize: 11.5,
            color: 'var(--ink-muted)',
          }}
        >
          <span>Tip: Press ⌘K / Ctrl+K anytime to jump to a term</span>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={() => {
              setSearchOpen(false);
              navigate('simulator');
            }}
          >
            Jump to Simulator <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
