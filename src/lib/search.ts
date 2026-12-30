import type { TermRecord } from '../types';

export function searchTerms(
  terms: TermRecord[],
  query: string,
  opts?: {
    trackId?: string;
    difficulty?: string;
    statusFilter?: string;
    getStatus?: (id: string) => string;
    bookmarks?: Set<string>;
  },
): TermRecord[] {
  const q = query.trim().toLowerCase();
  return terms.filter((t) => {
    if (opts?.trackId && opts.trackId !== 'all') {
      const inPrimary = t.trackId === opts.trackId;
      const inSecondary = t.secondaryTrackIds?.includes(opts.trackId) ?? false;
      if (!inPrimary && !inSecondary) return false;
    }
    if (opts?.difficulty && opts.difficulty !== 'all' && t.difficulty !== opts.difficulty) {
      return false;
    }
    if (opts?.statusFilter && opts.statusFilter !== 'all') {
      if (opts.statusFilter === 'bookmarked') {
        if (!opts.bookmarks?.has(t.id)) return false;
      } else if (opts.getStatus && opts.getStatus(t.id) !== opts.statusFilter) {
        return false;
      }
    }
    if (!q) return true;
    const hay = [
      t.term,
      t.acronym ?? '',
      t.plainSummary,
      t.explanation,
      t.formula ?? '',
      ...t.tags,
      ...t.ripples.map((r) => r.statement),
    ]
      .join(' ')
      .toLowerCase();
    return q.split(/\s+/).every((token) => hay.includes(token));
  });
}

export function getTrackTerms(terms: TermRecord[], trackId: string): TermRecord[] {
  return terms.filter(
    (t) => t.trackId === trackId || (t.secondaryTrackIds?.includes(trackId) ?? false),
  );
}
