import React, { useState, useEffect, useRef } from 'react';
import { Zap, Play, RotateCcw, Award, AlertCircle, CheckCircle2, ArrowLeft } from 'lucide-react';
import { audioService } from '../services/audioService';
import { storageService } from '../services/storageService';
import { achievementService } from '../services/achievementService';
import { TestResult } from '../types';

type GameState = 'intro' | 'countdown' | 'waiting' | 'ready' | 'early_click' | 'round_result' | 'final_result';

interface ReactionTestProps {
  onBack: () => void;
  onComplete?: (result: TestResult) => void;
}

export const ReactionTest: React.FC<ReactionTestProps> = ({ onBack, onComplete }) => {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [countdown, setCountdown] = useState<number>(3);
  const [currentRound, setCurrentRound] = useState<number>(1);
  const totalRounds = 5;
  const [roundTimes, setRoundTimes] = useState<number[]>([]);
  const [currentReactionMs, setCurrentReactionMs] = useState<number>(0);
  const [savedResult, setSavedResult] = useState<TestResult | null>(null);

  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const countdownIntervalRef = useRef<number | null>(null);

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    };
  }, []);

  const startTest = () => {
    audioService.playClick();
    setGameState('countdown');
    setCountdown(3);
    setRoundTimes([]);
    setCurrentRound(1);
    setSavedResult(null);

    let count = 3;
    audioService.playCountdown(false);
    
    countdownIntervalRef.current = setInterval(() => {
      count -= 1;
      if (count > 0) {
        setCountdown(count);
        audioService.playCountdown(false);
      } else {
        if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
        audioService.playCountdown(true);
        startWaitingPhase();
      }
    }, 900);
  };

  const startWaitingPhase = () => {
    setGameState('waiting');
    // Random delay between 1500ms and 4200ms
    const randomDelay = Math.floor(Math.random() * 2700) + 1500;

    timerRef.current = setTimeout(() => {
      setGameState('ready');
      startTimeRef.current = performance.now();
      audioService.playBeep(880, 0.1);
    }, randomDelay);
  };

  const handlePointerDown = () => {
    if (gameState === 'waiting') {
      // Early click / false start
      if (timerRef.current) clearTimeout(timerRef.current);
      audioService.playError();
      setGameState('early_click');
    } else if (gameState === 'ready') {
      // Valid reaction!
      const endTime = performance.now();
      const reactionTime = Math.round(endTime - startTimeRef.current);
      audioService.playSuccess();
      setCurrentReactionMs(reactionTime);

      const newTimes = [...roundTimes, reactionTime];
      setRoundTimes(newTimes);

      if (currentRound < totalRounds) {
        setGameState('round_result');
      } else {
        finishGame(newTimes);
      }
    }
  };

  const nextRound = () => {
    audioService.playClick();
    setCurrentRound(prev => prev + 1);
    startWaitingPhase();
  };

  const retryAfterEarlyClick = () => {
    audioService.playClick();
    startWaitingPhase();
  };

  const finishGame = (times: number[]) => {
    const avgMs = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
    const bestMs = Math.min(...times);

    // Calculate score (0-100) based on reaction time
    // 150ms -> 100, 250ms -> 90, 350ms -> 75, 450ms -> 60, 600ms -> 40
    let score = Math.round(Math.max(20, Math.min(100, 100 - (avgMs - 160) * 0.18)));

    const result = storageService.saveResult({
      category: 'reaksiya',
      title: 'Tezkor Reaksiya Testi',
      score,
      rawScore: `${(avgMs / 1000).toFixed(3)} soniya`,
      durationSeconds: 15,
      accuracy: 100,
      details: {
        avgReactionMs: avgMs,
        bestReactionMs: bestMs,
        reactionTimeMs: bestMs,
        trials: times,
      },
    });

    setSavedResult(result);
    setGameState('final_result');
    achievementService.checkAfterTest(result);

    if (onComplete) {
      onComplete(result);
    }
  };

  const getRating = (ms: number) => {
    if (ms <= 200) return { label: 'Ajoyib (Super Refleks)', color: 'text-emerald-400', badgeBg: 'bg-emerald-500/20 border-emerald-400/40' };
    if (ms <= 300) return { label: 'Juda yaxshi', color: 'text-cyan-400', badgeBg: 'bg-cyan-500/20 border-cyan-400/40' };
    if (ms <= 400) return { label: 'Yaxshi', color: 'text-purple-400', badgeBg: 'bg-purple-500/20 border-purple-400/40' };
    if (ms <= 500) return { label: 'O‘rtacha', color: 'text-amber-400', badgeBg: 'bg-amber-500/20 border-amber-400/40' };
    return { label: 'Mashq qilish kerak', color: 'text-rose-400', badgeBg: 'bg-rose-500/20 border-rose-400/40' };
  };

  const avgResultMs = roundTimes.length ? Math.round(roundTimes.reduce((a, b) => a + b, 0) / roundTimes.length) : 0;
  const ratingInfo = getRating(avgResultMs);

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
          <Zap className="w-5 h-5 text-cyan-400" />
          <span className="text-sm font-bold text-white uppercase tracking-wider">
            Reaksiya Testi
          </span>
        </div>
      </div>

      {/* Main Game Surface */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-purple-500/25 min-h-[440px] flex flex-col items-center justify-center relative overflow-hidden text-center shadow-2xl">
        
        {/* State: Intro */}
        {gameState === 'intro' && (
          <div className="max-w-md space-y-6">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center glow-cyan">
              <Zap className="w-10 h-10 text-cyan-400" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Tezkor Reaksiya Sinovi
              </h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Ekran qizil rangdan <span className="text-emerald-400 font-bold">yashil rangga</span> o'zgarganda imkon qadar tez bosing yoki teging.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left p-4 rounded-2xl bg-slate-900/60 border border-purple-500/20 text-xs">
              <div>
                <span className="text-slate-400 block">Bosqichlar soni:</span>
                <span className="font-mono font-bold text-cyan-300">5 ta urinish</span>
              </div>
              <div>
                <span className="text-slate-400 block">Aniqlik:</span>
                <span className="font-mono font-bold text-purple-300">Millisoniya (ms)</span>
              </div>
            </div>

            <button
              onClick={startTest}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold text-lg shadow-lg glow-cyan flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Testni boshlash</span>
            </button>
          </div>
        )}

        {/* State: Countdown */}
        {gameState === 'countdown' && (
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-widest text-slate-400 font-semibold">
              Tayyorlaning...
            </p>
            <div className="text-8xl sm:text-9xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 to-purple-500 animate-pulse">
              {countdown}
            </div>
            <p className="text-xs text-slate-400">
              Diqqatingizni markazga qarating
            </p>
          </div>
        )}

        {/* State: Waiting (Red / Amber screen) */}
        {gameState === 'waiting' && (
          <div
            onPointerDown={handlePointerDown}
            className="w-full h-full min-h-[380px] rounded-2xl bg-rose-950/60 border-2 border-rose-500/50 flex flex-col items-center justify-center p-6 cursor-pointer select-none transition-all active:scale-[0.99]"
          >
            <div className="w-16 h-16 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center animate-ping mb-4">
              <div className="w-8 h-8 rounded-full bg-rose-500" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-rose-200">
              Kuting...
            </h3>
            <p className="text-xs text-rose-300/80 mt-2 font-medium">
              Yashil signal paydo bo'lishini kuting (erta bosmang!)
            </p>
            <div className="mt-6 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-mono">
              Urinish: {currentRound} / {totalRounds}
            </div>
          </div>
        )}

        {/* State: Ready (Bright Emerald Green screen) */}
        {gameState === 'ready' && (
          <div
            onPointerDown={handlePointerDown}
            className="w-full h-full min-h-[380px] rounded-2xl bg-emerald-500 border-4 border-emerald-300 flex flex-col items-center justify-center p-6 cursor-pointer select-none transition-all glow-emerald animate-pulse"
          >
            <h3 className="text-4xl sm:text-6xl font-black text-slate-950 uppercase tracking-wider">
              HOZIROQ BOSING!
            </h3>
            <p className="text-sm font-bold text-slate-900 mt-3">
              Tezkor bosing yoki teging!
            </p>
          </div>
        )}

        {/* State: Early Click Penalty */}
        {gameState === 'early_click' && (
          <div className="max-w-md space-y-5">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
              <AlertCircle className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-rose-300">
                Juda erta bosdingiz!
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Yashil rang paydo bo'lmasdan oldin bosish xato hisoblanadi.
              </p>
            </div>
            <button
              onClick={retryAfterEarlyClick}
              className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-lg transition-all"
            >
              Urinishni qayta boshlash
            </button>
          </div>
        )}

        {/* State: Round Result */}
        {gameState === 'round_result' && (
          <div className="max-w-md space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-mono text-slate-400 uppercase">
                {currentRound}-urinish natijasi:
              </span>
              <div className="text-4xl sm:text-5xl font-black font-mono text-cyan-300 mt-1">
                {currentReactionMs} <span className="text-xl">ms</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-mono">
                ({(currentReactionMs / 1000).toFixed(3)} soniya)
              </p>
            </div>

            <div className="flex items-center justify-center gap-2">
              <span className="text-xs text-slate-400">Baholash:</span>
              <span className={`text-xs font-bold ${getRating(currentReactionMs).color}`}>
                {getRating(currentReactionMs).label}
              </span>
            </div>

            <button
              onClick={nextRound}
              className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-lg transition-all"
            >
              Keyingi urinish ({currentRound + 1}/{totalRounds})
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
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Sinov yakunlandi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Reaksiya Tahlili
              </h2>
            </div>

            {/* Score Showcase */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-purple-500/30 space-y-4">
              <div>
                <span className="text-xs text-slate-400 block">O'rtacha reaksiya vaqtingiz:</span>
                <div className="text-4xl sm:text-5xl font-black font-mono text-cyan-300 mt-1">
                  {(avgResultMs / 1000).toFixed(3)} <span className="text-xl text-slate-400">soniya</span>
                </div>
                <div className="text-xs text-slate-400 font-mono mt-0.5">
                  ({avgResultMs} millisoniya)
                </div>
              </div>

              <div className={`inline-block px-4 py-1.5 rounded-full border text-xs font-bold ${ratingInfo.badgeBg} ${ratingInfo.color}`}>
                {ratingInfo.label}
              </div>

              {/* Trials breakdown */}
              <div className="pt-3 border-t border-purple-500/15">
                <span className="text-[11px] text-slate-400 block mb-2 font-semibold">
                  Barcha 5 ta urinishlar:
                </span>
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  {roundTimes.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 border border-purple-500/20 text-xs font-mono text-slate-200"
                    >
                      #{idx + 1}: <strong className="text-cyan-300">{t}ms</strong>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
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
