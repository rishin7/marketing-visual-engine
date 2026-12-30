import type { TermRecord } from '../../types';
import { CORE_TERMS } from './coreTracks';
import { EXPANDED_TERMS_A } from './expandedBrandContentEmail';
import { EXPANDED_TERMS_B } from './expandedPmmB2bAnalytics';

export const ALL_TERMS: TermRecord[] = [
  ...CORE_TERMS,
  ...EXPANDED_TERMS_A,
  ...EXPANDED_TERMS_B,
];

export const TERM_MAP: Record<string, TermRecord> = Object.fromEntries(
  ALL_TERMS.map((t) => [t.id, t]),
);

export const TERM_BY_EXP_ID: Record<string, TermRecord> = Object.fromEntries(
  ALL_TERMS.filter((t) => t.expId).map((t) => [t.expId!, t]),
);
