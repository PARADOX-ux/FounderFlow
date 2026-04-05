'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ShapeGrid from '../../components/ShapeGrid';

export default function AgencyLearnPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reveal-up', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-[#0B0B0B] min-h-screen text-[#DCC9A9] selection:bg-[#B83A2D] selection:text-white overflow-x-hidden">
      {/* Background Grid */}
      <div className="fixed inset-0 z-0 opacity-15 pointer-events-none">
        <ShapeGrid 
          direction="diagonal" 
          speed={0.1} 
          squareSize={60} 
          borderColor="rgba(220, 201, 169, 0.05)" 
        />
      </div>

       {/* TopNavBar - SYNCED WITH HOME */}
       <nav className="fixed top-0 w-full z-50 bg-[#0B0B0B]/80 backdrop-blur-xl border-b border-[#DCC9A9]/5">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
          <div className="text-2xl font-black tracking-tighter text-[#DCC9A9] uppercase font-headline">
             <Link href="/">FounderFlow</Link>
          </div>
          <div className="hidden md:flex items-center space-x-8 font-['Space_Grotesk'] font-bold tracking-tight text-[10px] uppercase tracking-widest">
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/">Home</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/learn">Learn</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/tools">Tools</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/community">Community</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/about">About</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/audit">Audit</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="inline-block px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#DCC9A9] hover:bg-[#2A2A2A] transition-all duration-300">Login</Link>
            <Link href="/audit" className="inline-block bg-[#B83A2D] text-white px-6 py-2 rounded-lg font-bold uppercase tracking-widest text-xs hover:scale-95 transition-transform duration-100 ease-out">Book Audit</Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-48 pb-32 px-8 max-w-7xl mx-auto">
        {/* HERO - NO BLANK SPACE */}
        <section className="mb-40 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[#B83A2D] font-black text-[10px] uppercase tracking-[0.6em] mb-6 block reveal-up">THE_EXECUTION_PROTOCOL.sh</span>
            <h1 className="font-headline text-8xl md:text-9xl font-black tracking-tighter leading-[0.8] uppercase mb-12 reveal-up">
              GROWTH<br /><span className="text-white/20 italic italic">SYSTEMS.</span>
            </h1>
            <p className="max-w-xl text-[#DCC9A9]/50 text-base leading-relaxed reveal-up italic">
              We eliminate the guesswork in building a business. FounderFlow is a high-performance agency hub that architects the workflows, the acquisition, and the technical infrastructure founders need to achieve absolute sovereignty.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 reveal-up">
              <div className="bg-white/5 p-8 border border-white/5 rounded-2xl h-48 flex flex-col justify-end">
                 <span className="text-3xl font-black mb-2">$10K+</span>
                 <p className="text-[10px] uppercase font-bold tracking-widest text-[#DCC9A9]/40">Min Deal Size</p>
              </div>
              <div className="bg-[#B83A2D]/10 p-8 border border-[#B83A2D]/20 rounded-2xl h-48 flex flex-col justify-end">
                 <span className="text-3xl font-black mb-2">80/20</span>
                 <p className="text-[10px] uppercase font-bold tracking-widest text-[#DCC9A9]/40">The Work Protocol</p>
              </div>
              <div className="bg-white/5 p-8 border border-white/5 rounded-2xl h-48 flex flex-col justify-end">
                 <span className="text-3xl font-black mb-2">ZERO</span>
                 <p className="text-[10px] uppercase font-bold tracking-widest text-[#DCC9A9]/40">Friction Models</p>
              </div>
              <div className="bg-white/5 p-8 border border-white/5 rounded-2xl h-48 flex flex-col justify-end">
                 <span className="text-3xl font-black mb-2">V1.0</span>
                 <p className="text-[10px] uppercase font-bold tracking-widest text-[#DCC9A9]/40">System Status</p>
              </div>
          </div>
        </section>

        {/* SECTION: HOW WE HELP PEOPLE GROW */}
        <section className="mb-48">
          <div className="mb-20">
             <h2 className="font-headline text-4xl font-black tracking-tighter mb-4 reveal-up italic">HOW WE HELP YOU GROW</h2>
             <div className="w-24 h-1 bg-[#B83A2D] reveal-up"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             {[
               { title: 'The Acquisition Engine', icon: 'hub', desc: 'We build the outbound systems that find $5k-$20k clients while you sleep. No cold calling. Just automated architectural reach.' },
               { title: 'Workflow Orchestration', icon: 'architecture', desc: 'Turning your internal grunt work into a series of automated scripts and AI agents. We build the "Invisible Employee".' },
               { title: 'Visual Authority', icon: 'auto_awesome', desc: 'Museum-grade UI/UX that proves you are elite. Our agency designs the aesthetic environment that commands premium fees.' }
             ].map((cell, i) => (
                <div key={i} className="reveal-up space-y-6 group">
                   <div className="w-16 h-16 bg-white/[0.03] rounded-xl flex items-center justify-center border border-white/[0.05] group-hover:bg-[#B83A2D]/20 transition-colors">
                      <span className="material-symbols-outlined text-3xl opacity-40 group-hover:opacity-100">{cell.icon}</span>
                   </div>
                   <h3 className="font-headline text-2xl font-bold tracking-tight">{cell.title}</h3>
                   <p className="text-[#DCC9A9]/40 text-sm leading-relaxed italic">{cell.desc}</p>
                </div>
             ))}
          </div>
        </section>

        {/* SECTION: THE 80/20 SPLIT PROTOCOL */}
        <section className="mb-48 p-16 bg-white/[0.02] border border-white/[0.05] rounded-[3rem] reveal-up">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
              <div className="space-y-8">
                 <span className="text-[#B83A2D] font-black text-[10px] uppercase tracking-[0.6em] block">80% AGENCY — THE EXECUTION WING</span>
                 <h2 className="font-headline text-5xl font-black tracking-tighter uppercase leading-none">AGENCY-GRADE<br /><span className="text-white/20">SCALING.</span></h2>
                 <p className="text-[#DCC9A9]/60 leading-relaxed italic">
                    We build high-converting websites, architect complex AI workflows, and deploy the marketing engines that scale your business in the modern era. We don't just teach the system—we own the build and handover a fully operational machine.
                 </p>
                 <Link href="/audit" className="bg-[#B83A2D] text-white px-10 py-4 rounded-xl font-headline font-black uppercase text-xs tracking-widest hover:scale-95 transition-all inline-block mt-4">Book An Audit</Link>
              </div>
              <div className="space-y-8 border-l border-white/5 pl-12 opacity-40 hover:opacity-100 transition-opacity">
                 <span className="text-[#DCC9A9]/20 font-black text-[10px] uppercase tracking-[0.6em] block">20% LEARN — THE MASTERY VAULT</span>
                 <h2 className="font-headline text-5xl font-black tracking-tighter uppercase leading-none text-white/10">FINANCIAL<br />SOVEREIGNTY.</h2>
                 <p className="text-[#DCC9A9]/20 leading-relaxed italic">
                    Once the engine is built, you must know how to fly it. Our mastery modules provide the strategic intelligence—from fiscal management to leadership protocol—required to stay independent.
                 </p>
                 <Link href="/login" className="text-[#DCC9A9]/40 font-headline font-black uppercase text-xs tracking-widest border-b border-[#DCC9A9]/20 pb-2 hover:text-[#B83A2D] hover:border-[#B83A2D] transition-all">Enter Vault</Link>
              </div>
           </div>
        </section>

        {/* SECTION: PROBLEM VS SOLUTION (FILLED SPACE) */}
        <section className="mb-32">
           <div className="mb-16">
              <h2 className="font-headline text-4xl font-black tracking-tighter mb-4 reveal-up italic uppercase">Solving the Founder Paradox</h2>
              <div className="w-24 h-1 bg-[#B83A2D] reveal-up"></div>
           </div>

           <div className="space-y-4">
              {[
                { prob: 'Stagnant Acquisition', sol: 'Automated Hub & Outbound Engine' },
                { prob: 'Internal Chaos', sol: 'Centralized Architecture & Scripts' },
                { prob: 'Technical Debt', sol: 'Premium Next.js Infrastructure' },
                { prob: 'Founder Fatigue', sol: '80/20 Protocol Handover' },
              ].map((row, i) => (
                 <div key={i} className="flex flex-col md:flex-row justify-between items-center py-10 border-b border-white/5 reveal-up group hover:bg-white/[0.01] px-6 transition-colors">
                    <span className="text-sm font-bold text-[#DCC9A9]/40 uppercase tracking-widest">Problem: {row.prob}</span>
                    <span className="material-symbols-outlined text-[#B83A2D] opacity-20 hidden md:block">arrow_forward</span>
                    <span className="font-headline text-2xl font-black uppercase tracking-tighter text-[#DCC9A9] group-hover:text-white transition-colors">Solution: {row.sol}</span>
                 </div>
              ))}
           </div>
        </section>
      </main>

      <footer className="border-t border-[#DCC9A9]/5 py-24 px-8 bg-[#080808]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
           <div className="space-y-4">
              <h3 className="text-2xl font-black uppercase tracking-tighter text-[#DCC9A9] font-headline">FounderFlow</h3>
              <p className="text-[#DCC9A9]/20 text-[10px] uppercase font-bold tracking-[0.8em]">Independent Agency Ecosystem</p>
           </div>
           <div className="flex gap-12 font-headline font-bold uppercase text-[10px] tracking-widest text-[#DCC9A9]/40">
              <Link href="/" className="hover:text-[#B83A2D]">Home</Link>
              <Link href="/learn" className="hover:text-[#B83A2D]">Execution</Link>
              <Link href="/tools" className="hover:text-[#B83A2D]">Tools</Link>
              <Link href="/community" className="hover:text-[#B83A2D]">Network</Link>
              <Link href="/about" className="hover:text-[#B83A2D]">About</Link>
           </div>
        </div>
      </footer>
    </div>
  );
}
