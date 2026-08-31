import React from 'react';
import { Flame, Play, ArrowRight, Sparkles, Target, Zap, Brain, HelpCircle, Eye, Puzzle } from 'lucide-react';
import { dailyService } from '../services/dailyService';
import { storageService } from '../services/storageService';
import { audioService } from '../services/audioService';

interface DailyChallengeProps {
  onStartChallenge: (category: string) => void;
}

export const DailyChallenge: React.FC<DailyChallengeProps> = ({ onStartChallenge }) => {
  const dailyInfo = dailyService.getTodayChallenge();
  const profile = storageService.getProfile();

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'reaksiya': return <Zap className="w-8 h-8 text-cyan-400" />;
      case 'xotira': return <Brain className="w-8 h-8 text-purple-400" />;
      case 'diqqat': return <Target className="w-8 h-8 text-rose-400" />;
      case 'mantiq': return <HelpCircle className="w-8 h-8 text-blue-400" />;
      case 'vizual': return <Eye className="w-8 h-8 text-emerald-400" />;
      default: return <Puzzle className="w-8 h-8 text-amber-400" />;
    }
  };

  // 7-day visual streak cards
  const daysOfWeek = ['Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan', 'Yak'];
  const todayDayIdx = new Date().getDay(); // 0 is Sun

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase">
          <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>Muntazam Mashg'ulot</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Kunlik Kognitiv Sinov
        </h1>

        <p className="text-sm text-slate-300">
          Har kuni maxsus tanlangan bitta sinovni bajaring, ketma-ketlikni (streak) boy bermang va qo'shimcha kognitiv tajriba (XP) to'plang.
        </p>
      </div>

      {/* Streak Status Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-amber-500/30 bg-gradient-to-r from-amber-500/15 via-purple-500/10 to-slate-900 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center glow-amber flex-shrink-0">
            <Flame className="w-8 h-8 text-amber-400 fill-amber-400" />
          </div>
          <div>
            <span className="text-xs font-mono uppercase text-amber-300 font-bold block">
              Faollik Ketma-ketligi
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-mono text-white">
              {profile.streakDays} kun ketma-ket
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Har kungi tashrifingiz miyangizning kognitiv moslashuvchanligini oshiradi.
            </p>
          </div>
        </div>

        {/* 7-day mini calendar indicator */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {daysOfWeek.map((dayName, idx) => {
            const isToday = ((todayDayIdx + 6) % 7) === idx; // convert Sunday=0 to Monday=0
            const isPassed = ((todayDayIdx + 6) % 7) >= idx;

            return (
              <div
                key={dayName}
                className={`w-10 sm:w-12 h-14 rounded-2xl border flex flex-col items-center justify-center text-xs font-mono transition-all ${
                  isToday
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold glow-amber scale-105'
                    : isPassed
                    ? 'bg-slate-900/80 border-purple-500/20 text-slate-300'
                    : 'bg-slate-950/40 border-slate-800 text-slate-600'
                }`}
              >
                <span className="text-[10px]">{dayName}</span>
                <span className="text-xs font-bold mt-1">
                  {isToday ? (dailyInfo.completed ? '✓' : '●') : isPassed ? '✓' : '—'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Today's Special Challenge Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-purple-500/30 bg-slate-900/80 shadow-2xl relative overflow-hidden space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-purple-500/20 gap-4">
          <div className="flex items-center space-x-4">
            <div className="p-4 rounded-2xl bg-purple-500/15 border border-purple-500/30">
              {getCategoryIcon(dailyInfo.category)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-cyan-400 font-semibold uppercase">
                  Sana: {dailyInfo.dateStr}
                </span>
                {dailyInfo.completed && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold font-mono">
                    Bajarilgan ✓
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                {dailyInfo.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono font-bold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>+{dailyInfo.xpReward} Maxsus XP</span>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
            {dailyInfo.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md text-xs">
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-purple-500/20">
              <span className="text-slate-400 block">Maqsadli natija:</span>
              <span className="font-mono font-bold text-cyan-300 text-sm">
                Kamida {dailyInfo.targetScore} ball
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-purple-500/20">
              <span className="text-slate-400 block">Bugungi eng yaxshi ball:</span>
              <span className="font-mono font-bold text-amber-300 text-sm">
                {dailyInfo.bestScore !== undefined ? `${dailyInfo.bestScore}/100` : 'Topshirilmagan'}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() => {
              audioService.playClick();
              onStartChallenge(dailyInfo.category);
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-purple-600 to-cyan-500 hover:from-amber-400 hover:to-cyan-400 text-slate-950 hover:text-white font-extrabold text-base shadow-xl glow-amber flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>{dailyInfo.completed ? 'Qaytadan mashq qilish' : 'Bugungi Sinovni Boshlash'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
