import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Bell, CalendarCheck2, CheckCheck, Flame, GraduationCap, LogIn, Menu, Search, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DifficultyBadge } from '../ui/Badge';
import { getTopicById } from '../../data/topics';

interface TopbarProps {
  onOpenMobileMenu: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ onOpenMobileMenu }) => {
  const { state, allProblems, navigate, markAllNotificationsRead, todaySolvedCount, setAuthModalOpen, isSignedIn } = useApp();
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const notifWrapRef = useRef<HTMLDivElement>(null);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (notifWrapRef.current && !notifWrapRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allProblems.slice(0, 5);
    return allProblems
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.topicId.toLowerCase().includes(q) ||
          p.patterns.some((pat) => pat.toLowerCase().includes(q)) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [query, allProblems]);

  const initials = state.name
    .split(' ')
    .map((s) => s[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <header className="topbar-surface sticky top-0 z-20 h-16 px-4 lg:px-7 flex items-center justify-between gap-4 border-b border-violet-500/15 bg-[#090C1A]/85 backdrop-blur-xl">
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global live search */}
        <div ref={searchWrapRef} className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search DSA problems... (e.g. Pair Sum, Kadane, Binary Search)"
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-white/[0.06] border border-violet-500/20 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25 transition-all"
          />

          {searchFocused && (
            <div className="absolute top-12 left-0 right-0 rounded-2xl bg-[#10142A] border border-violet-500/30 shadow-2xl overflow-hidden z-40">
              <div className="px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 border-b border-white/10">
                {query.trim() ? `Matches (${searchResults.length})` : 'Quick Jump'}
              </div>
              {searchResults.length === 0 ? (
                <div className="p-4 text-sm text-slate-400 text-center">
                  No problems found matching "{query}".
                </div>
              ) : (
                <div className="divide-y divide-white/5">
                  {searchResults.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        navigate({ page: 'problem', problemId: p.id });
                        setSearchFocused(false);
                        setQuery('');
                      }}
                      className="w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-violet-500/15 transition-colors"
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{p.title}</div>
                        <div className="text-[11px] text-slate-400">
                          {getTopicById(p.topicId)?.title} · {p.patterns[0]}
                        </div>
                      </div>
                      <DifficultyBadge difficulty={p.difficulty} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Status Pills */}
      <div className="flex items-center gap-2.5 shrink-0">
        {state.role === 'teacher' && (
          <button
            onClick={() => navigate({ page: 'teacher' })}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/25 transition-colors"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Teacher
          </button>
        )}

        <button
          onClick={() => navigate({ page: 'progress' })}
          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-xs font-semibold hover:bg-emerald-500/25 transition-colors"
          title="Today's solved questions vs daily goal"
        >
          <CalendarCheck2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Today: {todaySolvedCount}/{state.dailyGoal}</span>
        </button>

        <button
          onClick={() => navigate({ page: 'progress' })}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-200 text-xs font-semibold hover:bg-violet-500/25 transition-colors"
          title="View learning streak"
        >
          <Flame className="w-3.5 h-3.5 text-orange-400" />
          <span>{state.streakDays} Day Streak</span>
        </button>

        <button
          onClick={() => navigate({ page: 'leaderboard' })}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-200 text-xs font-semibold hover:bg-amber-500/25 transition-colors"
          title="View XP leaderboard"
        >
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>{state.xp.toLocaleString()} XP</span>
        </button>

        {/* Notifications */}
        <div ref={notifWrapRef} className="relative">
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-[18px] h-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-[#090C1A]" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#10142A] border border-violet-500/30 shadow-2xl overflow-hidden z-40">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <span className="text-sm font-bold text-white">Notifications</span>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1 text-[11px] text-violet-300 hover:text-white"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Mark read
                  </button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-white/5">
                {state.notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`px-4 py-3 ${n.read ? 'opacity-65' : 'bg-violet-500/[0.06]'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">{n.title}</span>
                      <span className="text-[10px] text-slate-400">{n.time}</span>
                    </div>
                    <p className="text-[12px] text-slate-300/90 mt-1">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          onClick={() => setAuthModalOpen(true)}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 transition-colors"
          title="Switch account or sign in with Login ID & Password"
        >
          <LogIn className="w-3.5 h-3.5 text-violet-300" />
          <span>{isSignedIn ? `@${state.loginId}` : 'Login'}</span>
        </button>

        {/* Profile Avatar */}
        <button
          onClick={() => navigate({ page: 'profile' })}
          className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white ring-2 ring-violet-400/40 hover:scale-105 transition-transform"
          title={`Profile: ${state.name}`}
        >
          {initials}
        </button>
      </div>
    </header>
  );
};
