import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { BASELINE } from '../data/simulator';
import { ALL_TERMS } from '../data/terms';
import { autoDiagnoseFromSimulator } from '../lib/math';
import { getDueQueue, markTermMastered, reviewSrsCard, createInitialSrsState } from '../lib/srs';
import {
  bumpDailyActivity,
  createDefaultLearnerState,
  exportLearnerJson,
  getLocalDateKey,
  loadLearnerState,
  mergeLearnerStates,
  parseImportedBackup,
  saveLearnerState,
} from '../lib/storage';
import type {
  CurrencyCode,
  DiagnosticScenario,
  LearnerProfile,
  LearnerState,
  QuizAttempt,
  RouteId,
  SavedSnapshot,
  SimState,
  SliderKey,
  SrsRating,
  SrsStatus,
  ThemeMode,
} from '../types';

interface LearnerContextValue {
  state: LearnerState;
  route: RouteId;
  navigate: (route: RouteId, hashSuffix?: string) => void;
  activeTermId: string | null;
  openTerm: (termId: string) => void;
  closeTerm: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  // Learner actions
  updateProfile: (patch: Partial<LearnerProfile>) => void;
  dismissOnboarding: () => void;
  setCurrency: (currency: CurrencyCode) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  reviewTerm: (termId: string, rating: SrsRating) => void;
  toggleMastered: (termId: string) => void;
  queueForReview: (termIds: string[]) => void;
  getTermStatus: (termId: string) => SrsStatus;
  toggleBookmark: (termId: string) => void;
  saveNote: (termId: string, note: string) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'timestamp'>) => void;
  saveSnapshot: (label: string, simState: SimState, applyFatigue: boolean) => void;
  deleteSnapshot: (id: string) => void;
  exportBackup: () => string;
  importBackup: (json: string, mode: 'replace' | 'merge') => { ok: true } | { ok: false; error: string };
  resetAllProgress: () => void;

  // Shared derived stats
  dueTermIds: string[];
  masteredCount: number;
  learningCount: number;
  todayActivity: { reviewed: number; learned: number; quizAnswered: number };

  // Live Simulator + cross-view handoff state
  simState: SimState;
  setSimState: React.Dispatch<React.SetStateAction<SimState>>;
  applyFatigue: boolean;
  setApplyFatigue: (v: boolean) => void;
  highlightedLever: SliderKey | null;
  jumpToSimulatorLever: (lever: SliderKey) => void;
  activeExplorerId: string;
  setActiveExplorerId: (id: string) => void;
  jumpToExplorer: (expId: string) => void;
  activeDiagnosticId: DiagnosticScenario['id'];
  setActiveDiagnosticId: (id: DiagnosticScenario['id']) => void;
  diagnosticNote: string;
  setDiagnosticNote: (note: string) => void;
  runAutoDiagnose: () => void;
  practiceTrackFilter: string;
  setPracticeTrackFilter: (trackId: string) => void;
  practiceTab: 'flashcards' | 'quiz';
  setPracticeTab: (tab: 'flashcards' | 'quiz') => void;
  launchQuizForTrack: (trackId: string, tab?: 'flashcards' | 'quiz') => void;
  learnTrackFilter: string;
  setLearnTrackFilter: (trackId: string) => void;
}

const VALID_ROUTES: RouteId[] = [
  'today',
  'learn',
  'practice',
  'simulator',
  'explorer',
  'diagnostic',
  'profile',
];

function parseHashRoute(): { route: RouteId; suffix?: string } {
  if (typeof window === 'undefined') return { route: 'today' };
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { route: 'today' };
  const [first, ...rest] = raw.split('/');
  const route = VALID_ROUTES.includes(first as RouteId) ? (first as RouteId) : 'today';
  return { route, suffix: rest.join('/') || undefined };
}

const LearnerContext = createContext<LearnerContextValue | null>(null);

