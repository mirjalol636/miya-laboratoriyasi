import React from 'react';
import { RadarChart } from '../components/RadarChart';
import { StatCard } from '../components/StatCard';
import { storageService } from '../services/storageService';
import { audioService } from '../services/audioService';
import { Brain, Zap, Target, HelpCircle, Eye, Puzzle, Award, ArrowRight, TrendingUp, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';

interface ResultsProps {
  onNavigate: (tab: string, testCategory?: string) => void;
}

export const Results: React.FC<ResultsProps> = ({ onNavigate }) => {
  const profile = storageService.getCognitiveProfile();
  const testResults = storageService.getResults();

  const skillBars = [
    { name: 'Xotira', value: profile.xotira, icon: Brain, color: 'bg-purple-500', textColor: 'text-purple-400' },
    { name: 'Reaksiya', value: profile.reaksiya, icon: Zap, color: 'bg-cyan-500', textColor: 'text-cyan-400' },
    { name: 'Diqqat', value: profile.diqqat, icon: Target, color: 'bg-rose-500', textColor: 'text-rose-400' },
    { name: 'Mantiq', value: profile.mantiq, icon: HelpCircle, color: 'bg-blue-500', textColor: 'text-blue-400' },
    { name: 'Vizual idrok', value: profile.vizual, icon: Eye, color: 'bg-emerald-500', textColor: 'text-emerald-400' },
    { name: 'Muammo yechish', value: profile.muammo, icon: Puzzle, color: 'bg-amber-500', textColor: 'text-amber-400' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Kognitiv Diagnostika</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Fikrlash Profilingiz
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Barcha kognitiv testlar asosida shakllangan intellektual salohiyat xaritasi.
          </p>
        </div>

        <button
          onClick={() => {
            audioService.playClick();
            onNavigate('tests');
          }}
          className="self-start md:self-auto px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg glow-purple flex items-center gap-2 transition-all"
        >
          <span>Yangi test topshirish</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Top Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Umumiy Kognitiv Indeks"
          value={`${profile.overallScore} / 100`}
          subtitle={profile.cognitiveLevel}
          icon={<Award className="w-6 h-6" />}
          color="purple"
        />
        <StatCard
          title="Topshirilgan Testlar"
          value={profile.testsCompletedCount}
          subtitle="Tizimda qayd etilgan"
          icon={<CheckCircle2 className="w-6 h-6" />}
          color="cyan"
        />
        <StatCard
          title="Eng Tez Reaksiya"
          value={profile.bestReactionTimeMs ? `${profile.bestReactionTimeMs} ms` : '—'}
          subtitle={profile.bestReactionTimeMs ? `${(profile.bestReactionTimeMs / 1000).toFixed(3)} soniya` : 'Hali o\'lchanmadi'}
          icon={<Zap className="w-6 h-6" />}
          color="emerald"
        />
        <StatCard
          title="O'rtacha Aniqlik"
          value={`${profile.averageAccuracy}%`}
          subtitle="Barcha testlar bo'yicha"
          icon={<TrendingUp className="w-6 h-6" />}
          color="amber"
        />
      </div>

      {/* Main Analysis: Radar Chart + Skill Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Radar Chart (7 cols) */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 border border-purple-500/25 flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Miya Ko'p O'qli Radari</h3>
              <p className="text-xs text-slate-400">6 ta asosiy kognitiv funksiyalarning nisbiy taqsimoti</p>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300">
              Interaktiv Grafik
            </span>
          </div>

          <div className="flex items-center justify-center py-4">
            <RadarChart profile={profile} size={340} />
          </div>

          <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-900/60 border border-purple-500/20 text-xs">
            <div>
              <span className="text-slate-400 block">Eng kuchli tomoningiz:</span>
              <span className="font-bold text-emerald-300">{profile.strongestSkill}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Rivojlantirish tavsiya etiladi:</span>
              <span className="font-bold text-amber-300">{profile.improvementSkill}</span>
            </div>
          </div>
        </div>

        {/* Skill Percentages Breakdown (5 cols) */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 border border-purple-500/25 flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white">Kognitiv Yo'nalishlar Ko'rsatkichi</h3>
            <p className="text-xs text-slate-400">Har bir sohadagi shaxsiy foizli o'zlashish darajasi</p>
          </div>

          <div className="space-y-4">
            {skillBars.map(skill => {
              const Icon = skill.icon;
              return (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-semibold text-slate-200">
                      <Icon className={`w-4 h-4 ${skill.textColor}`} />
                      <span>{skill.name}</span>
                    </span>
                    <span className="font-mono font-bold text-slate-100">{skill.value}%</span>
                  </div>

                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${skill.color} rounded-full transition-all duration-700`}
                      style={{ width: `${Math.max(5, skill.value)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-purple-300">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Neyro-Tavsiya:</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Miyaning neyroplastikligini oshirish uchun har kuni kamida bitta <strong>{profile.improvementSkill}</strong> testini bajarish kognitiv muvozanatni sezilarli darajada yaxshilaydi.
            </p>
          </div>
        </div>

      </div>

      {/* Action / Next Steps */}
      {testResults.length === 0 && (
        <div className="glass-card p-6 rounded-3xl border border-cyan-500/30 bg-cyan-950/20 flex items-center justify-between flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-3 text-cyan-200">
            <AlertCircle className="w-6 h-6 text-cyan-400 flex-shrink-0" />
            <p className="text-xs sm:text-sm">
              Siz hali hech qanday test topshirmadingiz. Yuqoridagi ko'rsatkichlar namunaviy hisoblanadi. Shaxsiy profilingizni to'ldirish uchun birinchi testni topshiring!
            </p>
          </div>
          <button
            onClick={() => {
              audioService.playClick();
              onNavigate('tests');
            }}
            className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg glow-cyan flex-shrink-0"
          >
            Testlarni Boshlash
          </button>
        </div>
      )}
    </div>
  );
};
