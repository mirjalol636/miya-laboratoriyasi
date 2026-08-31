import React, { useState } from 'react';
import { Settings as SettingsIcon, Moon, Sun, Volume2, Sparkles, Bell, Trash2, CheckCircle2, ShieldAlert } from 'lucide-react';
import { storageService } from '../services/storageService';
import { audioService } from '../services/audioService';
import { Modal } from '../components/Modal';
import { AppSettings } from '../types';

interface SettingsProps {
  settings: AppSettings;
  onSettingsChanged: (s: AppSettings) => void;
}

export const Settings: React.FC<SettingsProps> = ({ settings, onSettingsChanged }) => {
  const [currentSettings, setCurrentSettings] = useState<AppSettings>(settings);
  const [isResetModalOpen, setIsResetModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toggleSetting = (key: keyof AppSettings) => {
    audioService.playClick();
    const updated = {
      ...currentSettings,
      [key]: !currentSettings[key],
    };
    setCurrentSettings(updated);
    storageService.saveSettings(updated);
    onSettingsChanged(updated);

    showToast('Sozlama muvaffaqiyatli yangilandi');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleResetAll = () => {
    storageService.resetAllData();
    setIsResetModalOpen(false);
    audioService.playSuccess();
    window.location.reload();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase">
          <SettingsIcon className="w-3.5 h-3.5 text-cyan-400" />
          <span>Tizim Konfiguratsiyasi</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
          Sozlamalar
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Miya Laboratoriyasining vizual, audio va interaktiv parametrlarini shaxsiy xohishingizga ko'ra sozlang.
        </p>
      </div>

      {/* Settings Grid */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-purple-500/25 space-y-6">
        <h3 className="text-base font-bold text-white border-b border-purple-500/15 pb-3">
          Asosiy Parametrlar
        </h3>

        {/* Dark Mode */}
        <div className="flex items-center justify-between py-3 border-b border-purple-500/10">
          <div className="flex items-center space-x-3.5">
            <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-400">
              {currentSettings.darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Qorong'i / Yorug' rejim</h4>
              <p className="text-xs text-slate-400">
                {currentSettings.darkMode ? 'Hozir: Qorong\'i (Dark) laboratoriya rejimi' : 'Hozir: Yorug\' (Light) rejim'}
              </p>
            </div>
          </div>

          <button
            onClick={() => toggleSetting('darkMode')}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              currentSettings.darkMode ? 'bg-purple-600' : 'bg-slate-700'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                currentSettings.darkMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Sound FX */}
        <div className="flex items-center justify-between py-3 border-b border-purple-500/10">
          <div className="flex items-center space-x-3.5">
            <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Ovoz effektlari</h4>
              <p className="text-xs text-slate-400">
                Testlar, taymer va tugmalar bosilganda eshitiladigan Web Audio effektlari
              </p>
            </div>
          </div>

          <button
            onClick={() => toggleSetting('soundEnabled')}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              currentSettings.soundEnabled ? 'bg-cyan-500' : 'bg-slate-700'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                currentSettings.soundEnabled ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Animations */}
        <div className="flex items-center justify-between py-3 border-b border-purple-500/10">
          <div className="flex items-center space-x-3.5">
            <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Interaktiv animatsiyalar</h4>
              <p className="text-xs text-slate-400">
                Silliq o'tishlar, zarralar (confetti) va laboratoriya effektlari
              </p>
            </div>
          </div>

          <button
            onClick={() => toggleSetting('animationsEnabled')}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              currentSettings.animationsEnabled ? 'bg-amber-500' : 'bg-slate-700'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                currentSettings.animationsEnabled ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center space-x-3.5">
            <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Bildirishnomalar va Eslatmalar</h4>
              <p className="text-xs text-slate-400">
                Yutuqlar ochilganda va yangi kunlik sinov paytida xabar berish
              </p>
            </div>
          </div>

          <button
            onClick={() => toggleSetting('notificationsEnabled')}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              currentSettings.notificationsEnabled ? 'bg-emerald-500' : 'bg-slate-700'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                currentSettings.notificationsEnabled ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Danger Zone (Reset All Data) */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-rose-500/30 bg-rose-950/10 space-y-4">
        <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
          <ShieldAlert className="w-5 h-5" />
          <span>Xavfli Hudud</span>
        </div>

        <p className="text-xs text-slate-300">
          Barcha shaxsiy ma'lumotlar, testlar tarixi, ochilgan yutuqlar va to'plangan XP larni to'liq tozalab, ilovani boshlang'ich holatiga qaytarish.
        </p>

        <button
          onClick={() => {
            audioService.playClick();
            setIsResetModalOpen(true);
          }}
          className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-all"
        >
          <Trash2 className="w-4 h-4" />
          <span>Barcha ma'lumotlarni tozalash (Reset)</span>
        </button>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 right-6 z-50 p-3.5 rounded-xl bg-slate-900 border border-purple-500/40 text-white text-xs font-semibold shadow-2xl flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      <Modal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        title="Barcha ma'lumotlarni tozalash"
      >
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2">
            <ShieldAlert className="w-5 h-5 flex-shrink-0 text-rose-400 mt-0.5" />
            <p>
              Ushbu amal barcha test natijalari, profilingiz, XP darajangiz va yutuqlaringizni qaytarib bo'lmaydigan qilib butunlay o'chirib tashlaydi.
            </p>
          </div>

          <p className="text-xs text-slate-300">
            Davom etishni xohlaysizmi?
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => {
                audioService.playClick();
                setIsResetModalOpen(false);
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
            >
              Bekor qilish
            </button>
            <button
              onClick={handleResetAll}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg"
            >
              Ha, butunlay tozalash
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
