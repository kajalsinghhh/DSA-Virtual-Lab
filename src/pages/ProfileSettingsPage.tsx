import React, { useEffect, useState } from 'react';
import {
  Database,
  GraduationCap,
  KeyRound,
  LogIn,
  LogOut,
  Moon,
  RotateCcw,
  Save,
  Server,
  Sun,
  UserCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isSupabaseConfigured } from '../services/supabase';

export const ProfileSettingsPage: React.FC = () => {
  const {
    state,
    setRole,
    toggleTheme,
    updateProfile,
    resetAllProgress,
    navigate,
    setAuthModalOpen,
    logout,
    isSignedIn,
    todaySolvedCount,
  } = useApp();
  const [name, setName] = useState(state.name);
  const [bio, setBio] = useState(state.bio || '');
  const [dailyGoal, setDailyGoal] = useState(state.dailyGoal || 5);
  const [newPassword, setNewPassword] = useState('');
  const [codeApiEndpoint, setCodeApiEndpoint] = useState(state.codeApiEndpoint);
  const [supabaseUrl, setSupabaseUrl] = useState(state.supabaseUrl);
  const [supabaseAnonKey, setSupabaseAnonKey] = useState(state.supabaseAnonKey);

  useEffect(() => {
    setName(state.name);
    setBio(state.bio || '');
    setDailyGoal(state.dailyGoal || 5);
  }, [state.loginId, state.name]);

  const supabaseReady = isSupabaseConfigured({ url: supabaseUrl, anonKey: supabaseAnonKey });

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Profile & Settings</h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage your learner profile, role access, theme, code execution API, and Supabase sync settings.
        </p>
      </div>

      {/* Identity & Role */}
      <div className="glass-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <UserCircle className="w-5 h-5 text-violet-400" />
            Account &amp; Profile
            <span className="ml-1 px-2.5 py-0.5 rounded-full bg-violet-500/20 border border-violet-400/30 text-[11px] font-mono text-violet-200">
              ID: {state.loginId || 'alex'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAuthModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-500/15 border border-violet-400/30 text-xs font-semibold text-violet-200 hover:bg-violet-500/25"
            >
              <LogIn className="w-3.5 h-3.5" />
              Switch / Register Account
            </button>
            {isSignedIn && (
              <button
                onClick={logout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs font-semibold text-rose-200 hover:bg-rose-500/25"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Display Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">
              Daily Target (Solved Today: {todaySolvedCount}/{dailyGoal})
            </label>
            <input
              type="number"
              min={1}
              max={25}
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Math.max(1, Number(e.target.value) || 5))}
              className="w-full h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
              <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
              New Password (optional)
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Leave blank to keep current password"
              className="w-full h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Workspace Role</label>
            <div className="flex gap-2">
              <button
                onClick={() => setRole('student')}
                className={`flex-1 h-10 rounded-xl text-xs font-bold border transition-colors ${
                  state.role === 'student'
                    ? 'bg-violet-600 border-violet-400 text-white'
                    : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                Student
              </button>
              <button
                onClick={() => setRole('teacher')}
                className={`flex-1 h-10 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 transition-colors ${
                  state.role === 'teacher'
                    ? 'bg-emerald-600 border-emerald-400 text-white'
                    : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Teacher / Admin
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Bio / Interview Goal</label>
          <input
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="e.g. Targeting software internships by mastering Arrays & Trees"
            className="w-full h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
          <button
            onClick={toggleTheme}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] border border-white/15 text-xs font-semibold text-slate-200 hover:bg-white/10"
          >
            {state.theme === 'dark' ? <Moon className="w-4 h-4 text-violet-400" /> : <Sun className="w-4 h-4 text-amber-400" />}
            Theme: {state.theme === 'dark' ? 'Dark Navy' : 'Light Mode'}
          </button>

          {state.role === 'teacher' && (
            <button
              onClick={() => navigate({ page: 'teacher' })}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white"
            >
              Open Teacher Studio →
            </button>
          )}
        </div>
      </div>

      {/* Secure Code Execution API */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <Server className="w-5 h-5 text-cyan-400" />
          Remote Code Execution API (C++ / Java &amp; Optional Python Override)
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          JavaScript (Web Worker) and Python (Pyodide WebAssembly) run natively right inside your browser with zero server setup.
          To compile and run C++ or Java remotely without faking results, enter a compatible Judge0/Piston proxy endpoint below.
        </p>
        <input
          value={codeApiEndpoint}
          onChange={(e) => setCodeApiEndpoint(e.target.value)}
          placeholder="https://your-runner.example.com/api/execute"
          className="w-full h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
        />
      </div>

      {/* Supabase Sync Readiness */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Database className="w-5 h-5 text-emerald-400" />
            Supabase Backend Integration (Phase 7)
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
              supabaseReady
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
            }`}
          >
            {supabaseReady ? 'Credentials Configured' : 'LocalStorage Mode Active'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            value={supabaseUrl}
            onChange={(e) => setSupabaseUrl(e.target.value)}
            placeholder="https://your-project.supabase.co"
            className="h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white font-mono"
          />
          <input
            value={supabaseAnonKey}
            onChange={(e) => setSupabaseAnonKey(e.target.value)}
            placeholder="Supabase anon public key"
            type="password"
            className="h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white font-mono"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            updateProfile({
              name,
              bio,
              dailyGoal,
              newPassword: newPassword.trim() || undefined,
              codeApiEndpoint,
              supabaseUrl,
              supabaseAnonKey,
            });
            setNewPassword('');
          }}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white btn-primary"
        >
          <Save className="w-4 h-4" />
          Save Settings
        </button>

        <button
          onClick={resetAllProgress}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-300 bg-rose-500/10 border border-rose-500/25 hover:bg-rose-500/20"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Local Progress
        </button>
      </div>
    </div>
  );
};
