import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AppShell } from './components/layout/AppShell';
import { DashboardPage } from './pages/DashboardPage';
import { LearnDSAPage } from './pages/LearnDSAPage';
import { TopicDetailPage } from './pages/TopicDetailPage';
import { PracticeProblemsPage } from './pages/PracticeProblemsPage';
import { ProblemDetailPage } from './pages/ProblemDetailPage';
import { VisualLabPage } from './pages/VisualLabPage';
import { ChallengesPage } from './pages/ChallengesPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { ProgressPage } from './pages/ProgressPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { TeacherDashboardPage } from './pages/TeacherDashboardPage';
import { ApnaSheetPage } from './pages/ApnaSheetPage';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#070913] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-rose-500/35 bg-[#12172f] p-6 space-y-3 text-center">
            <h2 className="text-lg font-bold text-rose-300">Something went wrong</h2>
            <p className="text-xs text-slate-300 font-mono">{this.state.message}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white btn-primary"
            >
              Reload DSA PlayLab
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const PageRouter: React.FC = () => {
  const { route } = useApp();

  switch (route.page) {
    case 'dashboard':
      return <DashboardPage />;
    case 'learn':
      return <LearnDSAPage />;
    case 'topic':
      return <TopicDetailPage topicId={route.topicId || 'arrays'} />;
    case 'practice':
      return <PracticeProblemsPage />;
    case 'problem':
      return <ProblemDetailPage problemId={route.problemId || 'arr-pair-sum-indices'} />;
    case 'visual-lab':
      return <VisualLabPage initialModule={route.labModule} />;
    case 'challenges':
      return <ChallengesPage />;
    case 'leaderboard':
      return <LeaderboardPage />;
    case 'progress':
      return <ProgressPage />;
    case 'profile':
      return <ProfileSettingsPage />;
    case 'teacher':
      return <TeacherDashboardPage />;
    case 'apna-sheet':
      return <ApnaSheetPage />;
    default:
      return <DashboardPage />;
  }
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell>
          <PageRouter />
        </AppShell>
      </AppProvider>
    </ErrorBoundary>
  );
}
