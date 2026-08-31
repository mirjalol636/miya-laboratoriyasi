import React, { useState, useEffect, useRef } from 'react';
import { Target, Play, RotateCcw, Award, ArrowLeft, Clock, CheckCircle2 } from 'lucide-react';
import { audioService } from '../services/audioService';
import { storageService } from '../services/storageService';
import { achievementService } from '../services/achievementService';
import { attentionRounds, AttentionRoundConfig } from '../data/attentionTasks';
import { TestResult } from '../types';

interface GridCell {
  id: number;
  symbol: string;
  isTarget: boolean;
  clicked: boolean;
}

type GameState = 'intro' | 'playing' | 'round_success' | 'final_result';

interface AttentionTestProps {
  onBack: () => void;
  onComplete?: (result: TestResult) => void;
}

export const AttentionTest: React.FC<AttentionTestProps> = ({ onBack, onComplete }) => {
  const [currentRoundIdx, setCurrentRoundIdx] = useState<number>(0);
  const [gameState, setGameState] = useState<GameState>('intro');
  const [grid, setGrid] = useState<GridCell[]>([]);
  const [foundTargetsCount, setFoundTargetsCount] = useState<number>(0);
  const [correctClicks, setCorrectClicks] = useState<number>(0);
  const [incorrectClicks, setIncorrectClicks] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(20);
  const [savedResult, setSavedResult] = useState<TestResult | null>(null);

  const timerRef = useRef<number | null>(null);
  const roundConfig: AttentionRoundConfig = attentionRounds[currentRoundIdx] || attentionRounds[0];

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const generateGrid = (config: AttentionRoundConfig): GridCell[] => {
    const totalCells = config.gridSize;
    const targetCount = config.targetCount;
    const cells: GridCell[] = [];

    // Place target cells
    for (let i = 0; i < targetCount; i++) {
      cells.push({
        id: i,
        symbol: config.targetSymbol,
        isTarget: true,
        clicked: false,
      });
    }

    // Fill the rest with distractors
    for (let i = targetCount; i < totalCells; i++) {
      const randomDistractor = config.distractors[Math.floor(Math.random() * config.distractors.length)];
      cells.push({
        id: i,
        symbol: randomDistractor,
        isTarget: false,
        clicked: false,
      });
    }

    // Shuffle grid cells
    for (let i = cells.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cells[i], cells[j]] = [cells[j], cells[i]];
    }

    return cells.map((cell, idx) => ({ ...cell, id: idx }));
  };

  const startTest = () => {
    audioService.playClick();
    setCurrentRoundIdx(0);
    setCorrectClicks(0);
    setIncorrectClicks(0);
    setSavedResult(null);
    startRound(0);
  };

  const startRound = (roundIdx: number) => {
    const config = attentionRounds[roundIdx];
    const newGrid = generateGrid(config);
    setGrid(newGrid);
    setFoundTargetsCount(0);
    setTimeLeft(config.timeLimitSeconds);
    setGameState('playing');

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          audioService.playError();
          handleRoundTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleCellClick = (index: number) => {
    if (gameState !== 'playing') return;

    const cell = grid[index];
    if (cell.clicked) return;

    const updatedGrid = [...grid];
    updatedGrid[index] = { ...cell, clicked: true };
    setGrid(updatedGrid);

    if (cell.isTarget) {
      audioService.playClick();
      setCorrectClicks(prev => prev + 1);
      const newFound = foundTargetsCount + 1;
      setFoundTargetsCount(newFound);

      if (newFound >= roundConfig.targetCount) {
        // Round won!
        if (timerRef.current) clearInterval(timerRef.current);
        audioService.playSuccess();

        if (currentRoundIdx + 1 < attentionRounds.length) {
          setGameState('round_success');
        } else {
          finishGame(correctClicks + 1, incorrectClicks);
        }
      }
    } else {
      // Clicked distractor
      audioService.playError();
      setIncorrectClicks(prev => prev + 1);
    }
  };

  const handleRoundTimeout = () => {
    if (currentRoundIdx + 1 < attentionRounds.length) {
      setGameState('round_success');
    } else {
      finishGame(correctClicks, incorrectClicks);
    }
  };

  const nextRound = () => {
    audioService.playClick();
    const nextIdx = currentRoundIdx + 1;
    setCurrentRoundIdx(nextIdx);
    startRound(nextIdx);
  };

  const finishGame = (totalCorrect: number, totalIncorrect: number) => {
    const totalClicks = totalCorrect + totalIncorrect;
    const accuracy = totalClicks > 0 ? Math.round((totalCorrect / totalClicks) * 100) : 0;
    const finalScore = Math.min(100, Math.round(accuracy * 0.7 + (totalCorrect * 1.5)));

    const result = storageService.saveResult({
      category: 'diqqat',
      title: 'Konsentratsiya va Diqqat Testi',
      score: finalScore,
      rawScore: `${totalCorrect} ta nishon topildi`,
      durationSeconds: 30,
      accuracy,
      details: {
        correctClicks: totalCorrect,
        incorrectClicks: totalIncorrect,
        roundsCompleted: currentRoundIdx + 1,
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
          <Target className="w-5 h-5 text-rose-400" />
          <span className="text-sm font-bold text-white uppercase tracking-wider">
            Diqqat Testi
          </span>
        </div>
      </div>

      {/* Game Surface */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-purple-500/25 min-h-[460px] flex flex-col items-center justify-center relative overflow-hidden text-center shadow-2xl">

        {/* State: Intro */}
        {gameState === 'intro' && (
          <div className="max-w-md space-y-6">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center glow-rose">
              <Target className="w-10 h-10 text-rose-400" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Konsentratsiya va Diqqat Sinovi
              </h2>
              <p className="text-sm text-slate-300 mt-2">
                Chalg'ituvchi belgilar orasidan berilgan nishon obyektlarini imkon qadar tez va xatosiz topib bosing.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left p-4 rounded-2xl bg-slate-900/60 border border-purple-500/20 text-xs">
              <div>
                <span className="text-slate-400 block">Bosqichlar soni:</span>
                <span className="font-mono font-bold text-rose-300">{attentionRounds.length} ta bosqich</span>
              </div>
              <div>
                <span className="text-slate-400 block">Talab:</span>
                <span className="font-mono font-bold text-purple-300">Yuqori aniqlik</span>
              </div>
            </div>

            <button
              onClick={startTest}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white font-bold text-lg shadow-lg glow-rose flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Testni boshlash</span>
            </button>
          </div>
        )}

        {/* State: Playing */}
        {gameState === 'playing' && (
          <div className="w-full max-w-lg space-y-4">
            {/* Top Indicator Bar */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/80 border border-purple-500/20 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Vazifa:</span>
                <span className="font-bold text-white flex items-center gap-1">
                  Faqat <strong className="text-lg text-rose-400">{roundConfig.targetSymbol}</strong> ni bosing
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 font-mono text-cyan-300">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{timeLeft}s</span>
                </div>
                <div className="font-mono text-purple-300 font-bold">
                  {foundTargetsCount}/{roundConfig.targetCount}
                </div>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-6 gap-2 sm:gap-2.5 p-4 rounded-2xl bg-slate-950/60 border border-purple-500/25">
              {grid.map((cell, idx) => {
                let cellStyle = 'bg-slate-800/70 hover:bg-slate-700/80 border-slate-700';

                if (cell.clicked) {
                  if (cell.isTarget) {
                    cellStyle = 'bg-emerald-500/30 border-emerald-400 scale-90 opacity-60';
                  } else {
                    cellStyle = 'bg-rose-500/30 border-rose-400 shake';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleCellClick(idx)}
                    disabled={cell.clicked}
                    className={`aspect-square rounded-xl border flex items-center justify-center text-xl sm:text-2xl select-none transition-all duration-150 active:scale-95 ${cellStyle}`}
                  >
                    {cell.symbol}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between items-center text-[11px] text-slate-400 px-2 font-mono">
              <span>Bosqich: {currentRoundIdx + 1}/{attentionRounds.length}</span>
              <span>Xatolar: <strong className="text-rose-400">{incorrectClicks}</strong></span>
            </div>
          </div>
        )}

        {/* State: Round Success */}
        {gameState === 'round_success' && (
          <div className="max-w-md space-y-6 w-full animate-in fade-in">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-emerald-300">
                Bosqich yakunlandi!
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Ajoyib konsentratsiya. Keyingi bosqichda obyektlar soni va chalg'ituvchilar ko'payadi!
              </p>
            </div>

            <button
              onClick={nextRound}
              className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-lg transition-all"
            >
              Keyingi bosqich ({currentRoundIdx + 2}/{attentionRounds.length})
            </button>
          </div>
        )}

        {/* State: Final Result */}
        {gameState === 'final_result' && savedResult && (
          <div className="max-w-lg space-y-6 w-full animate-in fade-in zoom-in-95">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center glow-rose">
              <Award className="w-10 h-10 text-rose-300" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-rose-400">
                Sinov yakunlandi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Diqqat va Konsentratsiya Tahlili
              </h2>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-purple-500/30 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-xl bg-slate-800/60 border border-purple-500/20">
                  <span className="text-xs text-slate-400 block">Umumiy ball:</span>
                  <span className="text-3xl font-black font-mono text-rose-300 mt-1 block">
                    {savedResult.score}/100
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/60 border border-purple-500/20">
                  <span className="text-xs text-slate-400 block">Aniqlik foizi:</span>
                  <span className="text-3xl font-black font-mono text-cyan-300 mt-1 block">
                    {savedResult.accuracy}%
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-slate-300 px-2">
                <span>To'g'ri topilgan nishonlar: <strong className="text-emerald-400">{correctClicks} ta</strong></span>
                <span>Noto'g'ri bosishlar: <strong className="text-rose-400">{incorrectClicks} ta</strong></span>
              </div>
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
