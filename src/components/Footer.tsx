import React from 'react';
import { Brain, ShieldCheck, Heart, Sparkles, Activity } from 'lucide-react';
import { audioService } from '../services/audioService';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full glass-card border-t border-purple-500/20 bg-slate-950/90 py-12 px-4 sm:px-6 lg:px-8 mt-20 pb-24 lg:pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Col */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-purple-600/30 border border-purple-500/50 flex items-center justify-center text-purple-400">
              <Brain className="w-5 h-5" />
            </div>
            <span className="text-base font-extrabold text-white tracking-wider">
              MIYA LABORATORIYASI
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed max-w-md">
            Inson miyasining kognitiv resurslarini — xotira, reaksiya, diqqat, mantiq va vizual idrokni baholash va mashq qildirish uchun yaratilgan ilmiy-ommabop interaktiv platforma.
          </p>

          <div className="flex items-center space-x-2 text-xs text-amber-400/90 bg-amber-500/10 border border-amber-500/20 p-3 rounded-xl max-w-md">
            <ShieldCheck className="w-5 h-5 flex-shrink-0 text-amber-400" />
            <p className="text-[11px] leading-tight">
              <strong>Eslatma:</strong> Ushbu platformadagi barcha testlar o'z-o'zini baholash va kognitiv mashg'ulot uchun mo'ljallangan bo'lib, rasmiy tibbiy yoki nevrologik tashxis hisoblanmaydi.
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-cyan-400" />
            Test Yo'nalishlari
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('tests'); }}
                className="hover:text-purple-400 transition-colors"
              >
                ⚡ Reaksiya Testi
              </button>
            </li>
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('tests'); }}
                className="hover:text-purple-400 transition-colors"
              >
                🧠 Xotira Testi
              </button>
            </li>
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('tests'); }}
                className="hover:text-purple-400 transition-colors"
              >
                🎯 Diqqat Testi
              </button>
            </li>
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('tests'); }}
                className="hover:text-purple-400 transition-colors"
              >
                🔢 Mantiq Testi
              </button>
            </li>
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('tests'); }}
                className="hover:text-purple-400 transition-colors"
              >
                👁️ Vizual Idrok
              </button>
            </li>
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('tests'); }}
                className="hover:text-purple-400 transition-colors"
              >
                🧩 Muammo Yechish
              </button>
            </li>
          </ul>
        </div>

        {/* Fast Navigation */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-400" />
            Tizim Sahifalari
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('results'); }}
                className="hover:text-purple-400 transition-colors"
              >
                📊 Fikrlash Profilingiz
              </button>
            </li>
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('daily'); }}
                className="hover:text-purple-400 transition-colors"
              >
                🔥 Bugungi Sinov (Daily Challenge)
              </button>
            </li>
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('achievements'); }}
                className="hover:text-purple-400 transition-colors"
              >
                🏆 Kognitiv Yutuqlar
              </button>
            </li>
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('history'); }}
                className="hover:text-purple-400 transition-colors"
              >
                📈 Natijalar Tarixi
              </button>
            </li>
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('profile'); }}
                className="hover:text-purple-400 transition-colors"
              >
                👤 Shaxsiy Profil
              </button>
            </li>
            <li>
              <button
                onClick={() => { audioService.playClick(); onNavigate('settings'); }}
                className="hover:text-purple-400 transition-colors"
              >
                ⚙️ Tizim Sozlamalari
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <p>© 2026 MIYA LABORATORIYASI. Barcha huquqlar himoyalangan.</p>
        <p className="flex items-center gap-1 text-slate-400">
          Kognitiv salohiyatingizni kashf eting <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
        </p>
      </div>
    </footer>
  );
};
