import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { AuthModal } from '../auth/AuthModal';
import { useApp } from '../../context/AppContext';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toasts, dismissToast } = useApp();

  return (
    <div className="min-h-screen app-ambient-bg flex">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <Topbar onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 sm:px-6 lg:px-7 py-6 max-w-[1460px] w-full mx-auto">
          {children}
        </main>
      </div>

      <AuthModal />

      {/* Live Toast Notifications */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)] pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => {
            const Icon =
              t.tone === 'success'
                ? CheckCircle2
                : t.tone === 'warning' || t.tone === 'error'
                ? AlertCircle
                : Info;
            const ring =
              t.tone === 'success'
                ? 'border-emerald-500/40 bg-[#0D1A22]/95 text-emerald-100'
                : t.tone === 'warning'
                ? 'border-amber-500/40 bg-[#1B160D]/95 text-amber-100'
                : t.tone === 'error'
                ? 'border-rose-500/40 bg-[#201018]/95 text-rose-100'
                : 'border-violet-500/40 bg-[#14132B]/95 text-violet-100';

            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                className={`pointer-events-auto rounded-2xl border p-3.5 shadow-2xl backdrop-blur-xl flex items-start gap-3 ${ring}`}
              >
                <Icon className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold">{t.title}</div>
                  {t.description && (
                    <div className="text-xs opacity-85 mt-0.5 leading-snug">{t.description}</div>
                  )}
                </div>
                <button
                  onClick={() => dismissToast(t.id)}
                  className="opacity-60 hover:opacity-100 p-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
