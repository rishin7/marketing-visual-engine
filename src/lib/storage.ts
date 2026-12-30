import type {
  CurrencyCode,
  DailyActivity,
  LearnerState,
  QuizAttempt,
  SavedSnapshot,
  SimState,
  SrsState,
  ThemeMode,
} from '../types';

export const STORAGE_KEY = 'mve_learner_state_v1';
export const SCHEMA_VERSION = 1 as const;
const MAX_QUIZ_HISTORY = 100;

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateKey(dt);
}

export function createDefaultLearnerState(now = Date.now()): LearnerState {
  return {
    schemaVersion: SCHEMA_VERSION,
    profile: {
      name: '',
      experienceLevel: 'beginner',
      dailyNewGoal: 8,
      dailyReviewGoal: 15,
      currency: 'INR',
      theme: 'light',
      onboarded: false,
      createdAt: now,
    },
    progress: {},
    bookmarks: [],
    notes: {},
    quizHistory: [],
    streak: {
      current: 0,
      longest: 0,
      lastActiveDate: null,
    },
    dailyLog: {},
    savedSnapshots: [],
    onboardingDismissed: false,
  };
}

export function bumpDailyActivity(
  state: LearnerState,
  delta: Partial<DailyActivity>,
  todayKey = getLocalDateKey(),
): LearnerState {
  const prevDay = state.dailyLog[todayKey] ?? { reviewed: 0, learned: 0, quizAnswered: 0 };
  const nextDay: DailyActivity = {
    reviewed: prevDay.reviewed + (delta.reviewed ?? 0),
    learned: prevDay.learned + (delta.learned ?? 0),
    quizAnswered: prevDay.quizAnswered + (delta.quizAnswered ?? 0),
  };

  let { current, longest, lastActiveDate } = state.streak;
  if (lastActiveDate !== todayKey) {
    if (lastActiveDate === getYesterdayKey(todayKey)) {
      current += 1;
    } else {
      current = 1;
    }
    longest = Math.max(longest, current);
    lastActiveDate = todayKey;
  }

  return {
    ...state,
    dailyLog: { ...state.dailyLog, [todayKey]: nextDay },
    streak: { current, longest, lastActiveDate },
  };
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function isFiniteNum(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}

function isValidSimState(v: unknown): v is SimState {
  if (!isPlainObject(v)) return false;
  const keys: (keyof SimState)[] = [
    'spend', 'cpm', 'ctr', 'lpv', 'cvr', 'aov', 'margin', 'freq', 'repeat',
  ];
  return keys.every((k) => isFiniteNum(v[k]));
}

function sanitizeSrsState(v: unknown): SrsState | null {
  if (!isPlainObject(v)) return null;
  const validStatuses = ['new', 'learning', 'reviewing', 'mastered'];
  if (
    !isFiniteNum(v.reps) ||
    !isFiniteNum(v.intervalDays) ||
    !isFiniteNum(v.ease) ||
    !isFiniteNum(v.lapses) ||
    !isFiniteNum(v.dueAt) ||
    !isFiniteNum(v.lastReviewedAt) ||
    typeof v.status !== 'string' ||
    !validStatuses.includes(v.status)
  ) {
    return null;
  }
  return {
    reps: Math.max(0, Math.floor(v.reps)),
    intervalDays: Math.max(0, v.intervalDays),
    ease: Math.max(1.3, v.ease),
    lapses: Math.max(0, Math.floor(v.lapses)),
    dueAt: v.dueAt,
    lastReviewedAt: v.lastReviewedAt,
    status: v.status as SrsState['status'],
  };
}

export function validateLearnerState(
  raw: unknown,
): { ok: true; state: LearnerState } | { ok: false; error: string } {
  if (!isPlainObject(raw)) {
    return { ok: false, error: 'Backup file must contain a JSON object.' };
  }
  if (raw.schemaVersion !== SCHEMA_VERSION) {
    return {
      ok: false,
      error: `Unsupported backup version (${String(raw.schemaVersion)}). Expected version ${SCHEMA_VERSION}.`,
    };
  }
  if (!isPlainObject(raw.profile)) {
    return { ok: false, error: 'Backup is missing valid profile data.' };
  }

  const p = raw.profile;
  const expLevel = p.experienceLevel;
  const validLevel =
    expLevel === 'beginner' || expLevel === 'intermediate' || expLevel === 'advanced'
      ? expLevel
      : 'beginner';
  const currency: CurrencyCode = p.currency === 'USD' ? 'USD' : 'INR';
  const theme: ThemeMode = p.theme === 'dark' ? 'dark' : 'light';

  const progress: Record<string, SrsState> = {};
  if (isPlainObject(raw.progress)) {
    for (const [k, v] of Object.entries(raw.progress)) {
      const clean = sanitizeSrsState(v);
      if (clean) progress[k] = clean;
    }
  }

  const bookmarks = Array.isArray(raw.bookmarks)
    ? Array.from(new Set(raw.bookmarks.filter((x): x is string => typeof x === 'string')))
    : [];

  const notes: Record<string, string> = {};
  if (isPlainObject(raw.notes)) {
    for (const [k, v] of Object.entries(raw.notes)) {
      if (typeof v === 'string') notes[k] = v.slice(0, 4000);
    }
  }

  const quizHistory: QuizAttempt[] = [];
  if (Array.isArray(raw.quizHistory)) {
    for (const item of raw.quizHistory.slice(0, MAX_QUIZ_HISTORY)) {
      if (
        isPlainObject(item) &&
        typeof item.id === 'string' &&
        isFiniteNum(item.timestamp) &&
        isFiniteNum(item.score) &&
        isFiniteNum(item.total) &&
        typeof item.trackId === 'string'
      ) {
        const mode = ['cause-effect', 'term-match', 'formula-lab', 'diagnostic', 'mixed'].includes(
          String(item.mode),
        )
          ? (item.mode as QuizAttempt['mode'])
          : 'mixed';
        quizHistory.push({
          id: item.id,
          timestamp: item.timestamp,
          mode,
          trackId: item.trackId,
          score: Math.max(0, item.score),
          total: Math.max(0, item.total),
          missedTermIds: Array.isArray(item.missedTermIds)
            ? item.missedTermIds.filter((x): x is string => typeof x === 'string')
            : [],
        });
      }
    }
  }

  const streakRaw = isPlainObject(raw.streak) ? raw.streak : {};
  const streak = {
    current: isFiniteNum(streakRaw.current) ? Math.max(0, Math.floor(streakRaw.current)) : 0,
    longest: isFiniteNum(streakRaw.longest) ? Math.max(0, Math.floor(streakRaw.longest)) : 0,
    lastActiveDate:
      typeof streakRaw.lastActiveDate === 'string' ? streakRaw.lastActiveDate : null,
  };

  const dailyLog: Record<string, DailyActivity> = {};
  if (isPlainObject(raw.dailyLog)) {
    for (const [k, v] of Object.entries(raw.dailyLog)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && isPlainObject(v)) {
        dailyLog[k] = {
          reviewed: isFiniteNum(v.reviewed) ? Math.max(0, Math.floor(v.reviewed)) : 0,
          learned: isFiniteNum(v.learned) ? Math.max(0, Math.floor(v.learned)) : 0,
          quizAnswered: isFiniteNum(v.quizAnswered) ? Math.max(0, Math.floor(v.quizAnswered)) : 0,
        };
      }
    }
  }

  const savedSnapshots: SavedSnapshot[] = [];
  if (Array.isArray(raw.savedSnapshots)) {
    for (const snap of raw.savedSnapshots.slice(0, 50)) {
      if (
        isPlainObject(snap) &&
        typeof snap.id === 'string' &&
        typeof snap.label === 'string' &&
        isFiniteNum(snap.createdAt) &&
        isValidSimState(snap.state)
      ) {
        savedSnapshots.push({
          id: snap.id,
          label: snap.label.slice(0, 80),
          createdAt: snap.createdAt,
          state: snap.state,
          applyFatigue: Boolean(snap.applyFatigue),
        });
      }
    }
  }

  return {
    ok: true,
    state: {
      schemaVersion: SCHEMA_VERSION,
      profile: {
        name: typeof p.name === 'string' ? p.name.slice(0, 60) : '',
        experienceLevel: validLevel,
        dailyNewGoal: isFiniteNum(p.dailyNewGoal)
          ? Math.min(50, Math.max(1, Math.round(p.dailyNewGoal)))
          : 8,
        dailyReviewGoal: isFiniteNum(p.dailyReviewGoal)
          ? Math.min(100, Math.max(1, Math.round(p.dailyReviewGoal)))
          : 15,
        currency,
        theme,
        onboarded: Boolean(p.onboarded),
        createdAt: isFiniteNum(p.createdAt) ? p.createdAt : Date.now(),
      },
      progress,
      bookmarks,
      notes,
      quizHistory,
      streak,
      dailyLog,
      savedSnapshots,
      onboardingDismissed: Boolean(raw.onboardingDismissed),
    },
  };
}

