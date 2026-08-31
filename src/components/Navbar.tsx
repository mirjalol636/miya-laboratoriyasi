import React from 'react';
import { Brain, Sparkles, Volume2, VolumeX, Moon, Sun, Flame } from 'lucide-react';
import { UserProfile, AppSettings } from '../types';
import { audioService } from '../services/audioService';

interface NavbarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  profile: UserProfile;
  settings: AppSettings;
  onToggleTheme: () => void;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onNavigate,
  profile,
  settings,
  onToggleTheme,
  onToggleSound,
}) => {
  const navItems = [
    { id: 'home', label: 'Bosh sahifa' },
    { id: 'tests', label: 'Test Markazi' },
    { id: 'results', label: 'Natijalar' },
    { id: 'history', label: 'Tarix' },
    { id: 'achievements', label: 'Yutuqlar' },
    { id: 'daily', label: 'Kunlik Sinov' },
    { id: 'profile', label: 'Profil' },
    { id: 'settings', label: 'Sozlamalar' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-card border-b border-purple-500/20 bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => {
            audioService.playClick();
            onNavigate('home');
          }}
          className="flex items-center space-x-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 p-0.5 shadow-lg group-hover:shadow-purple-500/50 transition-all duration-300">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Brain className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>
          <div>
            <span className="text-lg font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-cyan-200 to-white">
              MIYA LABORATORIYASI
            </span>
            <span className="hidden sm:block text-[10px] font-mono tracking-widest text-cyan-400 uppercase -mt-1">
              Kognitiv Ilmiy Platforma
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navItems.map(item => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  audioService.playClick();
                  onNavigate(item.id);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'bg-purple-600/30 text-purple-200 border border-purple-500/40 shadow-sm shadow-purple-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Status Controls (XP, Streak, Theme, Sound) */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Daily Streak */}
          <div
            onClick={() => {
              audioService.playClick();
              onNavigate('daily');
            }}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold font-mono cursor-pointer hover:bg-amber-500/20 transition-colors"
            title="Kunlik faollik ketma-ketligi (Streak)"
          >
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>{profile.streakDays} kun</span>
          </div>

          {/* User XP & Level */}
          <div
            onClick={() => {
              audioService.playClick();
              onNavigate('profile');
            }}
            className="hidden sm:flex items-center space-x-2 px-3 py-1 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs cursor-pointer hover:bg-purple-500/20 transition-colors"
            title="Kognitiv Tajriba Ballari"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="font-mono font-bold text-purple-300">{profile.xp} XP</span>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              onToggleSound();
              audioService.playClick();
            }}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 border border-purple-500/20 transition-colors"
            title={settings.soundEnabled ? "Ovozni o'chirish" : "Ovozni yoqish"}
          >
            {settings.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-cyan-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => {
              audioService.playClick();
              onToggleTheme();
            }}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 border border-purple-500/20 transition-colors"
            title={settings.darkMode ? "Yorug' rejimga o'tish" : "Qorong'i rejimga o'tish"}
          >
            {settings.darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-purple-400" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
