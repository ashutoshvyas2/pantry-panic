'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Plus, Minus, Volume2, CheckCircle2, Clock } from 'lucide-react';
import { soundManager } from '../utils/audio';
import confetti from 'canvas-confetti';

interface RescueTimerProps {
  initialMinutes: number;
  recipeTitle?: string;
  onComplete?: () => void;
}

export const RescueTimer: React.FC<RescueTimerProps> = ({
  initialMinutes = 10,
  recipeTitle,
  onComplete,
}) => {
  const [totalSeconds, setTotalSeconds] = useState(initialMinutes * 60);
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync with initialMinutes changes
  useEffect(() => {
    const sec = Math.max(60, initialMinutes * 60);
    setTotalSeconds(sec);
    setTimeLeft(sec);
    setIsRunning(false);
    setIsCompleted(false);
  }, [initialMinutes]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
        if (timeLeft <= 10 && timeLeft > 0) {
          soundManager.playTick();
        }
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      setIsCompleted(true);
      soundManager.playRescueSuccess();
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#22c55e', '#eab308', '#38bdf8', '#f43f5e'],
        });
      } catch {
        // Confetti fallback
      }
      onComplete?.();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isRunning, timeLeft, onComplete]);

  const toggleRunning = () => {
    soundManager.playTick();
    if (timeLeft === 0) {
      setTimeLeft(totalSeconds);
      setIsCompleted(false);
    }
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    soundManager.playTick();
    setIsRunning(false);
    setTimeLeft(totalSeconds);
    setIsCompleted(false);
  };

  const addMinute = () => {
    soundManager.playTick();
    setTimeLeft((prev) => prev + 60);
    setTotalSeconds((prev) => Math.max(prev, timeLeft + 60));
  };

  const subtractMinute = () => {
    soundManager.playTick();
    setTimeLeft((prev) => Math.max(30, prev - 60));
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progressPercent = Math.max(0, Math.min(100, ((totalSeconds - timeLeft) / totalSeconds) * 100));

  return (
    <div className="bg-graveyard-900 border border-slime-500/40 rounded-2xl p-5 shadow-xl relative overflow-hidden backdrop-blur-md">
      {/* Top Banner */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-slime-500/20 text-slime-400">
            <Clock className="w-4 h-4 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slime-400">
              10-Minute Rescue Timer
            </h3>
            {recipeTitle && (
              <p className="text-xs text-slate-300 font-medium truncate max-w-[220px] sm:max-w-xs">
                {recipeTitle}
              </p>
            )}
          </div>
        </div>

        {isCompleted && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slime-500 text-graveyard-950 animate-bounce">
            <CheckCircle2 className="w-3.5 h-3.5" /> RESCUED!
          </span>
        )}
      </div>

      {/* Digital Countdown Display */}
      <div className="text-center my-3 py-2 bg-graveyard-950/80 rounded-xl border border-graveyard-800">
        <div className="font-mono text-4xl sm:text-5xl font-black tracking-widest text-white drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
        <div className="text-[11px] text-slate-400 mt-1">
          {isRunning ? (
            <span className="text-slime-400 flex items-center justify-center gap-1.5 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-slime-400 animate-ping" />
              Sautéing against the clock!
            </span>
          ) : isCompleted ? (
            <span className="text-slime-300 font-semibold">
              Mission accomplished! Landfill defeated.
            </span>
          ) : (
            <span>Ready to cook before the spinach becomes sentient</span>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-graveyard-950 h-2 rounded-full overflow-hidden border border-graveyard-800 mb-4">
        <div
          className="h-full bg-gradient-to-r from-slime-500 to-emerald-400 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Action Controls */}
      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={subtractMinute}
          disabled={timeLeft <= 60}
          className="p-2 rounded-xl bg-graveyard-800 hover:bg-graveyard-700 disabled:opacity-40 text-slate-300 transition-colors"
          title="Subtract 1 minute"
        >
          <Minus className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={toggleRunning}
          className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-md ${
            isRunning
              ? 'bg-amber-500 hover:bg-amber-400 text-graveyard-950'
              : 'bg-slime-500 hover:bg-slime-400 text-graveyard-950 slime-glow'
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="w-4 h-4 fill-current" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>{timeLeft === 0 ? 'Restart' : 'Start Timer'}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={addMinute}
          className="p-2 rounded-xl bg-graveyard-800 hover:bg-graveyard-700 text-slate-300 transition-colors"
          title="Add 1 minute"
        >
          <Plus className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="p-2 rounded-xl bg-graveyard-800 hover:bg-graveyard-700 text-slate-400 hover:text-white transition-colors"
          title="Reset timer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
