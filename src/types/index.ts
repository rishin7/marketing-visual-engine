export type SliderKey =
  | 'spend'
  | 'cpm'
  | 'ctr'
  | 'lpv'
  | 'cvr'
  | 'aov'
  | 'margin'
  | 'freq'
  | 'repeat';

export type CurrencyCode = 'INR' | 'USD';

export type RouteId =
  | 'today'
  | 'learn'
  | 'practice'
  | 'simulator'
  | 'explorer'
  | 'diagnostic'
  | 'profile';

export interface SimState {
  spend: number;
  cpm: number;
  ctr: number;
  lpv: number;
  cvr: number;
  aov: number;
  margin: number;
  freq: number;
  repeat: number;
}

export interface EffectiveSimState extends SimState {
  effCpm: number;
  effCtr: number;
  fatigueActive: boolean;
  cpmPenaltyPct: number;
  ctrPenaltyPct: number;
}

export interface ComputedMetrics {
  impressions: number;
  reach: number;
  clicks: number;
  lpvs: number;
  purchases: number;
  revenue: number;
  grossProfit: number;
  netProfit: number;
  cpc: number;
  costPerLpv: number;
  cpa: number;
  roas: number;
  poas: number;
  breakEvenRoas: number;
  ltv: number;
  ltvCac: number;
  effCpm: number;
  effCtr: number;
  fatigueActive: boolean;
  cpmPenaltyPct: number;
  ctrPenaltyPct: number;
}

export interface SliderConfig {
  key: SliderKey;
  label: string;
  shortLabel: string;
  unit: 'money' | 'pct' | 'ratio';
  min: number;
  max: number;
  step: number;
  baseline: number;
  termId: string;
  hint: string;
}

export interface PresetConfig {
  id: 'baseline' | 'fatigue' | 'brokenLP' | 'aovBoost' | 'scalingWall';
  label: string;
  emoji: string;
  desc: string;
  values: SimState;
}

export type RippleChipTone = 'good' | 'bad' | 'warn' | 'neutral';

export interface RippleRuleDirection {
  chips: [string, RippleChipTone][];
  text: string;
}

export type RippleRulesMap = Record<
  SliderKey,
  { name: string; up: RippleRuleDirection; down: RippleRuleDirection }
>;

export interface ExplorerDirectionInfo {
  ripples: [string, RippleChipTone][];
  reality: string[];
  action: string;
}

export interface ExplorerMetric {
  id: string;
  name: string;
  full: string;
  simLever?: SliderKey;
  direction: 'higher' | 'lower' | 'context';
  dirLabel: string;
  formula: string;
  numLabel: string;
  denLabel: string;
  mathBase: string;
  mathNumUp: string;
  mathDenUp: string;
  up: ExplorerDirectionInfo;
  down: ExplorerDirectionInfo;
}

export interface DepNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

export type DepEdge = [string, string];

export interface DiagnosticNode {
  stage: string;
  status: 'primary' | 'secondary' | 'normal';
  metric: string;
  benchmark: string;
  playbook: string;
  termId?: string;
}

export interface DiagnosticScenario {
  id: 'lowRoas' | 'noClicks' | 'clickNoBuy' | 'adDied' | 'highCpm' | 'cheapLeads' | 'fakeRoas';
  symptom: string;
  nodes: DiagnosticNode[];
}

export type CausalType = 'math' | 'directional' | 'context';
export type Direction = 'higher' | 'lower' | 'context';
export type Difficulty = 'foundation' | 'core' | 'advanced';

export interface RippleImpact {
  statement: string;
  explanation: string;
  type: CausalType;
}

export interface DirectionChecklist {
  checks: string[];
  actions: string[];
}

export interface MetricPlaybook {
  whenUp: DirectionChecklist;
  whenDown: DirectionChecklist;
}

export interface FormulaVar {
  symbol: string;
  meaning: string;
  termId?: string;
}

export interface ExampleCheck {
  fn: string;
  inputs: Record<string, number>;
  expected: number;
  tolerance?: number;
}

export interface TermExample {
  scenario: string;
  calculation?: string;
  result: string;
  check?: ExampleCheck;
}

export interface TermRecord {
  id: string;
  term: string;
  acronym?: string;
  trackId: string;
  secondaryTrackIds?: string[];
  difficulty: Difficulty;
  dir: Direction;
  origin: 'core-engine' | 'expanded';
  originalTermName?: string;
  expId?: string;
  simLever?: SliderKey;
  calcId?: string;
  formula?: string;
  formulaVars?: FormulaVar[];
  plainSummary: string;
  explanation: string;
  whyItMatters: string;
  example: TermExample;
  commonMistake: string;
  ripples: RippleImpact[];
  whenUp?: string;
  whenDown?: string;
  relatedIds: string[];
  tags: string[];
}

export interface TrackRecord {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  group: 'performance' | 'full-funnel';
  accent: string;
  order: number;
  iconName: string;
  coreCount: number;
}

export interface QuizItem {
  id: string;
  kind: 'cause-effect' | 'term-match' | 'formula-lab' | 'diagnostic';
  trackId: string;
  termId?: string;
  origin?: 'core-engine' | 'expanded';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  causalType?: CausalType;
  metaLabel?: string;
}

export type SrsStatus = 'new' | 'learning' | 'reviewing' | 'mastered';
export type SrsRating = 1 | 2 | 3 | 4;

export interface SrsState {
  reps: number;
  intervalDays: number;
  ease: number;
  lapses: number;
  dueAt: number;
  lastReviewedAt: number;
  status: SrsStatus;
}

export interface QuizAttempt {
  id: string;
  timestamp: number;
  mode: 'cause-effect' | 'term-match' | 'formula-lab' | 'diagnostic' | 'mixed';
  trackId: string;
  score: number;
  total: number;
  missedTermIds: string[];
}

export interface SavedSnapshot {
  id: string;
  label: string;
  createdAt: number;
  state: SimState;
  applyFatigue: boolean;
}

export interface DailyActivity {
  reviewed: number;
  learned: number;
  quizAnswered: number;
}

export type ThemeMode = 'light' | 'dark';

export interface LearnerProfile {
  name: string;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  dailyNewGoal: number;
  dailyReviewGoal: number;
  currency: CurrencyCode;
  theme?: ThemeMode;
  onboarded: boolean;
  createdAt: number;
}

export interface LearnerState {
  schemaVersion: 1;
  profile: LearnerProfile;
  progress: Record<string, SrsState>;
  bookmarks: string[];
  notes: Record<string, string>;
  quizHistory: QuizAttempt[];
  streak: {
    current: number;
    longest: number;
    lastActiveDate: string | null;
  };
  dailyLog: Record<string, DailyActivity>;
  savedSnapshots: SavedSnapshot[];
  onboardingDismissed: boolean;
}

export interface CalcInputDef {
  key: string;
  label: string;
  defaultValue: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
}

export interface CalcDefinition {
  id: string;
  title: string;
  formulaText: string;
  termId: string;
  inputs: CalcInputDef[];
  compute: (values: Record<string, number>) => {
    value: number;
    formatted: string;
    secondary?: string;
    interpretation: string;
  };
}
