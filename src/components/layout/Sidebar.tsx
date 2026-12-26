import React from 'react';
import {
  BookOpen,
  CheckSquare,
  Code2,
  FlaskConical,
  GraduationCap,
  Home,
  Layers,
  Moon,
  Sun,
  TrendingUp,
  Trophy,
  BarChart3,
  UserCircle,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RoutePage } from '../../types/dsa';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{ id: RoutePage; label: string; icon: React.FC<{ className?: string }> }> = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'learn', label: 'Learn DSA', icon: BookOpen },
  { id: 'apna-sheet', label: '375 DSA Sheet', icon: Layers },
  { id: 'practice', label: 'Practice Problems', icon: CheckSquare },
  { id: 'visual-lab', label: 'Visual Lab', icon: FlaskConical },
  { id: 'challenges', label: 'Challenges', icon: Trophy },
  { id: 'leaderboard', label: 'Leaderboard', icon: BarChart3 },
  { id: 'progress', label: 'My Progress', icon: TrendingUp },
  { id: 'profile', label: 'Profile', icon: UserCircle },
];

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { route, navigate, state, toggleTheme, levelInfo } = useApp();

  const handleNav = (id: RoutePage) => {
    navigate({ page: id });
    onCloseMobile();
  };

  const isActive = (id: RoutePage) => {
    if (route.page === id) return true;
    if (id === 'learn' && route.page === 'topic') return true;
    if (id === 'practice' && route.page === 'problem') return true;
    return false;
  };

  const content = (
    <div className="sidebar-surface flex flex-col h-full w-64 bg-[#0B0E1D] border-r border-violet-500/15 px-4 py-5 select-none">
      {/* Brand Logo */}
      <div className="flex items-center justify-between px-2 mb-7">
        <button
          onClick={() => handleNav('dashboard')}
          className="flex items-center gap-3 text-left group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 via-indigo-500 to-blue-500 flex items-center justify-center shadow-glow-purple group-hover:scale-105 transition-transform">
            <Code2 className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <div className="text-[18px] font-extrabold leading-tight tracking-tight text-white">
              DSA
            </div>
            <div className="text-[14px] font-semibold leading-tight text-violet-300">
              PlayLab
            </div>
          </div>
        </button>

        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto pr-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.id);
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-all ${
                active
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-glow-purple'
                  : 'text-slate-300/85 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <Icon className={`w-[18px] h-[18px] shrink-0 ${active ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}

        {state.role === 'teacher' && (
          <button
            onClick={() => handleNav('teacher')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-all mt-2 border ${
              route.page === 'teacher'
                ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white border-emerald-400/40'
                : 'text-emerald-300 border-emerald-500/25 bg-emerald-500/10 hover:bg-emerald-500/20'
            }`}
          >
            <GraduationCap className="w-[18px] h-[18px] shrink-0" />
            <span>Teacher Studio</span>
          </button>
        )}
      </nav>

      {/* Level Motivation Card (replaces decorative Pro upsell with real interactive feature) */}
      <div className="mt-4 rounded-2xl p-4 bg-gradient-to-br from-violet-600/20 via-indigo-600/15 to-blue-600/10 border border-violet-500/25 text-center">
        <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
          <Trophy className="w-5 h-5 text-white" />
        </div>
        <div className="text-sm font-bold text-white">Level {levelInfo.level}</div>
        <div className="text-[11px] text-violet-200/80 mb-2.5">{levelInfo.title}</div>
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-3">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-500"
            style={{ width: `${levelInfo.progressPct}%` }}
          />
        </div>
        <button
          onClick={() => handleNav('challenges')}
          className="w-full py-2 rounded-xl text-xs font-semibold text-white btn-primary"
        >
          Open Missions →
        </button>
      </div>

      {/* Theme Toggle */}
      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between px-2">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          {state.theme === 'dark' ? (
            <Moon className="w-4 h-4 text-violet-400" />
          ) : (
            <Sun className="w-4 h-4 text-amber-400" />
          )}
          <span>{state.theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
        </div>
        <button
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className={`relative w-11 h-6 rounded-full transition-colors ${
            state.theme === 'dark' ? 'bg-violet-600' : 'bg-amber-400'
          }`}
        >
          <span
            className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
              state.theme === 'dark' ? 'left-[22px]' : 'left-0.5'
            }`}
          />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed rail */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-30 w-64">{content}</aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full">{content}</aside>
        </div>
      )}
    </>
  );
};
