export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type TopicId =
  | 'arrays'
  | 'strings'
  | 'searching-sorting'
  | 'linked-lists'
  | 'stacks-queues'
  | 'recursion'
  | 'trees'
  | 'graphs'
  | 'dynamic-programming'
  | 'hashing';

export type SupportedLanguage = 'javascript' | 'python' | 'cpp' | 'java';

export type RoutePage =
  | 'dashboard'
  | 'learn'
  | 'practice'
  | 'topic'
  | 'problem'
  | 'visual-lab'
  | 'challenges'
  | 'leaderboard'
  | 'progress'
  | 'profile'
  | 'teacher'
  | 'apna-sheet';

export interface TopicConcept {
  title: string;
  summary: string;
  timeComplexity?: string;
}

export interface TopicWhyTool {
  tool: string;
  why: string;
  vsAlternative: string;
}

export interface LabExperimentMeta {
  code: string;
  title: string;
  objective: string;
  visualLabId?: 'array' | 'string' | 'stack' | 'queue' | 'linked-list' | 'bst' | 'graph' | 'sorting' | 'searching';
  sampleProblemId?: string;
}

export interface TopicMeta {
  id: TopicId;
  title: string;
  shortDesc: string;
  fullDesc: string;
  difficulty: Difficulty;
  accentFrom: string;
  accentTo: string;
  glowColor: string;
  targetCapacity: number; // Planned capacity for 1,000+ library
  patterns: string[];
  concepts: TopicConcept[];
  solveSteps?: string[];
  whyTools?: TopicWhyTool[];
  syllabusUnit?: string;
  syllabusTopics?: string[];
  labExperiments?: LabExperimentMeta[];
  recommendedTrial?: boolean;
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface ArrayVizPointer {
  index: number;
  label: string;
  color: 'purple' | 'cyan' | 'amber' | 'emerald' | 'rose' | 'blue';
}

export interface AlgorithmStep {
  title: string;
  description: string;
  array: (number | string)[];
  highlightIndices?: number[];
  compareIndices?: number[];
  foundIndices?: number[];
  swappedIndices?: number[];
  dimIndices?: number[];
  pointers?: ArrayVizPointer[];
  variables?: Record<string, string | number>;
  structureView?: {
    label: string;
    entries: Array<{ key: string; value: string; highlight?: boolean }>;
  };
  arc?: { from: number; to: number; label?: string; color?: string };
  badge?: { text: string; tone: 'info' | 'success' | 'warning' | 'danger' };
  codeLine: Partial<Record<SupportedLanguage, number>>; // 1-indexed line highlight
  // Optional interactive prediction question for DSA Interactive Mission Mode
  predictionPrompt?: {
    question: string;
    options: string[];
    correctIndex: number;
    hint: string;
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  whyUsed?: string;
}

export interface TestCase {
  id: string;
  name: string;
  inputDisplay: string;
  args: unknown[];
  expected: unknown;
  hidden?: boolean;
}

export interface VariableNote {
  name: string;
  role: string;
}

export interface FunctionWhyNote {
  item: string;
  why: string;
  vsAlternative?: string;
}

export interface ApproachOption {
  rank: number;
  name: string;
  tier: 'Brute Force' | 'Better' | 'Alternative' | 'Optimal';
  time: string;
  space: string;
  idea: string;
  whyUse: string;
  steps: string[];
  codeJs?: string;
}

export interface SheetQuestion {
  id: string;
  topic: string;
  title: string;
  companies: string;
  remarks?: string;
  difficulty: Difficulty;
  linkedProblemId?: string;
  approaches?: ApproachOption[];
}

export interface Problem {
  id: string;
  slug: string;
  title: string;
  topicId: TopicId;
  difficulty: Difficulty;
  patterns: string[];
  tags: string[];
  xpReward: number;
  estimatedMinutes: number;
  description: string;
  examples: ProblemExample[];
  constraints: string[];
  conceptExplanation: string;
  conceptTakeaways: string[];
  logicBreakdown: {
    whatIsAsked: string;
    approach: string;
    whyItWorks: string;
    walkthrough: string[];
  };
  complexity: {
    time: string;
    timeExplanation: string;
    space: string;
    spaceExplanation: string;
    exampleNote?: string;
  };
  codeSolutions: Record<SupportedLanguage, string>;
  variableNotes: VariableNote[];
  whyUsed?: FunctionWhyNote[];
  approaches?: ApproachOption[];
  starterCode: Record<SupportedLanguage, string>;
  functionName: string;
  testCases: TestCase[];
  // Actual algorithm trace steps for interactive visualization
  steps: AlgorithmStep[];
  quiz: QuizQuestion[];
  isCustom?: boolean;
  createdBy?: string;
}

export interface BadgeItem {
  id: string;
  name: string;
  description: string;
  icon: 'trophy' | 'code' | 'star' | 'flame' | 'zap' | 'target' | 'shield' | 'award';
  color: string;
  requirementText: string;
}

export interface MissionItem {
  id: string;
  title: string;
  description: string;
  problemId: string;
  xpReward: number;
  timeLimitMinutes: number;
  type: 'daily' | 'weekly' | 'interactive';
  difficulty: Difficulty;
  goalLabel: string;
}

export interface SubmissionRecord {
  problemId: string;
  language: SupportedLanguage;
  passed: boolean;
  passedCount: number;
  totalCount: number;
  runtimeMs: number;
  timestamp: string;
}

export interface UserAssignment {
  id: string;
  title: string;
  dueDate: string;
  problemIds: string[];
  description: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  tone: 'purple' | 'emerald' | 'amber' | 'blue';
}

export interface UserAccount {
  id: string;
  loginId: string;
  passwordHash: string;
  displayName: string;
  role: 'student' | 'teacher';
  dailyGoal: number;
  bio: string;
  createdAt: string;
}

export interface DoubtItem {
  id: string;
  topicId: TopicId;
  problemId?: string;
  authorName: string;
  authorRole: 'student' | 'teacher';
  question: string;
  answer: string;
  status: 'answered' | 'open';
  createdAt: string;
}

export interface UserProgressState {
  name: string;
  loginId?: string;
  bio?: string;
  dailyGoal: number;
  role: 'student' | 'teacher';
  theme: 'dark' | 'light';
  solvedProblemIds: string[];
  attemptedProblemIds: string[];
  quizCompletedIds: string[];
  missionCompletedIds: string[];
  sheetSolvedIds: string[];
  sheetRevisionIds: string[];
  dailySolvedCounts: Record<string, number>;
  doubts: DoubtItem[];
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  minutesSpent: number;
  totalAttempts: number;
  successfulAttempts: number;
  submissions: SubmissionRecord[];
  topicStudyCounts: Partial<Record<TopicId, number>>;
  customProblems: Problem[];
  assignments: UserAssignment[];
  notifications: AppNotification[];
  codeApiEndpoint: string; // Optional Judge0/Piston endpoint override for Python/C++/Java
  supabaseUrl: string;
  supabaseAnonKey: string;
}
