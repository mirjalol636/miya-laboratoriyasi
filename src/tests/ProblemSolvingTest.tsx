import React, { useState } from 'react';
import { Puzzle, Play, RotateCcw, Award, ArrowLeft, ChevronRight, BookOpen, ShieldAlert } from 'lucide-react';
import { audioService } from '../services/audioService';
import { storageService } from '../services/storageService';
import { achievementService } from '../services/achievementService';
import { problemQuestionsDb, ProblemScenario } from '../data/problemQuestions';
import { TestResult } from '../types';

type GameState = 'intro' | 'answering' | 'explained' | 'final_result';

interface ProblemSolvingTestProps {
  onBack: () => void;
  onComplete?: (result: TestResult) => void;
}

export const ProblemSolvingTest: React.FC<ProblemSolvingTestProps> = ({ onBack, onComplete }) => {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [scenarios, setScenarios] = useState<ProblemScenario[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [totalEarnedScore, setTotalEarnedScore] = useState<number>(0);
  const [savedResult, setSavedResult] = useState<TestResult | null>(null);

  const startTest = () => {
    audioService.playClick();
    const shuffled = [...problemQuestionsDb].sort(() => 0.5 - Math.random());
    setScenarios(shuffled);
    setCurrentIndex(0);
    setSelectedOptionIdx(null);
    setTotalEarnedScore(0);
    setSavedResult(null);
    setGameState('answering');
  };

  const currentScenario = scenarios[currentIndex] || problemQuestionsDb[0];

  const handleSelectOption = (idx: number) => {
    if (gameState !== 'answering') return;
    setSelectedOptionIdx(idx);

    const chosen = currentScenario.options[idx];
    if (chosen.score >= 80) {
      audioService.playSuccess();
    } else {
      audioService.playClick();
    }

    setTotalEarnedScore(prev => prev + chosen.score);
    setGameState('explained');
  };

  const handleNextScenario = () => {
    audioService.playClick();
    if (currentIndex + 1 < scenarios.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOptionIdx(null);
      setGameState('answering');
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    const avgScore = Math.round(totalEarnedScore / scenarios.length);

    const result = storageService.saveResult({
      category: 'muammo',
      title: 'Muammolarni Yechish va Strategik Fikrlash',
      score: avgScore,
      rawScore: `${avgScore}/100 ball`,
      durationSeconds: 60,
      accuracy: avgScore,
      details: {
        totalScenarios: scenarios.length,
        averagePoints: avgScore,
      },
    });

    setSavedResult(result);
    setGameState('final_result');
    achievementService.checkAfterTest(result);

    if (onComplete) {
      onComplete(result);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => {
            audioService.playClick();
            onBack();
          }}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-xl glass-card text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-xs font-semibold">Testlarga qaytish</span>
        </button>

        <div className="flex items-center space-x-2">
          <Puzzle className="w-5 h-5 text-amber-400" />
          <span className="text-sm font-bold text-white uppercase tracking-wider">
            Muammo Yechish Testi
          </span>
        </div>
      </div>

      {/* Main Container */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-purple-500/25 min-h-[460px] flex flex-col items-center justify-center relative overflow-hidden text-center shadow-2xl">

        {/* State: Intro */}
        {gameState === 'intro' && (
          <div className="max-w-md space-y-6">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center glow-amber">
              <Puzzle className="w-10 h-10 text-amber-400" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Strategik Qarorlar va Muammo Yechish
              </h2>
              <p className="text-sm text-slate-300 mt-2">
                Murakkab hayotiy, kognitiv va psixologik ssenariylarda eng optimal xatti-harakatni tanlang.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-start gap-2 text-left">
              <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <p>
                Ushbu test shaxsiy qaror qabul qilish uslubini o'rganish uchun mo'ljallangan bo'lib, tibbiy xulosa hisoblanmaydi.
              </p>
            </div>

            <button
              onClick={startTest}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-purple-600 hover:from-amber-400 hover:to-purple-500 text-white font-bold text-lg shadow-lg glow-amber flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Testni boshlash</span>
            </button>
          </div>
        )}

        {/* State: Answering or Explained */}
        {(gameState === 'answering' || gameState === 'explained') && currentScenario && (
          <div className="max-w-xl space-y-5 w-full text-left">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Ssenariy: <strong className="text-purple-300">{currentIndex + 1} / {scenarios.length}</strong></span>
              <span className="text-amber-400 font-semibold">{currentScenario.situation}</span>
            </div>

            {/* Context Box */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-purple-500/30">
              <p className="text-sm font-medium text-slate-100 leading-relaxed">
                {currentScenario.context}
              </p>
            </div>

            {/* 4 Choices */}
            <div className="space-y-2.5">
              {currentScenario.options.map((opt, idx) => {
                let btnStyle = 'bg-slate-800/80 hover:bg-slate-700/80 border-purple-500/20 text-slate-200';

                if (gameState === 'explained') {
                  if (opt.score === 100) {
                    btnStyle = 'bg-emerald-500/30 border-emerald-400 text-white font-medium glow-emerald';
                  } else if (idx === selectedOptionIdx) {
                    btnStyle = 'bg-purple-500/30 border-purple-400 text-white';
                  } else {
                    btnStyle = 'bg-slate-900/40 border-slate-800 text-slate-500 opacity-40';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    disabled={gameState === 'explained'}
                    className={`w-full p-4 rounded-xl border flex items-start space-x-3 text-left transition-all duration-200 ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-full bg-slate-700/60 flex items-center justify-center text-xs font-mono font-bold flex-shrink-0 mt-0.5">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-xs sm:text-sm flex-1 leading-relaxed">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Feedback & Insight */}
            {gameState === 'explained' && (
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-purple-500/30 space-y-3 animate-in fade-in">
                {selectedOptionIdx !== null && (
                  <div className="text-xs">
                    <span className="font-bold text-slate-300">Sizning tanlovingiz tahlili: </span>
                    <span className="text-slate-300">{currentScenario.options[selectedOptionIdx].feedback}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-purple-500/20">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-400 mb-1">
                    <BookOpen className="w-4 h-4" />
                    <span>Kognitiv Psixologik Xulosa:</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentScenario.scientificInsight}
                  </p>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleNextScenario}
                    className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
                  >
                    <span>{currentIndex + 1 < scenarios.length ? 'Keyingi vaziyat' : 'Natijani ko\'rish'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* State: Final Result */}
        {gameState === 'final_result' && savedResult && (
          <div className="max-w-lg space-y-6 w-full animate-in fade-in zoom-in-95">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center glow-amber">
              <Award className="w-10 h-10 text-amber-300" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Sinov yakunlandi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Qaror Qabul Qilish Salohiyati
              </h2>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-purple-500/30 space-y-4">
              <div className="text-center">
                <span className="text-xs text-slate-400 block">Strategik indeksingiz:</span>
                <span className="text-4xl font-black font-mono text-amber-300 mt-1 block">
                  {savedResult.score}/100
                </span>
              </div>

              <p className="text-xs text-slate-300 text-center leading-relaxed">
                {savedResult.score >= 85
                  ? 'Mukammal! Siz noaniqlik va bosim ostida oqilona hamda ratsional qaror qabul qilishda yuqori kognitiv moslashuvchanlikni namoyon qildingiz.'
                  : 'Yaxshi! Vaziyatlarni hissiyotlardan xoli holda tizimli tahlil qilish strategiyangizni yanada boyitadi.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={startTest}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Qaytadan sinash</span>
              </button>
              <button
                onClick={() => {
                  audioService.playClick();
                  onBack();
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-purple-500/20 transition-all"
              >
                Boshqa testlar
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