export function LearnerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LearnerState>(() => loadLearnerState());
  const [route, setRoute] = useState<RouteId>(() => parseHashRoute().route);
  const [activeTermId, setActiveTermId] = useState<string | null>(() => {
    const parsed = parseHashRoute();
    return parsed.route === 'learn' && parsed.suffix ? parsed.suffix : null;
  });
  const [searchOpen, setSearchOpen] = useState(false);

  // Simulator & cross-view state
  const [simState, setSimState] = useState<SimState>({ ...BASELINE });
  const [applyFatigue, setApplyFatigue] = useState(true);
  const [highlightedLever, setHighlightedLever] = useState<SliderKey | null>(null);
  const [activeExplorerId, setActiveExplorerId] = useState('ctr');
  const [activeDiagnosticId, setActiveDiagnosticId] = useState<DiagnosticScenario['id']>('lowRoas');
  const [diagnosticNote, setDiagnosticNote] = useState('');
  const [practiceTrackFilter, setPracticeTrackFilter] = useState('all');
  const [practiceTab, setPracticeTab] = useState<'flashcards' | 'quiz'>('flashcards');
  const [learnTrackFilter, setLearnTrackFilter] = useState('all');

  useEffect(() => {
    saveLearnerState(state);
  }, [state]);

  useEffect(() => {
    const onHash = () => {
      const parsed = parseHashRoute();
      setRoute(parsed.route);
      if (parsed.route === 'learn' && parsed.suffix) {
        setActiveTermId(parsed.suffix);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        else if (activeTermId) setActiveTermId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, activeTermId]);

  const navigate = useCallback((nextRoute: RouteId, hashSuffix?: string) => {
    setRoute(nextRoute);
    const targetHash = hashSuffix ? `#${nextRoute}/${hashSuffix}` : `#${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openTerm = useCallback((termId: string) => {
    setActiveTermId(termId);
  }, []);

  const closeTerm = useCallback(() => {
    setActiveTermId(null);
  }, []);

  const updateProfile = useCallback((patch: Partial<LearnerProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  }, []);

  const dismissOnboarding = useCallback(() => {
    setState((prev) => ({
      ...prev,
      onboardingDismissed: true,
      profile: { ...prev.profile, onboarded: true },
    }));
  }, []);

  const theme: ThemeMode = state.profile.theme === 'dark' ? 'dark' : 'light';

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('mve_theme', theme);
    } catch {
      // ignore private browsing errors
    }
  }, [theme]);

  const setCurrency = useCallback((currency: CurrencyCode) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, currency } }));
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, theme: nextTheme } }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => {
      const next: ThemeMode = prev.profile.theme === 'dark' ? 'light' : 'dark';
      return { ...prev, profile: { ...prev.profile, theme: next } };
    });
  }, []);

  const reviewTerm = useCallback((termId: string, rating: SrsRating) => {
    setState((prev) => {
      const wasNew = !prev.progress[termId] || prev.progress[termId].status === 'new';
      const nextSrs = reviewSrsCard(prev.progress[termId], rating);
      const updated: LearnerState = {
        ...prev,
        progress: { ...prev.progress, [termId]: nextSrs },
      };
      return bumpDailyActivity(updated, {
        reviewed: 1,
        learned: wasNew && rating >= 2 ? 1 : 0,
      });
    });
  }, []);

  const toggleMastered = useCallback((termId: string) => {
    setState((prev) => {
      const cur = prev.progress[termId];
      if (cur?.status === 'mastered') {
        const nextProgress = { ...prev.progress };
        nextProgress[termId] = createInitialSrsState();
        return { ...prev, progress: nextProgress };
      }
      const wasNew = !cur || cur.status === 'new';
      const updated: LearnerState = {
        ...prev,
        progress: { ...prev.progress, [termId]: markTermMastered(cur) },
      };
      return bumpDailyActivity(updated, { learned: wasNew ? 1 : 0, reviewed: 1 });
    });
  }, []);

  const queueForReview = useCallback((termIds: string[]) => {
    if (termIds.length === 0) return;
    setState((prev) => {
      const now = Date.now();
      const nextProgress = { ...prev.progress };
      for (const id of termIds) {
        const cur = nextProgress[id];
        if (!cur || cur.status === 'new') {
          nextProgress[id] = {
            ...createInitialSrsState(now),
            status: 'learning',
            dueAt: now,
          };
        } else {
          nextProgress[id] = { ...cur, dueAt: now, status: 'learning' };
        }
      }
      return { ...prev, progress: nextProgress };
    });
  }, []);

  const getTermStatus = useCallback(
    (termId: string): SrsStatus => state.progress[termId]?.status ?? 'new',
    [state.progress],
  );

  const toggleBookmark = useCallback((termId: string) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(termId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== termId)
          : [...prev.bookmarks, termId],
      };
    });
  }, []);

  const saveNote = useCallback((termId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [termId]: note },
    }));
  }, []);

  const recordQuizAttempt = useCallback((attempt: Omit<QuizAttempt, 'id' | 'timestamp'>) => {
    setState((prev) => {
      const full: QuizAttempt = {
        ...attempt,
        id: `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: Date.now(),
      };
      const updated: LearnerState = {
        ...prev,
        quizHistory: [full, ...prev.quizHistory].slice(0, 100),
      };
      return bumpDailyActivity(updated, { quizAnswered: attempt.total });
    });
  }, []);

  const saveSnapshot = useCallback((label: string, s: SimState, fatigue: boolean) => {
    setState((prev) => {
      const snap: SavedSnapshot = {
        id: `snap-${Date.now()}`,
        label: label.trim() || `Snapshot ${prev.savedSnapshots.length + 1}`,
        createdAt: Date.now(),
        state: { ...s },
        applyFatigue: fatigue,
      };
      return { ...prev, savedSnapshots: [snap, ...prev.savedSnapshots].slice(0, 50) };
    });
  }, []);

  const deleteSnapshot = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      savedSnapshots: prev.savedSnapshots.filter((s) => s.id !== id),
    }));
  }, []);

  const exportBackup = useCallback(() => exportLearnerJson(state), [state]);

  const importBackup = useCallback(
    (json: string, mode: 'replace' | 'merge'): { ok: true } | { ok: false; error: string } => {
      const parsed = parseImportedBackup(json);
      if (!parsed.ok) return parsed;
      setState((prev) => (mode === 'merge' ? mergeLearnerStates(prev, parsed.state) : parsed.state));
      return { ok: true };
    },
    [],
  );

  const resetAllProgress = useCallback(() => {
    setState(createDefaultLearnerState());
  }, []);

  const jumpToSimulatorLever = useCallback(
    (lever: SliderKey) => {
      setActiveTermId(null);
      setHighlightedLever(lever);
      navigate('simulator');
      window.setTimeout(() => {
        const el = document.getElementById(`sim-lever-${lever}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
      window.setTimeout(() => setHighlightedLever(null), 2600);
    },
    [navigate],
  );

  const jumpToExplorer = useCallback(
    (expId: string) => {
      setActiveTermId(null);
      setActiveExplorerId(expId);
      navigate('explorer');
    },
    [navigate],
  );

  const runAutoDiagnose = useCallback(() => {
    const result = autoDiagnoseFromSimulator(simState, applyFatigue, state.profile.currency);
    setActiveDiagnosticId(result.scenarioId);
    setDiagnosticNote(result.note);
    navigate('diagnostic');
  }, [simState, applyFatigue, state.profile.currency, navigate]);

  const launchQuizForTrack = useCallback(
    (trackId: string, tab: 'flashcards' | 'quiz' = 'quiz') => {
      setActiveTermId(null);
      setPracticeTrackFilter(trackId);
      setPracticeTab(tab);
      navigate('practice');
    },
    [navigate],
  );

  const allTermIds = useMemo(() => ALL_TERMS.map((t) => t.id), []);
  const dueTermIds = useMemo(() => getDueQueue(allTermIds, state.progress), [allTermIds, state.progress]);

  const masteredCount = useMemo(
    () => allTermIds.filter((id) => state.progress[id]?.status === 'mastered').length,
    [allTermIds, state.progress],
  );
  const learningCount = useMemo(
    () =>
      allTermIds.filter((id) => {
        const st = state.progress[id]?.status;
        return st === 'learning' || st === 'reviewing';
      }).length,
    [allTermIds, state.progress],
  );

  const todayActivity = useMemo(() => {
    const key = getLocalDateKey();
    return state.dailyLog[key] ?? { reviewed: 0, learned: 0, quizAnswered: 0 };
  }, [state.dailyLog]);

  const value: LearnerContextValue = {
    state,
    route,
    navigate,
    activeTermId,
    openTerm,
    closeTerm,
    searchOpen,
    setSearchOpen,
    updateProfile,
    dismissOnboarding,
    setCurrency,
    theme,
    setTheme,
    toggleTheme,
    reviewTerm,
    toggleMastered,
    queueForReview,
    getTermStatus,
    toggleBookmark,
    saveNote,
    recordQuizAttempt,
    saveSnapshot,
    deleteSnapshot,
    exportBackup,
    importBackup,
    resetAllProgress,
    dueTermIds,
    masteredCount,
    learningCount,
    todayActivity,
    simState,
    setSimState,
    applyFatigue,
    setApplyFatigue,
    highlightedLever,
    jumpToSimulatorLever,
    activeExplorerId,
    setActiveExplorerId,
    jumpToExplorer,
    activeDiagnosticId,
    setActiveDiagnosticId,
    diagnosticNote,
    setDiagnosticNote,
    runAutoDiagnose,
    practiceTrackFilter,
    setPracticeTrackFilter,
    practiceTab,
    setPracticeTab,
    launchQuizForTrack,
    learnTrackFilter,
    setLearnTrackFilter,
  };

  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>;
}

export function useLearner(): LearnerContextValue {
  const ctx = useContext(LearnerContext);
  if (!ctx) throw new Error('useLearner must be used within LearnerProvider');
  return ctx;
}
