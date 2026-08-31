import React from 'react';
import { Zap, Brain, Target, HelpCircle, Eye, Puzzle, ArrowRight, Sparkles, Activity, ShieldCheck, Flame, BarChart3 } from 'lucide-react';
import { audioService } from '../services/audioService';
import { DailyChallengeInfo } from '../types';

interface HomeProps {
  onNavigate: (tab: string, testCategory?: string) => void;
  dailyChallenge: DailyChallengeInfo;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, dailyChallenge }) => {
  const testCategories = [
    {
      id: 'reaksiya',
      title: 'Tezkor Reaksiya',
      subtitle: 'Refleks va nerv signallari tezligi',
      desc: 'Signal paydo bo\'lganda millisoniya aniqligida javob bering.',
      icon: Zap,
      color: 'cyan',
      badge: 'Refleks',
      gradient: 'from-cyan-500/20 to-blue-500/10',
      borderColor: 'border-cyan-500/30',
      iconColor: 'text-cyan-400',
    },
    {
      id: 'xotira',
      title: 'Vizual Xotira',
      subtitle: 'Qisqa muddatli saqlash salohiyati',
      desc: 'Raqamlar va belgilar ketma-ketligini yodda saqlab qayta tering.',
      icon: Brain,
      color: 'purple',
      badge: 'Gipokamp',
      gradient: 'from-purple-500/20 to-indigo-500/10',
      borderColor: 'border-purple-500/30',
      iconColor: 'text-purple-400',
    },
    {
      id: 'diqqat',
      title: 'Konsentratsiya',
      subtitle: 'Chalg\'ituvchilarni filtratsiya qilish',
      desc: 'Murakkab elementlar to\'plami ichidan berilgan nishonlarni toping.',
      icon: Target,
      color: 'rose',
      badge: 'Fokus',
      gradient: 'from-rose-500/20 to-orange-500/10',
      borderColor: 'border-rose-500/30',
      iconColor: 'text-rose-400',
    },
    {
      id: 'mantiq',
      title: 'Mantiqiy Tahlil',
      subtitle: 'Matematik va deduktiv fikrlash',
      desc: 'Sonlar va mantiqiy ketma-ketliklardagi yashirin qonuniyatlarni yeching.',
      icon: HelpCircle,
      color: 'blue',
      badge: 'Analitika',
      gradient: 'from-blue-500/20 to-cyan-500/10',
      borderColor: 'border-blue-500/30',
      iconColor: 'text-blue-400',
    },
    {
      id: 'vizual',
      title: 'Fazoviy Idrok',
      subtitle: '3D koordinatsiya va anomaliyalar',
      desc: 'Aylantirilgan shakllar, oyna simmetriyasi va nozik farqlarni ajrating.',
      icon: Eye,
      color: 'emerald',
      badge: 'Fazoviy',
      gradient: 'from-emerald-500/20 to-teal-500/10',
      borderColor: 'border-emerald-500/30',
      iconColor: 'text-emerald-400',
    },
    {
      id: 'muammo',
      title: 'Muammo Yechish',
      subtitle: 'Strategik va kognitiv qarorlar',
      desc: 'Bosim va noaniqlik vaziyatlarida eng maqbul rejalarni tanlang.',
      icon: Puzzle,
      color: 'amber',
      badge: 'Strategiya',
      gradient: 'from-amber-500/20 to-yellow-500/10',
      borderColor: 'border-amber-500/30',
      iconColor: 'text-amber-400',
    },
  ];

  return (
    <div className="space-y-16 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="relative pt-6 pb-12 sm:pt-12 sm:pb-20 text-center overflow-hidden">
        {/* Glow ambient background circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold tracking-wide uppercase shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span>Kognitiv Psixologik Sinov Markazi</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
            Miyangiz qanchalik tez va{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-300 to-emerald-400">
              kuchli ishlaydi?
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Xotira, diqqat, mantiq, reaksiya va vizual idrokingizni interaktiv testlar orqali sinab ko‘ring.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                audioService.playClick();
                onNavigate('tests');
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-extrabold text-base shadow-xl glow-purple flex items-center justify-center space-x-3 transition-all transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Testni boshlash</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                audioService.playClick();
                onNavigate('results');
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-card hover:bg-slate-800/80 text-slate-200 font-bold text-base border border-purple-500/30 flex items-center justify-center space-x-2 transition-all"
            >
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              <span>Natijalarim</span>
            </button>
          </div>
        </div>

        {/* Live Animated Statistics Ticker */}
        <div className="mt-14 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
          <div className="glass-card p-4 rounded-2xl border border-purple-500/20">
            <div className="text-2xl sm:text-3xl font-black font-mono text-cyan-300">6+</div>
            <div className="text-xs text-slate-400 mt-0.5 font-medium">Test turi</div>
          </div>
          <div className="glass-card p-4 rounded-2xl border border-purple-500/20">
            <div className="text-2xl sm:text-3xl font-black font-mono text-purple-300">1000+</div>
            <div className="text-xs text-slate-400 mt-0.5 font-medium">Savol va vazifalar</div>
          </div>
          <div className="glass-card p-4 rounded-2xl border border-purple-500/20">
            <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-300">100%</div>
            <div className="text-xs text-slate-400 mt-0.5 font-medium">Shaxsiy natijalar</div>
          </div>
          <div className="glass-card p-4 rounded-2xl border border-purple-500/20">
            <div className="text-2xl sm:text-3xl font-black font-mono text-amber-300">Real-vaqt</div>
            <div className="text-xs text-slate-400 mt-0.5 font-medium">Tezkor tahlil</div>
          </div>
        </div>
      </section>

      {/* Daily Challenge Spotlight */}
      <section className="relative">
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-amber-500/40 bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-slate-900 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold font-mono flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
                  Bugungi Sinov
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {dailyChallenge.dateStr}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                {dailyChallenge.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                {dailyChallenge.description}
              </p>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="text-right hidden sm:block">
                <span className="text-[11px] text-slate-400 block">Mukofot</span>
                <span className="text-lg font-black font-mono text-amber-400">+{dailyChallenge.xpReward} XP</span>
              </div>

              <button
                onClick={() => {
                  audioService.playClick();
                  onNavigate('daily');
                }}
                className={`w-full md:w-auto px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg flex items-center justify-center space-x-2 ${
                  dailyChallenge.completed
                    ? 'bg-emerald-600 text-white cursor-pointer hover:bg-emerald-500'
                    : 'bg-amber-500 hover:bg-amber-400 text-slate-950 glow-amber'
                }`}
              >
                <span>{dailyChallenge.completed ? 'Bajarilgan ✓ (Qayta sinash)' : 'Sinovni boshlash'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Test Center Grid Showcase */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-purple-400 uppercase tracking-widest">
              <Activity className="w-4 h-4" />
              <span>Interaktiv Kognitiv Modullar</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Laboratoriya Testlari
            </h2>
          </div>

          <button
            onClick={() => {
              audioService.playClick();
              onNavigate('tests');
            }}
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
          >
            <span>Barcha testlarni ko'rish</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testCategories.map(cat => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                onClick={() => {
                  audioService.playClick();
                  onNavigate('test_game', cat.id);
                }}
                className={`glass-card glass-card-hover p-6 rounded-3xl border ${cat.borderColor} bg-gradient-to-b ${cat.gradient} cursor-pointer flex flex-col justify-between space-y-5 group`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-2xl bg-slate-900/80 border ${cat.borderColor} ${cat.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-900/60 border border-purple-500/20 text-slate-300">
                      {cat.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      {cat.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-purple-500/15 flex items-center justify-between">
                  <span className="text-xs font-semibold text-purple-300 group-hover:text-cyan-300 flex items-center gap-1 transition-colors">
                    <span>Sinovni boshlash</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">~1 daqiqa</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Methodology and Scientific Transparency */}
      <section className="glass-card rounded-3xl p-6 sm:p-10 border border-purple-500/25 bg-slate-900/60 space-y-6">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Ilmiy Yondashuv va Baholash Metodikasi</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Natijalar qanday hisoblanadi?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Miya Laboratoriyasi testlari zamonaviy neyropsixologiya va kognitiv fan standartlariga asoslanadi. Har bir mashq reaksiyaning aniqligi, tezligi va xatoliklarga moslashuvchanlik ko'rsatkichlarini integratsiyalashgan radar diagrammasi orqali hisoblab chiqadi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-purple-500/20">
            <div className="text-xs font-bold text-purple-300 uppercase">1. Millisoniya aniqligi</div>
            <p className="text-[11px] text-slate-400 mt-1">
              Reflekslar va neyron signallari eng yuqori aniqlikdagi texnik taymerlar orqali qayd etiladi.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-purple-500/20">
            <div className="text-xs font-bold text-cyan-300 uppercase">2. Adaptiv Qiyinlik</div>
            <p className="text-[11px] text-slate-400 mt-1">
              Topshiriqlar murakkabligi foydalanuvchining ko'rsatayotgan natijasiga qarab bosqichma-bosqich o'sib boradi.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-purple-500/20">
            <div className="text-xs font-bold text-emerald-300 uppercase">3. Doimiy Progress</div>
            <p className="text-[11px] text-slate-400 mt-1">
              Barcha natijalaringiz xotirada saqlanib, rivojlanish dinamikasi grafiklarda aks ettiriladi.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
