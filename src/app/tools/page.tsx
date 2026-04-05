'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import BuildTimer from '../../components/BuildTimer';

export default function ToolsHub() {
  const container = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tool-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={container}>
      <nav className="fixed top-0 w-full z-50 bg-[#0B0B0B]/80 backdrop-blur-xl">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
          <div className="text-2xl font-black tracking-tighter text-[#DCC9A9] uppercase font-headline">
             <Link href="/">FounderFlow</Link>
          </div>
          <div className="hidden md:flex items-center space-x-8 font-['Space_Grotesk'] font-bold tracking-tight text-[10px] uppercase tracking-widest">
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/">Home</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/learn">Learn</Link>
            <Link className="text-[#DCC9A9] border-b-2 border-[#B83A2D] pb-1" href="/tools">Tools</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/community">Community</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/about">About</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/audit">Audit</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="inline-block px-5 py-2 text-sm font-bold uppercase tracking-widest text-[#DCC9A9] hover:bg-[#2A2A2A] transition-all duration-300">Login</Link>
            <Link href="/manifesto" className="inline-block bg-[#B83A2D] text-white px-6 py-2 rounded-lg font-bold uppercase tracking-widest text-sm hover:scale-95 transition-transform duration-100 ease-out">The Manifesto</Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-8 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="max-w-2xl">
              <span className="text-primary-container font-label text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Build Tools</span>
              <h1 className="font-headline text-6xl md:text-8xl font-black tracking-tighter text-tertiary uppercase leading-none mb-8">
                BUILD AND <span className="text-[#B83A2D]">SCALE.</span>
              </h1>
              <p className="font-body text-xl text-[#DCC9A9]/60 max-w-2xl leading-relaxed">
                Precision instruments designed to help you build and automate. We share the practical tools you need to build your own agency and community.
              </p>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-high/50 p-6 rounded-2xl border border-tertiary/10">
              <div className="w-12 h-12 bg-primary-container/20 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined pointer-events-none text-primary-container">check_circle</span>
              </div>
              <div>
                <div className="text-[10px] font-bold text-[#DCC9A9]/40 uppercase tracking-widest">Status</div>
                <div className="text-tertiary font-headline font-bold">READY</div>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Tool 1 */}
            <div className="bg-surface-container-low border border-tertiary/10 p-10 hover:border-primary-container transition-all group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary-container opacity-20 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start mb-12">
                <div className="w-16 h-16 bg-surface-container-high rounded-xl flex items-center justify-center border border-tertiary/5 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined pointer-events-none text-primary-container text-3xl">calculate</span>
                </div>
                <span className="font-mono text-xs text-[#DCC9A9]/20 group-hover:text-primary-container transition-colors tracking-tighter">EXE_01</span>
              </div>
              <h3 className="font-headline font-bold text-3xl text-[#DCC9A9] uppercase mb-4 tracking-tighter">Budget Calculator</h3>
              <p className="text-[#DCC9A9]/50 font-body text-sm leading-relaxed mb-12">Optimize your finances for maximum building speed. Every rupee saved is a step toward freedom.</p>
              <Link href="/budget-calculator" className="inline-block py-4 px-8 bg-tertiary text-surface font-headline font-black uppercase text-xs tracking-widest hover:bg-[#B83A2D] hover:text-white transition-all shadow-xl shadow-black/30">Use Tool</Link>
            </div>

            {/* Tool 2 */}
            <div className="bg-surface-container-low border border-tertiary/10 p-10 hover:border-primary-container transition-all group relative overflow-hidden md:translate-y-8">
              <div className="absolute top-0 left-0 w-2 h-full bg-secondary opacity-20 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start mb-12">
                <div className="w-16 h-16 bg-surface-container-high rounded-xl flex items-center justify-center border border-tertiary/5 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined pointer-events-none text-secondary text-3xl">smart_toy</span>
                </div>
                <span className="font-mono text-xs text-[#DCC9A9]/20 group-hover:text-secondary transition-colors tracking-tighter">EXE_02</span>
              </div>
              <h3 className="font-headline font-bold text-3xl text-[#DCC9A9] uppercase mb-4 tracking-tighter">Automation Engine</h3>
              <p className="text-[#DCC9A9]/50 font-body text-sm leading-relaxed mb-12">Leverage AI to grow 10x faster. Automate your client acquisition and repetitive tasks to focus on scaling.</p>
              <Link href="/login" className="inline-block py-4 px-8 bg-tertiary text-surface font-headline font-black uppercase text-xs tracking-widest hover:bg-[#B83A2D] hover:text-white transition-all shadow-xl shadow-black/30">Use Tool</Link>
            </div>

            {/* Tool 3 */}
            <div className="bg-surface-container-low border border-tertiary/10 p-10 hover:border-primary-container transition-all group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary-container opacity-20 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start mb-12">
                <div className="w-16 h-16 bg-surface-container-high rounded-xl flex items-center justify-center border border-tertiary/5 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined pointer-events-none text-primary-container text-3xl">groups_3</span>
                </div>
                <span className="font-mono text-xs text-[#DCC9A9]/20 group-hover:text-primary-container transition-colors tracking-tighter">EXE_03</span>
              </div>
              <h3 className="font-headline font-bold text-3xl text-[#DCC9A9] uppercase mb-4 tracking-tighter">Agency Guide</h3>
              <p className="text-[#DCC9A9]/50 font-body text-sm leading-relaxed mb-12">The blueprint to building your own community-driven agency. Find clients and ship projects with precision.</p>
              <Link href="/login" className="inline-block py-4 px-8 bg-tertiary text-surface font-headline font-black uppercase text-xs tracking-widest hover:bg-[#B83A2D] hover:text-white transition-all shadow-xl shadow-black/30">View Guide</Link>
            </div>
          </div>

          <div className="mt-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div className="space-y-12">
                <div className="space-y-4">
                  <span className="text-[#B83A2D] font-black text-xs tracking-[0.4em] uppercase font-headline">THE FOCUS PROTOCOL</span>
                  <h2 className="text-[#DCC9A9] font-headline text-5xl font-black uppercase tracking-tighter leading-tight">Master Your <br />Execution Speed.</h2>
                </div>
                
                <div className="space-y-8">
                   <div className="flex gap-6 items-start">
                      <div className="w-12 h-12 rounded-full border border-[#DCC9A9]/20 flex items-center justify-center shrink-0">
                         <span className="text-[#B83A2D] font-black text-xs">01</span>
                      </div>
                      <div>
                         <h4 className="text-[#DCC9A9] font-headline font-bold text-xl uppercase tracking-tight mb-2">Hard-Block with Opal</h4>
                         <p className="text-[#DCC9A9]/40 text-sm leading-relaxed max-w-md italic">Kill the dopamine loop. Use Opal to hard-block Instagram, Twitter, and TikTok during your 25-minute sprints. No exceptions.</p>
                      </div>
                   </div>

                   <div className="flex gap-6 items-start">
                      <div className="w-12 h-12 rounded-full border border-[#DCC9A9]/20 flex items-center justify-center shrink-0">
                         <span className="text-[#B83A2D] font-black text-xs">02</span>
                      </div>
                      <div>
                         <h4 className="text-[#DCC9A9] font-headline font-bold text-xl uppercase tracking-tight mb-2">Workflow with Pomelli</h4>
                         <p className="text-[#DCC9A9]/40 text-sm leading-relaxed max-w-md italic">Map your Todoist tasks to Pomelli. Every sprint is a specific task. Ship one thing every 25 minutes. Build, Scale, Exit.</p>
                      </div>
                   </div>
                </div>
             </div>
             
             <div className="reveal">
                <BuildTimer />
             </div>
          </div>

          {/* Coming Soon Section */}
          <div className="mt-24 p-12 bg-surface-container-lowest border border-dashed border-tertiary/20 rounded-3xl text-center">
            <h4 className="font-headline font-bold text-2xl text-[#DCC9A9]/50 uppercase tracking-widest mb-4">More Tools Coming Soon</h4>
            <div className="flex flex-wrap justify-center gap-6 opacity-40">
              <span className="bg-surface-container-low px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">Tax Strategy</span>
              <span className="bg-surface-container-low px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">Business Audit</span>
              <span className="bg-surface-container-low px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">Income Strategy</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-[#DCC9A9]/10 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="text-lg font-bold text-[#DCC9A9] font-headline uppercase tracking-tighter">FounderFlow</div>
            <p className="font-['Manrope'] text-[10px] uppercase tracking-widest text-[#DCC9A9]/40">
              © 2024 FOUNDERFLOW. ALL RIGHTS RESERVED.
            </p>
          </div>
          <div className="flex gap-8">
            <a className="font-['Manrope'] text-xs uppercase tracking-widest text-[#DCC9A9]/40 hover:text-[#B83A2D] transition-colors" href="#">Terms</a>
            <a className="font-['Manrope'] text-xs uppercase tracking-widest text-[#DCC9A9]/40 hover:text-[#B83A2D] transition-colors" href="#">Privacy</a>
            <a className="font-['Manrope'] text-xs uppercase tracking-widest text-[#DCC9A9]/40 hover:text-[#B83A2D] transition-colors" href="#">Twitter</a>
            <a className="font-['Manrope'] text-xs uppercase tracking-widest text-[#DCC9A9]/40 hover:text-[#B83A2D] transition-colors" href="#">Discord</a>
            <a className="font-['Manrope'] text-xs uppercase tracking-widest text-[#DCC9A9]/40 hover:text-[#B83A2D] transition-colors" href="#">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
