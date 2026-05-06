'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function StudyClock() {
  const t = useTranslations('StudyClock');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isWork, setIsWork] = useState(true);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setTimeLeft(isWork ? 25 * 60 : 5 * 60);
  }, [isWork]);

  useEffect(() => {
    let interval: NodeJS.Timeout | any;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      const nextMode = !isWork;
      setIsWork(nextMode);
      setTimeLeft(nextMode ? 25 * 60 : 5 * 60);
      setIsActive(false);
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, isWork]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const total = isWork ? 25 * 60 : 5 * 60;
  const percentage = (timeLeft / total) * 100;
  const circumference = 2 * Math.PI * 120;

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800">
      <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-slate-100">
        {isWork ? t('work') : t('break')}
      </h2>
      
      <div className="relative w-64 h-64 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-slate-100 dark:text-slate-800"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (circumference * percentage) / 100}
            className="text-primary transition-all duration-1000 ease-linear"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-5xl font-mono font-bold text-slate-800 dark:text-slate-100">
          {formatTime(timeLeft)}
        </span>
      </div>

      <div className="flex gap-4 mt-8">
        <button
          onClick={toggleTimer}
          className="p-4 bg-primary text-white rounded-full hover:bg-blue-600 transition-colors shadow-lg"
          aria-label={isActive ? t('pause') : t('start')}
        >
          {isActive ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button
          onClick={resetTimer}
          className="p-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shadow-md"
          aria-label={t('reset')}
        >
          <RotateCcw size={24} />
        </button>
      </div>
    </div>
  );
}
