import React from 'react';
import { Trophy, Lock, CheckCircle2 } from 'lucide-react';
import { storageService } from '../services/storageService';
import { Achievement } from '../types';

export const Achievements: React.FC = () => {
  const achievements = storageService.getAchievements();
  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const progressPercent = Math.round((unlockedCount / achievements.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase">
          <Trophy className="w-3.5 h-3.5 text-amber-400" />
          <span>Kognitiv Mukofotlar</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Yutuqlar va Medallar
        </h1>

        <p className="text-sm text-slate-300">
          Laboratoriya sinovlarida faollik ko'rsating va yangi kognitiv unvon hamda mukofotlarni qo'lga kiriting.
        </p>

        {/* Global Progress Bar */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-purple-500/25 max-w-md mx-auto space-y-2 mt-4">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-slate-400">Ochilgan yutuqlar:</span>
            <span className="font-bold text-amber-400">{unlockedCount} / {achievements.length} ({progressPercent}%)</span>
          </div>
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-purple-500 to-cyan-400 rounded-full transition-all duration-700"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {achievements.map((item: Achievement) => {
          return (
            <div
              key={item.id}
              className={`glass-card p-5 rounded-3xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between space-y-4 ${
                item.unlocked
                  ? 'border-amber-400/40 bg-gradient-to-b from-amber-500/10 to-purple-500/5 glow-amber'
                  : 'border-slate-800/80 bg-slate-950/40 opacity-70'
              }`}
            >
              <div className="flex items-start space-x-3.5">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 border ${
                    item.unlocked
                      ? 'bg-amber-500/20 border-amber-400/50 shadow-inner'
                      : 'bg-slate-900 border-slate-800 grayscale'
                  }`}
                >
                  {item.unlocked ? item.icon : <Lock className="w-6 h-6 text-slate-500" />}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-base font-bold ${item.unlocked ? 'text-white' : 'text-slate-400'}`}>
                      {item.title}
                    </h3>
                    {item.unlocked && (
                      <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/15 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> Ochilgan
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Progress bar if multi-step */}
              {item.maxProgress && item.maxProgress > 1 && !item.unlocked && (
                <div className="pt-2 border-t border-purple-500/10 space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>Jarayon:</span>
                    <span>{item.progress || 0} / {item.maxProgress}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-500 rounded-full"
                      style={{ width: `${Math.min(100, ((item.progress || 0) / item.maxProgress) * 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {item.unlocked && item.unlockedAt && (
                <div className="text-[10px] font-mono text-amber-400/80 pt-2 border-t border-amber-500/15 flex items-center justify-between">
                  <span>+100 XP Berildi</span>
                  <span>{new Date(item.unlockedAt).toLocaleDateString('uz-UZ')}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
