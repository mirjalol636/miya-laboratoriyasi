import React, { useEffect, useState } from 'react';
import { Achievement } from '../types';
import { achievementService } from '../services/achievementService';
import { Sparkles, X } from 'lucide-react';

export const AchievementToastContainer: React.FC = () => {
  const [activeToast, setActiveToast] = useState<Achievement | null>(null);

  useEffect(() => {
    const unsubscribe = achievementService.subscribe(achievement => {
      setActiveToast(achievement);
      const timer = setTimeout(() => {
        setActiveToast(null);
      }, 5000);
      return () => clearTimeout(timer);
    });

    return () => unsubscribe();
  }, []);

  if (!activeToast) return null;

  return (
    <div className="fixed top-5 right-5 z-50 max-w-sm w-full animate-bounce duration-500">
      <div className="glass-card bg-slate-900/95 border-2 border-amber-400/60 p-4 rounded-2xl shadow-2xl glow-amber flex items-start space-x-3 text-slate-100 relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />

        <div className="text-3xl p-2 bg-amber-500/20 border border-amber-400/40 rounded-xl flex-shrink-0">
          {activeToast.icon || '🏆'}
        </div>

        <div className="flex-1 pr-4">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>Yangi Yutuq Ochildi!</span>
          </div>
          <h4 className="text-sm font-extrabold text-white mt-0.5">{activeToast.title}</h4>
          <p className="text-xs text-slate-300 mt-1 line-clamp-2">{activeToast.description}</p>
          <div className="mt-2 text-[10px] font-mono text-cyan-400 font-semibold">
            +100 XP Kognitiv Tajriba qo'shildi
          </div>
        </div>

        <button
          onClick={() => setActiveToast(null)}
          className="text-slate-400 hover:text-white p-1 rounded-md"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
