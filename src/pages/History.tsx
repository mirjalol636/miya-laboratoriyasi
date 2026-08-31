import React, { useState } from 'react';
import { History as HistoryIcon, Trash2, Search, Calendar, Award, Clock, ArrowUpDown, AlertTriangle } from 'lucide-react';
import { storageService } from '../services/storageService';
import { audioService } from '../services/audioService';
import { Modal } from '../components/Modal';
import { TestResult } from '../types';

export const History: React.FC = () => {
  const [results, setResults] = useState<TestResult[]>(() => storageService.getResults());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'highest'>('newest');
  const [isClearModalOpen, setIsClearModalOpen] = useState<boolean>(false);

  const handleClearHistory = () => {
    storageService.clearResults();
    setResults([]);
    setIsClearModalOpen(false);
    audioService.playSuccess();
  };

  const filteredResults = results
    .filter(item => {
      const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.dateStr.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sortOrder === 'newest') return b.timestamp - a.timestamp;
      if (sortOrder === 'oldest') return a.timestamp - b.timestamp;
      if (sortOrder === 'highest') return b.score - a.score;
      return 0;
    });

  const categoryNames: Record<string, string> = {
    all: 'Barchasi',
    reaksiya: '⚡ Reaksiya',
    xotira: '🧠 Xotira',
    diqqat: '🎯 Diqqat',
    mantiq: '🔢 Mantiq',
    vizual: '👁 Vizual idrok',
    muammo: '🧩 Muammo yechish',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header & Clear Button */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase">
            <HistoryIcon className="w-3.5 h-3.5 text-cyan-400" />
            <span>Natijalar Arxiv</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Natijalar Tarixi
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Siz topshirgan barcha kognitiv sinovlar va ularning batafsil qaydlari.
          </p>
        </div>

        {results.length > 0 && (
          <button
            onClick={() => {
              audioService.playClick();
              setIsClearModalOpen(true);
            }}
            className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold text-xs flex items-center gap-2 transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span>Natijalarni tozalash</span>
          </button>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-card p-4 rounded-2xl border border-purple-500/20 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Qidiruv (nomi yoki sana)..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/80 border border-purple-500/25 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
          />
        </div>

        {/* Category Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {Object.keys(categoryNames).map(catKey => (
            <button
              key={catKey}
              onClick={() => {
                audioService.playClick();
                setSelectedCategory(catKey);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === catKey
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-purple-500/15'
              }`}
            >
              {categoryNames[catKey]}
            </button>
          ))}
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={sortOrder}
            onChange={e => {
              audioService.playClick();
              setSortOrder(e.target.value as any);
            }}
            className="px-3 py-2 rounded-xl bg-slate-900/80 border border-purple-500/25 text-xs text-slate-200 focus:outline-none focus:border-purple-400"
          >
            <option value="newest">Eng yangi</option>
            <option value="oldest">Eng eski</option>
            <option value="highest">Eng yuqori ball</option>
          </select>
        </div>
      </div>

      {/* Results Table / Cards */}
      {filteredResults.length > 0 ? (
        <div className="space-y-3">
          {filteredResults.map(item => (
            <div
              key={item.id}
              className="glass-card glass-card-hover p-4 sm:p-5 rounded-2xl border border-purple-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start sm:items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300 flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.dateStr}
                    </span>
                    <span className="flex items-center gap-1 font-mono">
                      <Clock className="w-3.5 h-3.5" />
                      {item.durationSeconds}s
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-2 sm:pt-0 border-purple-500/10">
                <div className="text-left sm:text-right">
                  <span className="text-[10px] text-slate-400 block font-mono">Xom ko'rsatkich:</span>
                  <span className="text-xs font-mono font-bold text-slate-300">
                    {item.rawScore || `${item.score}/100`}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block font-mono">Ball / Foiz:</span>
                  <span className="text-lg font-black font-mono text-cyan-300">
                    {item.score}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 rounded-3xl border border-purple-500/20 text-center space-y-3">
          <HistoryIcon className="w-12 h-12 mx-auto text-slate-600" />
          <h3 className="text-base font-bold text-slate-300">
            Hozircha natijalar mavjud emas
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Testlarni topshirganingizdan so'ng, ularning barcha xronologik qaydlari ushbu bo'limda avtomatik saqlanib boradi.
          </p>
        </div>
      )}

      {/* Clear Confirmation Modal */}
      <Modal
        isOpen={isClearModalOpen}
        onClose={() => setIsClearModalOpen(false)}
        title="Tarixni tozalashni tasdiqlaysizmi?"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 text-rose-400" />
            <p>
              Diqqat: Barcha saqlangan test natijalari butunlay o'chiriladi. Bu amalni ortga qaytarib bo'lmaydi.
            </p>
          </div>

          <p className="text-xs text-slate-300">
            Haqiqatan ham barcha test tarixingizni tozalashni xohlaysizmi?
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => {
                audioService.playClick();
                setIsClearModalOpen(false);
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
            >
              Bekor qilish
            </button>
            <button
              onClick={handleClearHistory}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors shadow-lg"
            >
              Ha, barchasini tozalash
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
