'use client';

import { useState } from 'react';
import Link from 'next/link';
import BuildTimer from '../../components/BuildTimer';

export default function FocusHub() {
  const [focusMode, setFocusMode] = useState(false);

  return (
    <div className={`min-h-screen transition-all duration-1000 ${focusMode ? 'bg-[#050505]' : 'bg-[#0B0B0B]'} selection:bg-[#B83A2D] selection:text-white`}>
      {/* HUD ELEMENTS - Fade out in focus mode */}
      <nav className={`fixed top-0 w-full z-50 p-8 transition-opacity duration-700 ${focusMode ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-[#DCC9A9] font-headline font-black text-2xl tracking-tighter uppercase transition-colors hover:text-white">FounderFlow</Link>
          <div className="flex items-center gap-8">
            <Link href="/tools" className="text-[#DCC9A9]/40 text-[10px] font-black uppercase tracking-[0.4em] hover:text-[#DCC9A9] transition-all">Back to Tools</Link>
            <button 
               onClick={() => setFocusMode(true)}
               className="bg-[#B83A2D] text-white px-8 py-3 rounded-lg font-headline font-black uppercase text-xs tracking-widest hover:scale-95 transition-all"
            >
              Engage Focus State
            </button>
          </div>
        </div>
      </nav>

      <main className="flex flex-col items-center justify-center min-h-screen px-8 relative">
        {/* THE CORE ENGINE */}
        <div className={`max-w-4xl w-full transition-all duration-1000 transform ${focusMode ? 'scale-110' : 'scale-100'}`}>
          <BuildTimer />
          
          {/* SYSTEM STATUS - Focus Mode Specific */}
          <div className={`mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 transition-opacity duration-1000 ${focusMode ? 'opacity-100' : 'opacity-40'}`}>
             <div className="border border-[#DCC9A9]/10 p-8 rounded-2xl bg-white/[0.02] backdrop-blur-3xl">
                <div className="text-[10px] font-black text-[#B83A2D] tracking-widest uppercase mb-2">Shield / Opal</div>
                <div className="text-[#DCC9A9] font-headline font-bold uppercase tracking-tight">Focus Layer Active</div>
             </div>
             <div className={`border p-8 rounded-2xl transition-all duration-1000 ${focusMode ? 'border-[#B83A2D] bg-[#B83A2D]/5' : 'border-[#DCC9A9]/10 bg-white/[0.02]'}`}>
                <div className="text-[10px] font-black text-[#B83A2D] tracking-widest uppercase mb-2 font-mono">Process / Sprint</div>
                <div className="text-[#DCC9A9] font-headline font-bold uppercase tracking-tight">Active Execution</div>
             </div>
             <div className="border border-[#DCC9A9]/10 p-8 rounded-2xl bg-white/[0.02] backdrop-blur-3xl">
                <div className="text-[10px] font-black text-[#B83A2D] tracking-widest uppercase mb-2">Engine / Pomelli</div>
                <div className="text-[#DCC9A9] font-headline font-bold uppercase tracking-tight">Sprint Sync Ready</div>
             </div>
          </div>
        </div>

        {/* EXIT FOCUS MODE */}
        {focusMode && (
          <button 
            onClick={() => setFocusMode(false)}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 text-[#DCC9A9]/20 hover:text-[#DCC9A9] uppercase text-[10px] font-black tracking-[0.5em] transition-all"
          >
            Disengage Focus State [ESC]
          </button>
        )}
        
        {/* AMBIENT BACKGROUND TEXT */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden select-none z-[-1] opacity-[0.01]">
            <div className="absolute top-0 left-0 w-full text-[20vw] font-black text-[#DCC9A9] whitespace-nowrap leading-none tracking-tighter uppercase italic">
                FOUNDERFLOW. FOUNDERFLOW. FOUNDERFLOW.
            </div>
            <div className="absolute bottom-0 right-0 w-full text-[20vw] font-black text-[#DCC9A9] whitespace-nowrap leading-none tracking-tighter uppercase text-right italic">
                EXECUTE. SCALE. EXIT.
            </div>
        </div>
      </main>
    </div>
  );
}
