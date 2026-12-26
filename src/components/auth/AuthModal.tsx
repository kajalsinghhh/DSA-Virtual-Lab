import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, KeyRound, LogIn, UserCheck, UserPlus, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AuthModal: React.FC = () => {
  const { authModalOpen, setAuthModalOpen, login, register } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [dailyGoal, setDailyGoal] = useState(5);
  const [error, setError] = useState('');

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (mode === 'login') {
      const res = login(loginId, password);
      if (!res.ok) setError(res.error || 'Invalid credentials');
    } else {
      const res = register({ loginId, password, displayName, role, dailyGoal });
      if (!res.ok) setError(res.error || 'Could not create account');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md rounded-3xl bg-[#0F132A] border border-violet-500/35 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-violet-600/25 to-indigo-600/15 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center shadow-glow-purple">
              <KeyRound className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-white">
                {mode === 'login' ? 'Sign In to DSA PlayLab' : 'Create Learner Account'}
              </div>
              <div className="text-[11px] text-violet-200">
                Save your daily solved tracker, XP &amp; doubts per account
              </div>
            </div>
          </div>

          <button
            onClick={() => setAuthModalOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
            aria-label="Close login modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Switch Mode */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#080B19] border border-white/10">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                mode === 'login' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                mode === 'register' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              Create Account
            </button>
          </div>

          {error && (
            <div className="rounded-xl bg-rose-500/15 border border-rose-500/35 px-3.5 py-2.5 text-xs text-rose-200">
              {error}
            </div>
          )}

          {mode === 'register' && (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Full Name</label>
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                required
                className="w-full h-10 px-3 rounded-xl bg-[#080B19] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Login ID (Username or Email)</label>
            <input
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              placeholder="e.g. alex or priya@college.edu"
              required
              className="w-full h-10 px-3 rounded-xl bg-[#080B19] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (min 4 chars)"
              required
              className="w-full h-10 px-3 rounded-xl bg-[#080B19] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
            />
          </div>

          {mode === 'register' && (
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'student' | 'teacher')}
                  className="w-full h-10 px-3 rounded-xl bg-[#080B19] border border-white/15 text-xs text-white"
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher / Mentor</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Daily Goal (Qs/day)</label>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={dailyGoal}
                  onChange={(e) => setDailyGoal(Math.max(1, Number(e.target.value) || 5))}
                  className="w-full h-10 px-3 rounded-xl bg-[#080B19] border border-white/15 text-xs text-white"
                />
              </div>
            </div>
          )}

          <button type="submit" className="w-full py-2.5 rounded-xl text-sm font-bold text-white btn-primary">
            {mode === 'login' ? 'Sign In →' : 'Create Account & Start →'}
          </button>

          {/* Quick Demo Accounts */}
          <div className="pt-3 border-t border-white/10 space-y-2">
            <div className="text-[11px] font-semibold text-slate-400 text-center">
              Quick Demo Access
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => login('alex', 'demo123')}
                className="py-2 px-3 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-[11px] font-semibold text-slate-200 inline-flex items-center justify-center gap-1.5"
              >
                <UserCheck className="w-3.5 h-3.5 text-cyan-300" />
                Student (alex)
              </button>
              <button
                type="button"
                onClick={() => login('teacher', 'teach123')}
                className="py-2 px-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 text-[11px] font-semibold text-emerald-200 inline-flex items-center justify-center gap-1.5"
              >
                <GraduationCap className="w-3.5 h-3.5 text-emerald-300" />
                Teacher (teacher)
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
