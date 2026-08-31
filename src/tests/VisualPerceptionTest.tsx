import React, { useState } from 'react';
import { Eye, Play, RotateCcw, Award, ArrowLeft, Info, ChevronRight } from 'lucide-react';
import { audioService } from '../services/audioService';
import { storageService } from '../services/storageService';
import { achievementService } from '../services/achievementService';
import { visualChallengesDb, VisualChallenge } from '../data/visualTasks';
import { TestResult } from '../types';

type GameState = 'intro' | 'answering' | 'explained' | 'final_result';

interface VisualTestProps {
  onBack: () => void;
  onComplete?: (result: TestResult) => void;
}

export const VisualPerceptionTest: React.FC<VisualTestProps> = ({ onBack, onComplete }) => {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [challenges, setChallenges] = useState<VisualChallenge[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [savedResult, setSavedResult] = useState<TestResult | null>(null);

  const startTest = () => {
    audioService.playClick();
    const shuffled = [...visualChallengesDb].sort(() => 0.5 - Math.random());
    setChallenges(shuffled);
    setCurrentIndex(0);
    setSelectedItemId(null);
    setCorrectCount(0);
    setSavedResult(null);
    setGameState('answering');
  };

  const currentChallenge = challenges[currentIndex] || visualChallengesDb[0];

  const handleSelectItem = (itemId: number, isTarget: boolean) => {
    if (gameState !== 'answering') return;
    setSelectedItemId(itemId);

    if (isTarget) {
      audioService.playSuccess();
      setCorrectCount(prev => prev + 1);
    } else {
      audioService.playError();
    }

    setGameState('explained');
  };

  const handleNextChallenge = () => {
    audioService.playClick();
    if (currentIndex + 1 < challenges.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedItemId(null);
      setGameState('answering');
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    const accuracy = Math.round((correctCount / challenges.length) * 100);
    const score = accuracy;

    const result = storageService.saveResult({
      category: 'vizual',
      title: 'Fazoviy va Vizual Idrok Testi',
      score,
      rawScore: `${correctCount}/${challenges.length} to'g'ri`,
      durationSeconds: 40,
      accuracy,
      details: {
        totalChallenges: challenges.length,
        correctCount,
      },
    });

    setSavedResult(result);
    setGameState('final_result');
    achievementService.checkAfterTest(result);

    if (onComplete) {
      onComplete(result);
    }
  };

  const renderShapeIcon = (shapeType: string) => {
    switch (shapeType) {
      case 'pentagon':
        return (
          <svg viewBox="0 0 100 100" className="w-12 h-12 fill-purple-400/30 stroke-purple-400 stroke-2">
            <polygon points="50,15 90,42 75,85 25,85 10,42" />
          </svg>
        );
      case 'hexagon':
        return (
          <svg viewBox="0 0 100 100" className="w-12 h-12 fill-cyan-400/30 stroke-cyan-400 stroke-2">
            <polygon points="50,10 85,30 85,70 50,90 15,70 15,30" />
          </svg>
        );
      case 'arrow-right-up':
        return (
          <svg viewBox="0 0 100 100" className="w-12 h-12 stroke-purple-400 stroke-3 fill-none">
            <path d="M25,75 L70,30 M70,30 L45,30 M70,30 L70,55" />
          </svg>
        );
      case 'arrow-down-right':
        return (
          <svg viewBox="0 0 100 100" className="w-12 h-12 stroke-cyan-400 stroke-3 fill-none">
            <path d="M25,25 L70,70 M70,70 L70,45 M70,70 L45,70" />
          </svg>
        );
      case 'arrow-left-down':
        return (
          <svg viewBox="0 0 100 100" className="w-12 h-12 stroke-purple-400 stroke-3 fill-none">
            <path d="M75,25 L30,70 M30,70 L55,70 M30,70 L30,45" />
          </svg>
        );
      case 'arrow-up-left':
        return (
          <svg viewBox="0 0 100 100" className="w-12 h-12 stroke-purple-400 stroke-3 fill-none">
            <path d="M75,75 L30,30 M30,30 L30,55 M30,30 L55,30" />
          </svg>
        );
      case 'shape-l-normal':
        return (
          <div className="font-mono text-4xl font-black text-purple-400">L</div>
        );
      case 'shape-l-mirror':
        return (
          <div className="font-mono text-4xl font-black text-cyan-400 transform scale-x-[-1]">L</div>
        );
      case 'shape-l-upsidedown':
        return (
          <div className="font-mono text-4xl font-black text-purple-400 transform rotate-180">L</div>
        );
      case 'shape-l-rotated':
        return (
          <div className="font-mono text-4xl font-black text-purple-400 transform rotate-90">L</div>
        );
      case 'stripes-diag-right':
        return (
          <div className="w-12 h-12 rounded-full border border-purple-400/40 flex items-center justify-center overflow-hidden bg-purple-500/10">
            <div className="w-16 h-16 bg-stripes-right transform rotate-45 border-t border-b border-purple-300" />
          </div>
        );
      case 'stripes-diag-left':
        return (
          <div className="w-12 h-12 rounded-full border border-cyan-400/40 flex items-center justify-center overflow-hidden bg-cyan-500/10">
            <div className="w-16 h-16 transform -rotate-45 border-t border-b border-cyan-300" />
          </div>
        );
      default:
        return (
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-400 flex items-center justify-center text-sm font-bold text-white">
            ★
          </div>
        );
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
          <Eye className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-bold text-white uppercase tracking-wider">
            Vizual Idrok Testi
          </span>
        </div>
      </div>

      {/* Main Surface */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-purple-500/25 min-h-[460px] flex flex-col items-center justify-center relative overflow-hidden text-center shadow-2xl">

        {/* State: Intro */}
        {gameState === 'intro' && (
          <div className="max-w-md space-y-6">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center glow-emerald">
              <Eye className="w-10 h-10 text-emerald-400" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Vizual va Fazoviy Idrok
              </h2>
              <p className="text-sm text-slate-300 mt-2">
                Shakllar, fazoviy burilishlar, anomaliyalar va simmetriyadagi farqlarni aniqlang.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left p-4 rounded-2xl bg-slate-900/60 border border-purple-500/20 text-xs">
              <div>
                <span className="text-slate-400 block">Vazifalar soni:</span>
                <span className="font-mono font-bold text-emerald-300">{visualChallengesDb.length} ta topshiriq</span>
              </div>
              <div>
                <span className="text-slate-400 block">Turi:</span>
                <span className="font-mono font-bold text-purple-300">Fazoviy taqqoslash</span>
              </div>
            </div>

            <button
              onClick={startTest}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-lg shadow-lg glow-emerald flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Testni boshlash</span>
            </button>
          </div>
        )}

        {/* State: Answering or Explained */}
        {(gameState === 'answering' || gameState === 'explained') && currentChallenge && (
          <div className="max-w-xl space-y-6 w-full text-left">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Topshiriq: <strong className="text-purple-300">{currentIndex + 1} / {challenges.length}</strong></span>
              <span className="text-emerald-400 font-semibold">{currentChallenge.title}</span>
            </div>

            {/* Instruction */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-purple-500/30">
              <p className="text-sm font-semibold text-slate-100">
                {currentChallenge.instruction}
              </p>
            </div>

            {/* Grid of shapes */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {currentChallenge.gridItems.map(item => {
                let cellStyle = 'bg-slate-800/80 hover:bg-slate-700/80 border-purple-500/20';

                if (gameState === 'explained') {
                  if (item.isTarget) {
                    cellStyle = 'bg-emerald-500/30 border-emerald-400 glow-emerald';
                  } else if (item.id === selectedItemId) {
                    cellStyle = 'bg-rose-500/30 border-rose-400';
                  } else {
                    cellStyle = 'bg-slate-900/40 border-slate-800 opacity-40';
                  }
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectItem(item.id, item.isTarget)}
                    disabled={gameState === 'explained'}
                    className={`aspect-video sm:aspect-square rounded-2xl border flex items-center justify-center p-3 transition-all duration-200 active:scale-95 ${cellStyle}`}
                  >
                    {renderShapeIcon(item.svgContent)}
                  </button>
                );
              })}
            </div>

            {/* Explanation box */}
            {gameState === 'explained' && (
              <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 space-y-2 animate-in fade-in">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <Info className="w-4 h-4 text-emerald-400" />
                  <span>Vizual Tahlil:</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentChallenge.explanation}
                </p>
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleNextChallenge}
                    className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
                  >
                    <span>{currentIndex + 1 < challenges.length ? 'Keyingi vazifa' : 'Natijani ko\'rish'}</span>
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
            <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center glow-emerald">
              <Award className="w-10 h-10 text-emerald-300" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                Sinov yakunlandi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Vizual Idrok Tahlili
              </h2>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-purple-500/30 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-xl bg-slate-800/60 border border-purple-500/20">
                  <span className="text-xs text-slate-400 block">Umumiy ball:</span>
                  <span className="text-3xl font-black font-mono text-emerald-300 mt-1 block">
                    {savedResult.score}/100
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/60 border border-purple-500/20">
                  <span className="text-xs text-slate-400 block">Aniqlik darajasi:</span>
                  <span className="text-3xl font-black font-mono text-cyan-300 mt-1 block">
                    {savedResult.accuracy}%
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 text-center">
                Fazoviy orientatsiya va anomaliyalarni ilg'ash qobiliyatingiz yuqori darajada ifodalandi.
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
