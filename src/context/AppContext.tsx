import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AppNotification,
  DoubtItem,
  Problem,
  RoutePage,
  SubmissionRecord,
  TopicId,
  UserAssignment,
  UserProgressState,
} from '../types/dsa';
import {
  daysAgoKey,
  loadProgressState,
  resetProgressState,
  saveProgressState,
  todayDateKey,
} from '../services/storage';
import {
  authenticateUser,
  getActiveLoginId,
  registerAccount,
  setActiveLoginId,
  updateAccountDetails,
} from '../services/auth';
import { ARRAY_PROBLEM_IDS, getAllProblems } from '../data/problems';
import { computeUnlockedBadges, getLevelInfo } from '../data/badges';
import { generateMentorDoubtReply } from '../data/doubts';

export interface RouteState {
  page: RoutePage;
  topicId?: TopicId;
  problemId?: string;
  labModule?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextValue {
  route: RouteState;
  navigate: (next: RouteState) => void;
  state: UserProgressState;
  allProblems: Problem[];
  unlockedBadgeIds: string[];
  levelInfo: ReturnType<typeof getLevelInfo>;
  todaySolvedCount: number;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  isSignedIn: boolean;
  login: (loginId: string, password: string) => { ok: boolean; error?: string };
  register: (params: {
    loginId: string;
    password: string;
    displayName: string;
    role: 'student' | 'teacher';
    dailyGoal?: number;
  }) => { ok: boolean; error?: string };
  logout: () => void;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  recordSubmission: (record: SubmissionRecord, problem: Problem) => void;
  completeQuiz: (problemId: string, xpBonus: number) => void;
  completeMission: (missionId: string, xpBonus: number) => void;
  recordTopicStudy: (topicId: TopicId) => void;
  toggleTheme: () => void;
  setRole: (role: 'student' | 'teacher') => void;
  updateProfile: (
    patch: Partial<
      Pick<
        UserProgressState,
        'name' | 'bio' | 'dailyGoal' | 'codeApiEndpoint' | 'supabaseUrl' | 'supabaseAnonKey'
      >
    > & { newPassword?: string }
  ) => void;
  markAllNotificationsRead: () => void;
  addCustomProblem: (problem: Problem) => void;
  deleteCustomProblem: (id: string) => void;
  addAssignment: (assignment: UserAssignment) => void;
  toggleSheetSolved: (sheetId: string) => void;
  toggleSheetRevision: (sheetId: string) => void;
  addDoubt: (topicId: TopicId, question: string, problemId?: string) => void;
  replyToDoubt: (doubtId: string, answer: string) => void;
  resetAllProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { page: 'dashboard' };
  const parts = raw.split('/');
  const first = parts[0] as RoutePage;
  if (first === 'topic' && parts[1]) {
    return { page: 'topic', topicId: parts[1] as TopicId };
  }
  if (first === 'problem' && parts[1]) {
    return { page: 'problem', problemId: parts[1] };
  }
  const validPages: RoutePage[] = [
    'dashboard',
    'learn',
    'practice',
    'visual-lab',
    'challenges',
    'leaderboard',
    'progress',
    'profile',
    'teacher',
    'apna-sheet',
  ];
  if (validPages.includes(first)) return { page: first };
  return { page: 'dashboard' };
}

function buildHash(route: RouteState): string {
  if (route.page === 'topic' && route.topicId) return `#/topic/${route.topicId}`;
  if (route.page === 'problem' && route.problemId) return `#/problem/${route.problemId}`;
  return `#/${route.page}`;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeLoginId, setActiveId] = useState<string>(() => getActiveLoginId() || 'guest');
  const [isSignedIn, setIsSignedIn] = useState<boolean>(() => Boolean(getActiveLoginId()));
  const [state, setState] = useState<UserProgressState>(() =>
    loadProgressState(getActiveLoginId() || 'guest')
  );
  const [route, setRoute] = useState<RouteState>(() => parseHash());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    saveProgressState(state);
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [state.theme]);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setState((prev) => ({ ...prev, minutesSpent: prev.minutesSpent + 1 }));
    }, 60000);
    return () => window.clearInterval(id);
  }, []);

  const pushToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const navigate = (next: RouteState) => {
    setRoute(next);
    window.location.hash = buildHash(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const login = (loginId: string, password: string) => {
    const res = authenticateUser(loginId, password);
    if (!res.ok) return { ok: false, error: res.error };
    setActiveId(res.account.loginId);
    setIsSignedIn(true);
    const loaded = loadProgressState(res.account.loginId);
    setState({
      ...loaded,
      name: res.account.displayName,
      loginId: res.account.loginId,
      role: res.account.role,
      dailyGoal: res.account.dailyGoal,
      bio: res.account.bio,
    });
    setAuthModalOpen(false);
    pushToast({
      title: `Signed in as ${res.account.displayName}`,
      description: `Login ID: ${res.account.loginId} (${res.account.role})`,
      tone: 'success',
    });
    return { ok: true };
  };

  const register = (params: {
    loginId: string;
    password: string;
    displayName: string;
    role: 'student' | 'teacher';
    dailyGoal?: number;
  }) => {
    const res = registerAccount(params);
    if (!res.ok) return { ok: false, error: res.error };
    setActiveId(res.account.loginId);
    setIsSignedIn(true);
    const fresh = loadProgressState(res.account.loginId);
    setState({
      ...fresh,
      name: res.account.displayName,
      loginId: res.account.loginId,
      role: res.account.role,
      dailyGoal: res.account.dailyGoal,
      bio: res.account.bio,
    });
    setAuthModalOpen(false);
    pushToast({
      title: `Account Created: ${res.account.displayName}`,
      description: 'Your personal daily tracker and XP progress are now active.',
      tone: 'success',
    });
    return { ok: true };
  };

  const logout = () => {
    setActiveLoginId(null);
    setIsSignedIn(false);
    setActiveId('guest');
    setState(loadProgressState('guest'));
    setAuthModalOpen(true);
    pushToast({ title: 'Signed out', description: 'You are now viewing as a fresh guest learner.', tone: 'info' });
  };

  const allProblems = useMemo(
    () => getAllProblems(state.customProblems),
    [state.customProblems]
  );

  const unlockedBadgeIds = useMemo(
    () => computeUnlockedBadges(state, ARRAY_PROBLEM_IDS),
    [state]
  );

  const levelInfo = useMemo(() => getLevelInfo(state.xp), [state.xp]);
  const todaySolvedCount = state.dailySolvedCounts[todayDateKey()] || 0;

  const advanceStreak = (prev: UserProgressState) => {
    const today = todayDateKey();
    if (prev.lastActiveDate === today) {
      return { streakDays: Math.max(1, prev.streakDays), lastActiveDate: today };
    }
    const yesterday = daysAgoKey(1);
    return {
      streakDays: prev.lastActiveDate === yesterday ? prev.streakDays + 1 : 1,
      lastActiveDate: today,
    };
  };

  const recordSubmission = (record: SubmissionRecord, problem: Problem) => {
    const today = todayDateKey();
    setState((prev) => {
      const attempted = prev.attemptedProblemIds.includes(problem.id)
        ? prev.attemptedProblemIds
        : [...prev.attemptedProblemIds, problem.id];

      const alreadySolved = prev.solvedProblemIds.includes(problem.id);
      const solved =
        record.passed && !alreadySolved
          ? [...prev.solvedProblemIds, problem.id]
          : prev.solvedProblemIds;

      const xpGain = record.passed && !alreadySolved ? problem.xpReward : 0;
      const dailyDelta = record.passed && !alreadySolved ? 1 : 0;
      const streakPatch = record.passed ? advanceStreak(prev) : {};
      const notifications: AppNotification[] =
        xpGain > 0
          ? [
              {
                id: `solve-${Date.now()}`,
                title: `Solved: ${problem.title}`,
                message: `Earned +${xpGain} XP by passing all ${record.totalCount} test cases.`,
                time: 'Just now',
                read: false,
                tone: 'emerald',
              },
              ...prev.notifications.slice(0, 12),
            ]
          : prev.notifications;

      return {
        ...prev,
        ...streakPatch,
        attemptedProblemIds: attempted,
        solvedProblemIds: solved,
        dailySolvedCounts: {
          ...prev.dailySolvedCounts,
          [today]: (prev.dailySolvedCounts[today] || 0) + dailyDelta,
        },
        xp: prev.xp + xpGain,
        totalAttempts: prev.totalAttempts + 1,
        successfulAttempts: prev.successfulAttempts + (record.passed ? 1 : 0),
        submissions: [record, ...prev.submissions.slice(0, 49)],
        notifications,
      };
    });

    if (record.passed) {
      const alreadySolved = state.solvedProblemIds.includes(problem.id);
      pushToast({
        title: alreadySolved ? 'All Tests Passed!' : `Solved! +${problem.xpReward} XP`,
        description: alreadySolved
          ? `Great re-verification of ${problem.title}.`
          : `Today's solved count updated! You mastered ${problem.title}.`,
        tone: 'success',
      });
    } else {
      pushToast({
        title: `${record.passedCount}/${record.totalCount} Tests Passed`,
        description: 'Inspect the failing test case feedback to refine your logic.',
        tone: 'warning',
      });
    }
  };

  const completeQuiz = (problemId: string, xpBonus: number) => {
    setState((prev) => {
      if (prev.quizCompletedIds.includes(problemId)) return prev;
      return {
        ...prev,
        ...advanceStreak(prev),
        quizCompletedIds: [...prev.quizCompletedIds, problemId],
        xp: prev.xp + xpBonus,
      };
    });
    if (!state.quizCompletedIds.includes(problemId)) {
      pushToast({
        title: `Learning Check Passed! +${xpBonus} XP`,
        description: 'Concept mastery recorded in your progress dashboard.',
        tone: 'success',
      });
    }
  };

  const completeMission = (missionId: string, xpBonus: number) => {
    setState((prev) => {
      if (prev.missionCompletedIds.includes(missionId)) return prev;
      return {
        ...prev,
        ...advanceStreak(prev),
        missionCompletedIds: [...prev.missionCompletedIds, missionId],
        xp: prev.xp + xpBonus,
      };
    });
    if (!state.missionCompletedIds.includes(missionId)) {
      pushToast({
        title: `Mission Complete! +${xpBonus} XP`,
        description: 'You predicted the algorithm steps accurately.',
        tone: 'success',
      });
    }
  };

  const recordTopicStudy = (topicId: TopicId) => {
    setState((prev) => ({
      ...prev,
      topicStudyCounts: {
        ...prev.topicStudyCounts,
        [topicId]: (prev.topicStudyCounts[topicId] || 0) + 1,
      },
    }));
  };

  const toggleTheme = () => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  };

  const setRole = (role: 'student' | 'teacher') => {
    setState((prev) => ({ ...prev, role }));
    updateAccountDetails(activeLoginId, { role });
    pushToast({
      title: `Switched to ${role === 'teacher' ? 'Teacher / Admin' : 'Student'} Mode`,
      description:
        role === 'teacher'
          ? 'Teacher Studio is now available in the sidebar.'
          : 'Viewing the student learning experience.',
      tone: 'info',
    });
  };

  const updateProfile = (
    patch: Partial<
      Pick<
        UserProgressState,
        'name' | 'bio' | 'dailyGoal' | 'codeApiEndpoint' | 'supabaseUrl' | 'supabaseAnonKey'
      >
    > & { newPassword?: string }
  ) => {
    const { newPassword, ...rest } = patch;
    setState((prev) => ({ ...prev, ...rest }));
    updateAccountDetails(activeLoginId, {
      displayName: rest.name,
      bio: rest.bio,
      dailyGoal: rest.dailyGoal,
      newPassword,
    });
    pushToast({
      title: 'Profile & Settings Saved',
      description: newPassword ? 'Password and preferences updated.' : 'Preferences saved.',
      tone: 'success',
    });
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const addCustomProblem = (problem: Problem) => {
    setState((prev) => ({
      ...prev,
      customProblems: [problem, ...prev.customProblems],
    }));
    pushToast({
      title: 'Problem Published',
      description: `"${problem.title}" is now live in the DSA Learning Library.`,
      tone: 'success',
    });
  };

  const deleteCustomProblem = (id: string) => {
    setState((prev) => ({
      ...prev,
      customProblems: prev.customProblems.filter((p) => p.id !== id),
    }));
    pushToast({ title: 'Custom problem removed', tone: 'info' });
  };

  const addAssignment = (assignment: UserAssignment) => {
    setState((prev) => ({
      ...prev,
      assignments: [assignment, ...prev.assignments],
    }));
    pushToast({
      title: 'Assignment Created',
      description: `"${assignment.title}" assigned with ${assignment.problemIds.length} problems.`,
      tone: 'success',
    });
  };

  const toggleSheetSolved = (sheetId: string) => {
    const already = state.sheetSolvedIds.includes(sheetId);
    const today = todayDateKey();
    setState((prev) => ({
      ...prev,
      sheetSolvedIds: already
        ? prev.sheetSolvedIds.filter((id) => id !== sheetId)
        : [...prev.sheetSolvedIds, sheetId],
      dailySolvedCounts: {
        ...prev.dailySolvedCounts,
        [today]: Math.max(0, (prev.dailySolvedCounts[today] || 0) + (already ? -1 : 1)),
      },
      xp: already ? prev.xp : prev.xp + 15,
    }));
    if (!already) {
      pushToast({ title: 'Sheet Problem Solved! +15 XP', description: 'Daily solved tracker updated.', tone: 'success' });
    }
  };

  const toggleSheetRevision = (sheetId: string) => {
    setState((prev) => ({
      ...prev,
      sheetRevisionIds: prev.sheetRevisionIds.includes(sheetId)
        ? prev.sheetRevisionIds.filter((id) => id !== sheetId)
        : [...prev.sheetRevisionIds, sheetId],
    }));
  };

  const addDoubt = (topicId: TopicId, question: string, problemId?: string) => {
    const clean = question.trim();
    if (!clean) return;
    const item: DoubtItem = {
      id: `doubt-${Date.now()}`,
      topicId,
      problemId,
      authorName: state.name,
      authorRole: state.role,
      question: clean,
      answer: generateMentorDoubtReply(topicId, clean),
      status: 'answered',
      createdAt: todayDateKey(),
    };
    setState((prev) => ({
      ...prev,
      doubts: [item, ...prev.doubts],
    }));
    pushToast({
      title: 'Doubt Posted & Mentor Answer Ready!',
      description: 'Check the Doubt Session panel for your explanation.',
      tone: 'success',
    });
  };

  const replyToDoubt = (doubtId: string, answer: string) => {
    if (!answer.trim()) return;
    setState((prev) => ({
      ...prev,
      doubts: prev.doubts.map((d) =>
        d.id === doubtId ? { ...d, answer: answer.trim(), status: 'answered' } : d
      ),
    }));
    pushToast({ title: 'Reply published to Doubt Session', tone: 'success' });
  };

  const resetAllProgress = () => {
    const fresh = resetProgressState(activeLoginId);
    setState(fresh);
    pushToast({ title: 'Progress reset', description: 'Returned to starter state.', tone: 'info' });
  };

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        state,
        allProblems,
        unlockedBadgeIds,
        levelInfo,
        todaySolvedCount,
        authModalOpen,
        setAuthModalOpen,
        isSignedIn,
        login,
        register,
        logout,
        toasts,
        dismissToast,
        pushToast,
        recordSubmission,
        completeQuiz,
        completeMission,
        recordTopicStudy,
        toggleTheme,
        setRole,
        updateProfile,
        markAllNotificationsRead,
        addCustomProblem,
        deleteCustomProblem,
        addAssignment,
        toggleSheetSolved,
        toggleSheetRevision,
        addDoubt,
        replyToDoubt,
        resetAllProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
