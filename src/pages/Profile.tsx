import React, { useState } from 'react';
import { User, Sparkles, Award, Flame, Save, CheckCircle2, ShieldCheck } from 'lucide-react';
import { storageService } from '../services/storageService';
import { audioService } from '../services/audioService';
import { UserProfile, CognitiveProfile } from '../types';

interface ProfileProps {
  onProfileUpdated: (p: UserProfile) => void;
}

export const Profile: React.FC<ProfileProps> = ({ onProfileUpdated }) => {
  const [profile, setProfile] = useState<UserProfile>(() => storageService.getProfile());
  const [name, setName] = useState<string>(profile.name);
  const [age, setAge] = useState<number | ''>(profile.age);
  const [avatar, setAvatar] = useState<string>(profile.avatar);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const cognitiveProfile: CognitiveProfile = storageService.getCognitiveProfile();
  const achievements = storageService.getAchievements();
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  const avatarsList = ['🧠', '⚡', '🎯', '🚀', '🔬', '👑', '💡', '🌟', '🐺', '🦁'];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    audioService.playSuccess();

    const updated = storageService.saveProfile({
      name: name.trim() || 'Izlanuvchi',
      age: age === '' ? '' : Math.max(5, Math.min(120, Number(age))),
      avatar,
    });

    setProfile(updated);
    onProfileUpdated(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6 glass-card p-6 sm:p-8 rounded-3xl border border-purple-500/30 bg-slate-900/80">
        <div className="w-24 h-24 rounded-3xl bg-purple-600/20 border-2 border-purple-500/40 flex items-center justify-center text-5xl shadow-xl glow-purple flex-shrink-0">
          {profile.avatar}
        </div>

        <div className="space-y-2 text-center md:text-left flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-center md:justify-start">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              {profile.name}
            </h1>
            <span className="inline-block px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-300 text-xs font-bold font-mono">
              {profile.levelTitle}
            </span>
          </div>

          <p className="text-xs text-slate-400">
            {profile.age ? `${profile.age} yosh • ` : ''}A'zo bo'lgan: {new Date(profile.createdAt).toLocaleDateString('uz-UZ')}
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-purple-300">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <strong>{profile.xp} XP</strong> to'plangan
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
              <strong>{profile.streakDays} kun</strong> ketma-ket
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Award className="w-4 h-4" />
              <strong>{unlockedCount} ta</strong> yutuq
            </span>
          </div>
        </div>
      </div>

      {/* Edit Form & Cognitive Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form (6 cols) */}
        <div className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 border border-purple-500/25 space-y-6">
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">Profil Ma'lumotlari</h3>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Ismingiz yoki taxallusingiz
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                maxLength={30}
                required
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-purple-500/30 text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                placeholder="Ismingizni kiriting..."
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Yoshingiz (ixtiyoriy)
              </label>
              <input
                type="number"
                min="5"
                max="120"
                value={age}
                onChange={e => setAge(e.target.value === '' ? '' : parseInt(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-purple-500/30 text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                placeholder="Masalan: 24"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">
                Avatarni tanlang
              </label>
              <div className="grid grid-cols-5 gap-2.5">
                {avatarsList.map(av => (
                  <button
                    type="button"
                    key={av}
                    onClick={() => {
                      audioService.playClick();
                      setAvatar(av);
                    }}
                    className={`h-12 rounded-xl text-2xl border flex items-center justify-center transition-all ${
                      avatar === av
                        ? 'bg-purple-600/40 border-purple-400 scale-105 shadow-md shadow-purple-500/30'
                        : 'bg-slate-900/60 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-lg glow-purple flex items-center justify-center space-x-2 transition-all"
              >
                <Save className="w-4 h-4" />
                <span>O'zgarishlarni saqlash</span>
              </button>
            </div>

            {savedSuccess && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Profil ma'lumotlari muvaffaqiyatli saqlandi!</span>
              </div>
            )}
          </form>
        </div>

        {/* Cognitive Summary Card (6 cols) */}
        <div className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 border border-purple-500/25 space-y-6">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">Kognitiv Holat</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-purple-500/20 flex justify-between items-center">
              <span className="text-slate-400">Umumiy ko'rsatkich:</span>
              <span className="font-mono font-bold text-purple-300 text-base">
                {cognitiveProfile.overallScore} / 100
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-purple-500/20 flex justify-between items-center">
              <span className="text-slate-400">Topshirilgan testlar:</span>
              <span className="font-mono font-bold text-cyan-300 text-base">
                {cognitiveProfile.testsCompletedCount} ta
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-purple-500/20 flex justify-between items-center">
              <span className="text-slate-400">Eng kuchli qobiliyat:</span>
              <span className="font-bold text-emerald-400">
                {cognitiveProfile.strongestSkill}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-purple-500/20 flex justify-between items-center">
              <span className="text-slate-400">O'rtacha aniqlik:</span>
              <span className="font-mono font-bold text-amber-300 text-base">
                {cognitiveProfile.averageAccuracy}%
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-purple-500/15 flex items-start gap-2.5 text-xs text-slate-300">
            <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <p>
              Barcha profil va natijalar ma'lumotlari faqat sizning qurilmangizning ichki <strong>LocalStorage</strong> xotirasida saqlanadi va begonalarga uzatilmaydi.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
