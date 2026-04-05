'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import RotatingText from '../components/RotatingText';

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const ctx = gsap.context(() => {
      gsap.from('.reveal-up', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power4.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  if (!mounted) return <div className="bg-[#0B0B0B] min-h-screen text-[#DCC9A9]" />;

  return (
    <div ref={containerRef} className="bg-[#0B0B0B] min-h-screen text-[#DCC9A9] selection:bg-[#B83A2D] selection:text-white overflow-x-hidden">
      {/* TopNavBar - SYNCED ORIGINAL STYLE */}
      <nav className="fixed top-0 w-full z-50 bg-[#0B0B0B]/80 backdrop-blur-xl border-b border-[#DCC9A9]/5">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
          <div className="text-2xl font-black tracking-tighter text-[#DCC9A9] uppercase font-headline">
             <Link href="/">FounderFlow</Link>
          </div>
          <div className="hidden md:flex items-center space-x-8 font-['Space_Grotesk'] font-bold tracking-tight text-[10px] uppercase tracking-widest text-[#DCC9A9]/60">
            <Link className="text-[#DCC9A9] border-b-2 border-[#B83A2D] pb-1" href="/">Home</Link>
            <Link className="hover:text-[#DCC9A9] transition-colors" href="/learn">Learn</Link>
            <Link className="hover:text-[#DCC9A9] transition-colors" href="/tools">Tools</Link>
            <Link className="hover:text-[#DCC9A9] transition-colors" href="/community">Community</Link>
            <Link className="hover:text-[#DCC9A9] transition-colors" href="/about">About</Link>
            <Link className="hover:text-[#DCC9A9] transition-colors" href="/audit">Audit</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#DCC9A9] hover:bg-[#2A2A2A] transition-all">Login</Link>
            <Link href="/audit" className="bg-[#B83A2D] text-white px-6 py-2 rounded-lg font-bold uppercase tracking-widest text-xs hover:scale-95 transition-transform duration-100 ease-out">Book Audit</Link>
          </div>
        </div>
      </nav>

      <main className="relative pt-40 pb-20 px-8 max-w-7xl mx-auto">
        {/* COMPRESSED HERO SECTION */}
        <header className="mb-24 text-center">
           <span className="text-[#B83A2D] font-black text-[10px] uppercase tracking-[0.6em] mb-4 block reveal-up">EST. MMXXIV // AGENCY_PROTOCOL</span>
           <h1 className="font-headline text-[13vw] md:text-[11vw] font-black tracking-tighter leading-[0.8] text-[#DCC9A9] uppercase mb-12 flex flex-col items-center">
             <span className="reveal-up italic">BUILD.</span>
             <span className="reveal-up text-white/10 italic">SCALE.</span>
             <span className="reveal-up flex justify-center w-full">
                <RotatingText
                   texts={['EXIT.', 'SOVEREIGN.', 'LEGACY.']}
                   mainClassName="px-2 overflow-hidden italic justify-center text-center"
                   staggerFrom={"last"}
                   initial={{ y: "100%", opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   exit={{ y: "-120%", opacity: 0 }}
                   staggerDuration={0.025}
                   splitLevelClassName="overflow-hidden"
                   transition={{ type: "spring", damping: 30, stiffness: 400 }}
                   rotationInterval={2500}
                />
             </span>
           </h1>
           <div className="max-w-2xl mx-auto reveal-up">
              <p className="text-[#DCC9A9]/50 text-base leading-relaxed italic mb-10">
                 FounderFlow is the only system you need to architect high-performance agency systems, allowing independent founders to scale without a board of directors.
              </p>
              <Link href="/audit" className="bg-[#B83A2D] text-white px-10 py-5 rounded-2xl font-headline font-black uppercase text-xs tracking-[0.2em] hover:scale-95 transition-all inline-block shadow-[0_10px_30px_rgba(184,58,45,0.15)]">
                 Start Building Today
              </Link>
           </div>
        </header>

        {/* SECTION: THE_MISSION (EXACT ORIGINAL NARRATIVE) */}
        <section className="mb-24 border-t border-white/5 pt-16">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 reveal-up">
              <h2 className="font-headline text-4xl font-black uppercase tracking-tighter text-[#DCC9A9]">THE <span className="text-white/20 italic">MISSION.</span></h2>
              <p className="text-lg text-[#DCC9A9]/60 leading-relaxed italic">
                 Escaping the 9-5 matrix isn’t enough. You need systems. You need a stack. You need a protocol that works whether you are in the room or not. FounderFlow isn't just about build; it is about absolute sovereignty through execution.
              </p>
           </div>
        </section>

        {/* SECTION: THE_STACK (EXACT ORIGINAL NARRATIVE) */}
        <section className="mb-24">
           <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4 reveal-up">
              <h2 className="font-headline text-5xl font-black uppercase tracking-tighter italic text-white/10">THE_STACK.</h2>
              <p className="max-w-xs text-[#DCC9A9]/40 text-[10px] italic uppercase tracking-[0.4em]">Integrated Execution Layer</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-1 reveal-up border border-white/5 bg-white/5">
              {[
                { title: 'Architecture.', desc: 'High-fidelity systems for your agency\'s core fulfillment.' },
                { title: 'Execution.', desc: 'Continuous scaling protocols that eliminate found bottlenecks.' },
                { title: 'Sovereignty.', desc: 'Building systems that permit a high-status exit strategy.' }
              ].map((card, i) => (
                <div key={i} className="bg-[#0B0B0B] p-12 hover:bg-white/[0.02] transition-all">
                   <h3 className="font-headline text-xl font-black uppercase mb-4">{card.title}</h3>
                   <p className="text-[#DCC9A9]/40 text-xs italic">{card.desc}</p>
                </div>
              ))}
           </div>
        </section>

        {/* SECTION: THE_PROTOCOL (EXACT ORIGINAL NARRATIVE) */}
        <section className="mb-24 border-b border-white/5 pb-16 reveal-up">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="space-y-4">
                 <h2 className="font-headline text-4xl font-black uppercase tracking-tighter">THE <span className="text-[#B83A2D] italic">PROTOCOL.</span></h2>
                 <div className="text-[10px] font-black uppercase tracking-[0.6em] text-[#DCC9A9]/20">Pure Execution Mode</div>
              </div>
              <p className="text-xl text-[#DCC9A9]/60 italic font-black">
                 "80% Execution / 20% Education. No fluff. No filler. Just building the infrastructure required for total freedom."
              </p>
           </div>
        </section>

        {/* FINAL CTA (COMPRESSED) */}
        <section className="text-center py-20 reveal-up">
           <Link href="/audit" className="bg-[#B83A2D] text-white px-12 py-6 rounded-2xl font-headline font-black uppercase text-sm tracking-[0.4em] hover:scale-95 transition-all inline-block shadow-[0_20px_50px_rgba(184,58,45,0.2)]">
              EXECUTE_NOW.sh
           </Link>
        </section>
      </main>

      {/* FOOTER - SYNCED */}
      <footer className="border-t border-[#DCC9A9]/5 py-12 px-8 bg-[#080808]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
           <div className="space-y-2">
              <h3 className="text-xl font-black uppercase tracking-tighter text-[#DCC9A9] font-headline">FounderFlow</h3>
              <p className="text-[#DCC9A9]/20 text-[9px] uppercase font-bold tracking-[0.4em]">Independent Agency Ecosystem</p>
           </div>
           <div className="flex gap-12 font-headline font-bold uppercase text-[9px] tracking-widest text-[#DCC9A9]/40">
              <Link href="/" className="hover:text-[#B83A2D]">Home</Link>
              <Link href="/learn" className="hover:text-[#B83A2D]">Execution</Link>
              <Link href="/tools" className="hover:text-[#B83A2D]">Tools</Link>
              <Link href="/community" className="hover:text-[#B83A2D]">Network</Link>
              <Link href="/about" className="hover:text-[#B83A2D]">About</Link>
              <Link href="/audit" className="hover:text-[#B83A2D]">Audit</Link>
           </div>
        </div>
      </footer>
    </div>
  );
}
