'use client';

import { useState, useEffect, useRef } from 'react';

export default function BuildTimer() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      const nextMode = !isBreak;
      setIsBreak(nextMode);
      setTimeLeft(nextMode ? 5 * 60 : 25 * 60);
      setIsActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft, isBreak]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    setTimeLeft(25 * 60);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-[#0D0D0D] border border-[#DCC9A9]/10 p-12 rounded-3xl text-center relative overflow-hidden group">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-0 w-full h-1 bg-[#B83A2D] opacity-20 group-hover:opacity-100 transition-opacity"></div>
      
      <span className="text-[10px] font-black uppercase tracking-[0.6em] text-[#B83A2D] mb-6 block">
        {isBreak ? 'RECOVERY MODE' : 'WAR MODE'}
      </span>

      <div className="font-headline text-8xl md:text-9xl font-black text-[#DCC9A9] tracking-tighter mb-12 tabular-nums">
        {formatTime(timeLeft)}
      </div>

      <div className="flex items-center justify-center gap-6">
        <button 
          onClick={toggleTimer}
          className={`px-12 py-4 rounded-lg font-headline font-black uppercase text-xs tracking-widest transition-all ${
            isActive 
              ? 'border border-[#DCC9A9]/20 text-[#DCC9A9] hover:bg-[#DCC9A9]/5' 
              : 'bg-[#B83A2D] text-white shadow-xl shadow-red-900/40 hover:scale-105'
          }`}
        >
          {isActive ? 'PAUSE SPRINT' : 'START SPRINT'}
        </button>
        
        <button 
          onClick={resetTimer}
          className="text-[#DCC9A9]/40 hover:text-[#DCC9A9] transition-colors"
        >
          <span className="material-symbols-outlined text-3xl">restart_alt</span>
        </button>
      </div>

      <p className="mt-8 text-[#DCC9A9]/30 text-[10px] uppercase font-bold tracking-[0.3em] font-body">
        {isBreak ? 'Rest your mind. The next build starts soon.' : 'Zero distractions. Pure execution.'}
      </p>
    </div>
  );
}