export function loadLearnerState(): LearnerState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultLearnerState();
    const parsed = JSON.parse(raw);
    const validated = validateLearnerState(parsed);
    return validated.ok ? validated.state : createDefaultLearnerState();
  } catch {
    return createDefaultLearnerState();
  }
}

export function saveLearnerState(state: LearnerState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota or private browsing mode: silently fail without breaking app
  }
}

export function exportLearnerJson(state: LearnerState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedBackup(
  jsonText: string,
): { ok: true; state: LearnerState } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(jsonText);
    return validateLearnerState(parsed);
  } catch {
    return { ok: false, error: 'Invalid JSON file. Please select a valid backup exported from this app.' };
  }
}

export function mergeLearnerStates(base: LearnerState, incoming: LearnerState): LearnerState {
  const progress = { ...base.progress };
  for (const [id, inc] of Object.entries(incoming.progress)) {
    const cur = progress[id];
    if (!cur || inc.lastReviewedAt > cur.lastReviewedAt) {
      progress[id] = inc;
    }
  }
  const bookmarks = Array.from(new Set([...base.bookmarks, ...incoming.bookmarks]));
  const notes = { ...base.notes, ...incoming.notes };
  const dailyLog = { ...base.dailyLog };
  for (const [date, incDay] of Object.entries(incoming.dailyLog)) {
    const curDay = dailyLog[date];
    if (!curDay) dailyLog[date] = incDay;
    else {
      dailyLog[date] = {
        reviewed: Math.max(curDay.reviewed, incDay.reviewed),
        learned: Math.max(curDay.learned, incDay.learned),
        quizAnswered: Math.max(curDay.quizAnswered, incDay.quizAnswered),
      };
    }
  }
  const quizIds = new Set(base.quizHistory.map((q) => q.id));
  const quizHistory = [...incoming.quizHistory.filter((q) => !quizIds.has(q.id)), ...base.quizHistory]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, MAX_QUIZ_HISTORY);
  const snapIds = new Set(base.savedSnapshots.map((s) => s.id));
  const savedSnapshots = [
    ...incoming.savedSnapshots.filter((s) => !snapIds.has(s.id)),
    ...base.savedSnapshots,
  ].slice(0, 50);

  return {
    schemaVersion: SCHEMA_VERSION,
    profile: incoming.profile.name ? incoming.profile : base.profile,
    progress,
    bookmarks,
    notes,
    quizHistory,
    streak: {
      current: Math.max(base.streak.current, incoming.streak.current),
      longest: Math.max(base.streak.longest, incoming.streak.longest),
      lastActiveDate:
        (incoming.streak.lastActiveDate ?? '') > (base.streak.lastActiveDate ?? '')
          ? incoming.streak.lastActiveDate
          : base.streak.lastActiveDate,
    },
    dailyLog,
    savedSnapshots,
    onboardingDismissed: base.onboardingDismissed || incoming.onboardingDismissed,
  };
}
