import React from 'react';
import { Home, Layers, BarChart2, Calendar, User, Trophy, History, Settings } from 'lucide-react';
import { audioService } from '../services/audioService';

interface MobileNavProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentTab, onNavigate }) => {
  const tabs = [
    { id: 'home', label: 'Bosh', icon: Home },
    { id: 'tests', label: 'Testlar', icon: Layers },
    { id: 'results', label: 'Natijalar', icon: BarChart2 },
    { id: 'daily', label: 'Sinov', icon: Calendar },
    { id: 'achievements', label: 'Yutuqlar', icon: Trophy },
    { id: 'history', label: 'Tarix', icon: History },
    { id: 'profile', label: 'Profil', icon: User },
    { id: 'settings', label: 'Sozlama', icon: Settings },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/90 backdrop-blur-xl border-t border-purple-500/20 px-2 py-1.5 safe-area-pb">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {tabs.map(item => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                audioService.playClick();
                onNavigate(item.id);
              }}
              className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-purple-400 bg-purple-500/15 scale-105'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
              <span className="text-[9px] font-semibold mt-0.5 tracking-tight truncate max-w-[48px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
