import React from 'react';
import { Zap, Brain, Target, HelpCircle, Eye, Puzzle, Play, ArrowRight, Activity, Award } from 'lucide-react';
import { audioService } from '../services/audioService';
import { storageService } from '../services/storageService';

interface TestCenterProps {
  onStartTest: (category: string) => void;
}

export const TestCenter: React.FC<TestCenterProps> = ({ onStartTest }) => {
  const results = storageService.getResults();

  const getBestForCategory = (cat: string) => {
    const matched = results.filter(r => r.category === cat);
    if (!matched.length) return null;
    const maxScore = Math.max(...matched.map(r => r.score));
    return maxScore;
  };

  const tests = [
    {
      id: 'reaksiya',
      title: 'Tezkor Reaksiya Testi',
      category: '⚡ Reaksiya',
      brainZone: 'Sensomotor Po\'stloq & Reflekslar',
      duration: '~45 soniya',
      desc: 'Signal paydo bo\'lgan soniyaning o\'zidayoq tezkor javob qaytaring. Millisoniya aniqligidagi refleks o\'lchovi.',
      icon: Zap,
      accentColor: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/10',
      btnBg: 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 glow-cyan',
    },
    {
      id: 'xotira',
      title: 'Vizual va Raqamli Xotira',
      category: '🧠 Xotira',
      brainZone: 'Gipokamp & Qisqa muddatli xotira',
      duration: '~1-2 daqiqa',
      desc: 'Murakkab raqamlar va belgilar ketma-ketligini xotirada saqlab, to\'g\'ri ketma-ketlikda qayta tering.',
      icon: Brain,
      accentColor: 'border-purple-500/30 text-purple-400 bg-purple-500/10',
      btnBg: 'bg-purple-600 hover:bg-purple-500 text-white glow-purple',
    },
    {
      id: 'diqqat',
      title: 'Konsentratsiya va Diqqat',
      category: '🎯 Diqqat',
      brainZone: 'Peshona Qismi (Frontal Lobe)',
      duration: '~1-2 daqiqa',
      desc: 'Ko\'plab chalg\'ituvchi obyektlar to\'ridan faqat kerakli nishonlarni aniqlik bilan toping.',
      icon: Target,
      accentColor: 'border-rose-500/30 text-rose-400 bg-rose-500/10',
      btnBg: 'bg-rose-600 hover:bg-rose-500 text-white glow-rose',
    },
    {
      id: 'mantiq',
      title: 'Mantiqiy Qonuniyatlar',
      category: '🔢 Mantiq',
      brainZone: 'Prefrontal Korteks & Deduksiya',
      duration: '~2 daqiqa',
      desc: 'Matematik zanjirlar, sonlar va sillogizmlardagi mantiqiy bog\'liqliklarni toping va yechimini o\'rganing.',
      icon: HelpCircle,
      accentColor: 'border-blue-500/30 text-blue-400 bg-blue-500/10',
      btnBg: 'bg-blue-600 hover:bg-blue-500 text-white glow-cyan',
    },
    {
      id: 'vizual',
      title: 'Fazoviy va Vizual Idrok',
      category: '👁 Vizual idrok',
      brainZone: 'Ensa Qismi (Occipital Lobe)',
      duration: '~1.5 daqiqa',
      desc: 'Shakllarni fazoda tasavvur qilish, 3D burilishlar, anomaliyalar va oyna simmetriyasini aniqlash.',
      icon: Eye,
      accentColor: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10',
      btnBg: 'bg-emerald-600 hover:bg-emerald-500 text-white glow-emerald',
    },
    {
      id: 'muammo',
      title: 'Muammo Yechish va Qarorlar',
      category: '🧩 Muammo yechish',
      brainZone: 'Ijro Etuvchi Funksiyalar (Executive Function)',
      duration: '~2-3 daqiqa',
      desc: 'Murakkab psixologik va kognitiv ssenariylarda eng samarali qarorlar qabul qilish ko\'nikmangizni sinang.',
      icon: Puzzle,
      accentColor: 'border-amber-500/30 text-amber-400 bg-amber-500/10',
      btnBg: 'bg-amber-500 hover:bg-amber-400 text-slate-950 glow-amber',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span>Interaktiv Mini-O'yinlar</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Test Markazi
        </h1>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Kognitiv qobiliyatingizning har bir yo'nalishini alohida ilmiy testlar yordamida sinab ko'ring. Barcha natijalar profilingizda umumiy tahlil uchun jamlanadi.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tests.map(test => {
          const Icon = test.icon;
          const bestScore = getBestForCategory(test.id);

          return (
            <div
              key={test.id}
              className="glass-card glass-card-hover rounded-3xl p-6 border border-purple-500/20 flex flex-col justify-between space-y-6 relative overflow-hidden group"
            >
              <div className="space-y-4">
                {/* Card Top */}
                <div className="flex items-start justify-between">
                  <div className={`p-3.5 rounded-2xl border ${test.accentColor} group-hover:scale-105 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>

                  {bestScore !== null ? (
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                      <span>Rekord: {bestScore}/100</span>
                    </div>
                  ) : (
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-xl bg-slate-900/60 border border-purple-500/15 text-slate-400">
                      Hali topshirilmadi
                    </span>
                  )}
                </div>

                {/* Card Title & Zone */}
                <div>
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
                    {test.category}
                  </span>
                  <h3 className="text-xl font-extrabold text-white mt-0.5 group-hover:text-purple-300 transition-colors">
                    {test.title}
                  </h3>
                  <div className="text-[11px] font-mono text-purple-300/80 mt-1">
                    Miya sohasi: <span className="text-slate-300">{test.brainZone}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed">
                  {test.desc}
                </p>
              </div>

              {/* Card Bottom Meta & CTA */}
              <div className="space-y-3 pt-4 border-t border-purple-500/15">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Davomiyligi: <strong className="text-slate-200">{test.duration}</strong></span>
                  <span className="text-purple-300 font-semibold">100% Interaktiv</span>
                </div>

                <button
                  onClick={() => {
                    audioService.playClick();
                    onStartTest(test.id);
                  }}
                  className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all shadow-lg flex items-center justify-center space-x-2 ${test.btnBg}`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Testni boshlash</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
