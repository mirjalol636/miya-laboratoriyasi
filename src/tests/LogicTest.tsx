import React, { useState } from 'react';
import { HelpCircle, Play, RotateCcw, Award, ArrowLeft, CheckCircle2, XCircle, ChevronRight, Info } from 'lucide-react';
import { audioService } from '../services/audioService';
import { storageService } from '../services/storageService';
import { achievementService } from '../services/achievementService';
import { logicQuestionsDb, LogicQuestion } from '../data/logicQuestions';
import { TestResult } from '../types';

type GameState = 'intro' | 'answering' | 'explained' | 'final_result';

interface LogicTestProps {
  onBack: () => void;
  onComplete?: (result: TestResult) => void;
}

export const LogicTest: React.FC<LogicTestProps> = ({ onBack, onComplete }) => {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [questions, setQuestions] = useState<LogicQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [savedResult, setSavedResult] = useState<TestResult | null>(null);

  const startTest = () => {
    audioService.playClick();
    // Pick 6 varied questions from DB
    const shuffled = [...logicQuestionsDb].sort(() => 0.5 - Math.random()).slice(0, 6);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setSavedResult(null);
    setGameState('answering');
  };

  const currentQ = questions[currentIndex] || questions[0];

  const handleSelectOption = (idx: number) => {
    if (gameState !== 'answering') return;
    setSelectedOption(idx);

    const isCorrect = idx === currentQ.correctIndex;
    if (isCorrect) {
      audioService.playSuccess();
      setCorrectCount(prev => prev + 1);
    } else {
      audioService.playError();
    }

    setGameState('explained');
  };

  const handleNextQuestion = () => {
    audioService.playClick();
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setGameState('answering');
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    const accuracy = Math.round((correctCount / questions.length) * 100);
    const score = accuracy;

    const result = storageService.saveResult({
      category: 'mantiq',
      title: 'Matematik va Mantiqiy Fikrlash Testi',
      score,
      rawScore: `${correctCount}/${questions.length} to'g'ri`,
      durationSeconds: 45,
      accuracy,
      details: {
        totalQuestions: questions.length,
        correctAnswers: correctCount,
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
          <HelpCircle className="w-5 h-5 text-blue-400" />
          <span className="text-sm font-bold text-white uppercase tracking-wider">
            Mantiq Testi
          </span>
        </div>
      </div>

      {/* Main Container */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-purple-500/25 min-h-[460px] flex flex-col items-center justify-center relative overflow-hidden text-center shadow-2xl">

        {/* State: Intro */}
        {gameState === 'intro' && (
          <div className="max-w-md space-y-6">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center glow-cyan">
              <HelpCircle className="w-10 h-10 text-blue-400" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Mantiqiy Qonuniyatlar Sinovi
              </h2>
              <p className="text-sm text-slate-300 mt-2">
                Sonlar, matritsalar va sillogizmlardagi matematik qonuniyatlarni toping. Har bir javobdan so'ng ilmiy mantiqiy tushuntirish beriladi.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left p-4 rounded-2xl bg-slate-900/60 border border-purple-500/20 text-xs">
              <div>
                <span className="text-slate-400 block">Savollar soni:</span>
                <span className="font-mono font-bold text-blue-300">6 ta vazifa</span>
              </div>
              <div>
                <span className="text-slate-400 block">Tahlil:</span>
                <span className="font-mono font-bold text-purple-300">Batafsil tushuntirish</span>
              </div>
            </div>

            <button
              onClick={startTest}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-lg shadow-lg glow-cyan flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Testni boshlash</span>
            </button>
          </div>
        )}

        {/* State: Answering or Explained */}
        {(gameState === 'answering' || gameState === 'explained') && currentQ && (
          <div className="max-w-xl space-y-6 w-full text-left">
            {/* Progress Header */}
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Savol: <strong className="text-purple-300">{currentIndex + 1} / {questions.length}</strong></span>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-mono capitalize">
                {currentQ.difficulty}
              </span>
            </div>

            {/* Question Text */}
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-purple-500/30">
              <h3 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
                {currentQ.question}
              </h3>
            </div>

            {/* 4 Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQ.options.map((opt, idx) => {
                let btnStyle = 'bg-slate-800/80 hover:bg-slate-700/80 border-purple-500/20 text-slate-200';

                if (gameState === 'explained') {
                  if (idx === currentQ.correctIndex) {
                    btnStyle = 'bg-emerald-500/30 border-emerald-400 text-white font-bold glow-emerald';
                  } else if (idx === selectedOption) {
                    btnStyle = 'bg-rose-500/30 border-rose-400 text-white font-bold';
                  } else {
                    btnStyle = 'bg-slate-900/40 border-slate-800 text-slate-500 opacity-50';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    disabled={gameState === 'explained'}
                    className={`p-4 rounded-xl border flex items-center justify-between text-left transition-all duration-200 ${btnStyle}`}
                  >
                    <span className="text-sm font-semibold">{opt}</span>
                    {gameState === 'explained' && idx === currentQ.correctIndex && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    )}
                    {gameState === 'explained' && idx === selectedOption && idx !== currentQ.correctIndex && (
                      <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation box */}
            {gameState === 'explained' && (
              <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 space-y-2 animate-in fade-in">
                <div className="flex items-center gap-1.5 text-xs font-bold text-purple-300">
                  <Info className="w-4 h-4 text-cyan-400" />
                  <span>Mantiqiy Tushuntirish:</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentQ.explanation}
                </p>
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleNextQuestion}
                    className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
                  >
                    <span>{currentIndex + 1 < questions.length ? 'Keyingi savol' : 'Natijani ko\'rish'}</span>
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
            <div className="w-20 h-20 mx-auto rounded-3xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center glow-cyan">
              <Award className="w-10 h-10 text-blue-300" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                Sinov yakunlandi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Mantiqiy Fikrlash Tahlili
              </h2>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-purple-500/30 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-xl bg-slate-800/60 border border-purple-500/20">
                  <span className="text-xs text-slate-400 block">Umumiy ball:</span>
                  <span className="text-3xl font-black font-mono text-blue-300 mt-1 block">
                    {savedResult.score}/100
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/60 border border-purple-500/20">
                  <span className="text-xs text-slate-400 block">To'g'ri javoblar:</span>
                  <span className="text-3xl font-black font-mono text-cyan-300 mt-1 block">
                    {correctCount}/{questions.length}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 text-center">
                {savedResult.score >= 80
                  ? 'Ajoyib natija! Sizning mantiqiy-analitik fikrlash qobiliyatingiz yuqori darajada.'
                  : 'Yaxshi urinish! Muntazam mantiqiy masalalar yechish orqali natijani yanada oshirishingiz mumkin.'}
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
