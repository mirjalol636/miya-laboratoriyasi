import React, { useState, useEffect, useRef } from 'react';
import { Brain, RotateCcw, Award, CheckCircle2, XCircle, ArrowLeft, Eye } from 'lucide-react';
import { audioService } from '../services/audioService';
import { storageService } from '../services/storageService';
import { achievementService } from '../services/achievementService';
import { DifficultyLevel, TestResult } from '../types';

type GameState = 'select_difficulty' | 'memorize' | 'recall' | 'round_feedback' | 'final_result';

interface MemoryTestProps {
  onBack: () => void;
  onComplete?: (result: TestResult) => void;
}

export const MemoryTest: React.FC<MemoryTestProps> = ({ onBack, onComplete }) => {
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('orta');
  const [gameState, setGameState] = useState<GameState>('select_difficulty');
  const [sequenceLength, setSequenceLength] = useState<number>(4);
  const [currentSequence, setCurrentSequence] = useState<string[]>([]);
  const [userSequence, setUserSequence] = useState<string[]>([]);
  const [roundNumber, setRoundNumber] = useState<number>(1);
  const [correctRounds, setCorrectRounds] = useState<number>(0);
  const [mistakeCount, setMistakeCount] = useState<number>(0);
  const [longestStreak, setLongestStreak] = useState<number>(0);
  const [currentStreak, setCurrentStreak] = useState<number>(0);
  const [memorizeTimeLeft, setMemorizeTimeLeft] = useState<number>(100);
  const [lastRoundSuccess, setLastRoundSuccess] = useState<boolean>(true);
  const [savedResult, setSavedResult] = useState<TestResult | null>(null);

  const totalRounds = 6;
  const memorizeTimerRef = useRef<number | null>(null);

  const symbolsList = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  const getStartingLength = (diff: DifficultyLevel) => {
    switch (diff) {
      case 'oson': return 3;
      case 'orta': return 5;
      case 'qiyin': return 7;
    }
  };

  const getMemorizeDuration = (len: number, diff: DifficultyLevel) => {
    const base = diff === 'oson' ? 1200 : diff === 'orta' ? 900 : 700;
    return Math.max(2000, len * base);
  };

  const generateRandomSequence = (len: number): string[] => {
    const result: string[] = [];
    for (let i = 0; i < len; i++) {
      const randomIdx = Math.floor(Math.random() * symbolsList.length);
      result.push(symbolsList[randomIdx]);
    }
    return result;
  };

  const startTest = (diff: DifficultyLevel) => {
    audioService.playClick();
    setDifficulty(diff);
    const startLen = getStartingLength(diff);
    setSequenceLength(startLen);
    setRoundNumber(1);
    setCorrectRounds(0);
    setMistakeCount(0);
    setLongestStreak(0);
    setCurrentStreak(0);
    setSavedResult(null);

    startRound(startLen, diff);
  };

  const startRound = (len: number, diff: DifficultyLevel) => {
    const seq = generateRandomSequence(len);
    setCurrentSequence(seq);
    setUserSequence([]);
    setGameState('memorize');
    setMemorizeTimeLeft(100);

    const duration = getMemorizeDuration(len, diff);
    const stepTime = 50;
    let elapsed = 0;

    if (memorizeTimerRef.current) clearInterval(memorizeTimerRef.current);

    memorizeTimerRef.current = setInterval(() => {
      elapsed += stepTime;
      const progress = Math.max(0, 100 - (elapsed / duration) * 100);
      setMemorizeTimeLeft(progress);

      if (elapsed >= duration) {
        if (memorizeTimerRef.current) clearInterval(memorizeTimerRef.current);
        setGameState('recall');
      }
    }, stepTime);
  };

  const handleKeyClick = (val: string) => {
    if (gameState !== 'recall') return;
    audioService.playClick();

    const updated = [...userSequence, val];
    setUserSequence(updated);

    // If user completed typing the sequence length
    if (updated.length === currentSequence.length) {
      validateRound(updated);
    }
  };

  const handleBackspace = () => {
    if (userSequence.length > 0) {
      audioService.playClick();
      setUserSequence(userSequence.slice(0, -1));
    }
  };

  const validateRound = (submitted: string[]) => {
    const isCorrect = submitted.every((v, i) => v === currentSequence[i]);

    if (isCorrect) {
      audioService.playSuccess();
      setLastRoundSuccess(true);
      setCorrectRounds(prev => prev + 1);
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      if (newStreak > longestStreak) {
        setLongestStreak(newStreak);
      }
    } else {
      audioService.playError();
      setLastRoundSuccess(false);
      setMistakeCount(prev => prev + 1);
      setCurrentStreak(0);
    }

    setGameState('round_feedback');
  };

  const nextRoundOrFinish = () => {
    audioService.playClick();
    if (roundNumber < totalRounds) {
      const nextRoundNum = roundNumber + 1;
      setRoundNumber(nextRoundNum);

      // Adaptive sequence length
      const nextLen = lastRoundSuccess
        ? sequenceLength + 1
        : Math.max(getStartingLength(difficulty), sequenceLength - 1);
      setSequenceLength(nextLen);

      startRound(nextLen, difficulty);
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    const accuracy = Math.round((correctRounds / totalRounds) * 100);
    const finalScore = Math.min(100, Math.round(accuracy * 0.8 + (longestStreak / totalRounds) * 20));

    const result = storageService.saveResult({
      category: 'xotira',
      title: 'Vizual va Raqamli Xotira Testi',
      score: finalScore,
      rawScore: `${correctRounds}/${totalRounds} to'g'ri`,
      durationSeconds: 35,
      accuracy,
      difficulty,
      details: {
        correctRounds,
        mistakeCount,
        maxStreak: longestStreak,
        difficulty,
      },
    });

    setSavedResult(result);
    setGameState('final_result');
    achievementService.checkAfterTest(result);

    if (onComplete) {
      onComplete(result);
    }
  };

  useEffect(() => {
    return () => {
      if (memorizeTimerRef.current) clearInterval(memorizeTimerRef.current);
    };
  }, []);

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
          <Brain className="w-5 h-5 text-purple-400" />
          <span className="text-sm font-bold text-white uppercase tracking-wider">
            Xotira Testi
          </span>
        </div>
      </div>

      {/* Main Container */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-purple-500/25 min-h-[460px] flex flex-col items-center justify-center relative overflow-hidden text-center shadow-2xl">

        {/* State: Select Difficulty */}
        {gameState === 'select_difficulty' && (
          <div className="max-w-md space-y-6 w-full">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center glow-purple">
              <Brain className="w-10 h-10 text-purple-400" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Xotira Salohiyati Sinovi
              </h2>
              <p className="text-sm text-slate-300 mt-2">
                Ekranda paydo bo'ladigan raqamlar ketma-ketligini eslab qoling va xotiradan to'g'ri kiriting.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Qiyinlik darajasini tanlang:
              </span>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => startTest('oson')}
                  className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-300 font-bold text-sm transition-all"
                >
                  Oson
                  <span className="block text-[10px] text-emerald-400/70 mt-1 font-normal">3-4 ta belgi</span>
                </button>
                <button
                  onClick={() => startTest('orta')}
                  className="p-3.5 rounded-2xl bg-purple-500/15 border border-purple-500/40 hover:bg-purple-500/25 text-purple-200 font-bold text-sm transition-all"
                >
                  O'rta
                  <span className="block text-[10px] text-purple-300/70 mt-1 font-normal">5-6 ta belgi</span>
                </button>
                <button
                  onClick={() => startTest('qiyin')}
                  className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 hover:bg-rose-500/20 text-rose-300 font-bold text-sm transition-all"
                >
                  Qiyin
                  <span className="block text-[10px] text-rose-400/70 mt-1 font-normal">7-9 ta belgi</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* State: Memorize (Flashing sequence) */}
        {gameState === 'memorize' && (
          <div className="max-w-lg space-y-6 w-full">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Bosqich: <strong className="text-purple-300">{roundNumber} / {totalRounds}</strong></span>
              <span className="flex items-center gap-1 text-cyan-400">
                <Eye className="w-3.5 h-3.5" /> Eslab qoling!
              </span>
            </div>

            {/* Visual Sequence Card */}
            <div className="p-8 rounded-2xl bg-slate-900/90 border-2 border-purple-500/40 glow-purple flex items-center justify-center gap-2 sm:gap-3 flex-wrap min-h-[140px]">
              {currentSequence.map((val, idx) => (
                <div
                  key={idx}
                  className="w-12 h-14 sm:w-14 sm:h-16 rounded-xl bg-purple-600/30 border border-purple-400/50 flex items-center justify-center text-2xl sm:text-3xl font-black font-mono text-white shadow-lg animate-in zoom-in duration-300"
                >
                  {val}
                </div>
              ))}
            </div>

            {/* Countdown Progress Bar */}
            <div className="space-y-1.5">
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-75 ease-linear"
                  style={{ width: `${memorizeTimeLeft}%` }}
                />
              </div>
              <span className="text-[11px] text-slate-400">
                Ketma-ketlik tez orada yashiriladi...
              </span>
            </div>
          </div>
        )}

        {/* State: Recall (User enters sequence) */}
        {gameState === 'recall' && (
          <div className="max-w-md space-y-6 w-full">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Bosqich: <strong className="text-purple-300">{roundNumber} / {totalRounds}</strong></span>
              <span>Uzunlik: <strong className="text-cyan-300">{currentSequence.length} ta</strong></span>
            </div>

            {/* Input Slots */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-purple-500/30 flex items-center justify-center gap-2 flex-wrap min-h-[70px]">
              {Array.from({ length: currentSequence.length }).map((_, idx) => {
                const filledValue = userSequence[idx];
                return (
                  <div
                    key={idx}
                    className={`w-10 h-12 rounded-xl border flex items-center justify-center text-xl font-bold font-mono transition-all ${
                      filledValue
                        ? 'bg-purple-600/30 border-purple-400 text-white scale-105'
                        : 'bg-slate-800/60 border-slate-700 text-transparent'
                    }`}
                  >
                    {filledValue || '-'}
                  </div>
                );
              })}
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-[280px] mx-auto">
              {symbolsList.map(num => (
                <button
                  key={num}
                  onClick={() => handleKeyClick(num)}
                  className="h-12 rounded-xl bg-slate-800/80 hover:bg-purple-600/40 border border-purple-500/20 active:scale-95 text-lg font-bold font-mono text-white transition-all shadow-md"
                >
                  {num}
                </button>
              ))}
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleBackspace}
                className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-purple-500/20"
              >
                O'chirish (←)
              </button>
            </div>
          </div>
        )}

        {/* State: Round Feedback */}
        {gameState === 'round_feedback' && (
          <div className="max-w-md space-y-6 w-full animate-in fade-in">
            <div className={`w-16 h-16 mx-auto rounded-2xl border flex items-center justify-center ${
              lastRoundSuccess
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                : 'bg-rose-500/20 border-rose-500/40 text-rose-400'
            }`}>
              {lastRoundSuccess ? <CheckCircle2 className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
            </div>

            <div>
              <h3 className={`text-2xl font-bold ${lastRoundSuccess ? 'text-emerald-300' : 'text-rose-300'}`}>
                {lastRoundSuccess ? 'Ajoyib! To\'g\'ri eslab qoldingiz!' : 'Xatolik yuz berdi!'}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Asl ketma-ketlik: <strong className="text-purple-300 font-mono tracking-widest">{currentSequence.join(' → ')}</strong>
              </p>
            </div>

            <button
              onClick={nextRoundOrFinish}
              className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-lg transition-all"
            >
              {roundNumber < totalRounds ? `Keyingi bosqich (${roundNumber + 1}/${totalRounds})` : 'Natijani ko\'rish'}
            </button>
          </div>
        )}

        {/* State: Final Result */}
        {gameState === 'final_result' && savedResult && (
          <div className="max-w-lg space-y-6 w-full animate-in fade-in zoom-in-95">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center glow-purple">
              <Award className="w-10 h-10 text-purple-300" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-purple-400">
                Sinov yakunlandi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Xotira Salohiyati Tahlili
              </h2>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-purple-500/30 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-xl bg-slate-800/60 border border-purple-500/20">
                  <span className="text-xs text-slate-400 block">Umumiy ball:</span>
                  <span className="text-3xl font-black font-mono text-purple-300 mt-1 block">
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

              <div className="flex justify-between items-center text-xs text-slate-300 px-2">
                <span>To'g'ri urinishlar: <strong className="text-emerald-400">{correctRounds} ta</strong></span>
                <span>Eng uzun zanjir: <strong className="text-amber-400">{longestStreak} ta ketma-ket</strong></span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => setGameState('select_difficulty')}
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
