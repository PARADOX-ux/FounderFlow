'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ShapeGrid from '../../components/ShapeGrid';

export default function AgencyCommunityPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const ctx = gsap.context(() => {
      gsap.from('.reveal-up', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power4.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  if (!mounted) return <div className="bg-[#0B0B0B] min-h-screen" />;

  return (
    <div ref={containerRef} className="bg-[#0B0B0B] min-h-screen text-[#DCC9A9] selection:bg-[#B83A2D] selection:text-white overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none">
        <ShapeGrid 
          direction="diagonal" 
          speed={0.1} 
          squareSize={100} 
          borderColor="rgba(220, 201, 169, 0.05)" 
        />
      </div>

      {/* TopNavBar - SYNCED */}
      <nav className="fixed top-0 w-full z-50 bg-[#0B0B0B]/80 backdrop-blur-xl border-b border-[#DCC9A9]/5">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
          <div className="text-2xl font-black tracking-tighter text-[#DCC9A9] uppercase font-headline">
             <Link href="/">FounderFlow</Link>
          </div>
          <div className="hidden md:flex items-center space-x-8 font-['Space_Grotesk'] font-bold tracking-tight text-[10px] uppercase tracking-widest text-[#DCC9A9]/40">
            <Link className="hover:text-[#DCC9A9] transition-colors" href="/">Home</Link>
            <Link className="hover:text-[#DCC9A9] transition-colors" href="/learn">Learn</Link>
            <Link className="hover:text-[#DCC9A9] transition-colors" href="/tools">Tools</Link>
            <Link className="text-[#DCC9A9] border-b-2 border-[#B83A2D] pb-1" href="/community">Community</Link>
            <Link className="hover:text-[#DCC9A9] transition-colors" href="/about">About</Link>
            <Link className="hover:text-[#DCC9A9] transition-colors" href="/audit">Audit</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#DCC9A9] hover:bg-[#2A2A2A] transition-all">Login</Link>
            <Link href="/audit" className="bg-[#B83A2D] text-white px-6 py-2 rounded-lg font-bold uppercase tracking-widest text-xs hover:scale-95 transition-transform duration-100 ease-out">Book Audit</Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-20 px-8 max-w-7xl mx-auto">
        {/* TIGHTER HERO SECTION */}
        <header className="mb-24 flex flex-col items-start text-left">
           <div className="flex items-center gap-4 mb-8 reveal-up">
              <span className="text-[#B83A2D] font-black text-[10px] uppercase tracking-[0.6em] italic uppercase">THE_NETWORK_PROTOCOL.sys</span>
              <div className="h-[1px] w-24 bg-[#B83A2D]/40"></div>
              <span className="text-[#DCC9A9]/20 font-mono text-[10px] tracking-tight">NODE_SYNC: 100%</span>
           </div>
           
           <h1 className="font-headline text-[10vw] md:text-[8vw] font-black tracking-tighter leading-[0.85] text-[#DCC9A9] uppercase mb-12">
             <span className="reveal-up block">CONNECT.</span>
             <span className="reveal-up block text-white/10 italic">COLLABORATE.</span>
             <span className="reveal-up block">SCALE.</span>
           </h1>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end w-full reveal-up">
              <p className="text-[#DCC9A9]/60 text-lg leading-relaxed italic max-w-xl">
                This isn't a Discord full of strangers posting motivational quotes. FounderFlow Community is where active agency builders share overflow work and trade the operational tools that actually move the needle — together.
              </p>
              <div className="flex justify-end gap-12 font-headline font-black text-sm uppercase italic">
                 <div className="text-right">
                    <div className="text-white/20 text-[10px] tracking-widest mb-1">ACTIVE_AGENTS</div>
                    <div>350+</div>
                 </div>
                 <div className="text-right">
                    <div className="text-white/20 text-[10px] tracking-widest mb-1">PROJECT_VALUE</div>
                    <div>$2.4M</div>
                 </div>
              </div>
           </div>
        </header>

        {/* HIGH-DENSITY GRID SECTION */}
        <section className="mb-32 grid grid-cols-1 md:grid-cols-4 gap-4">
           {/* Primary Intel Cell */}
           <div className="reveal-up md:col-span-2 bg-[#B83A2D]/5 border border-[#B83A2D]/20 p-12 rounded-2xl flex flex-col justify-between hover:bg-[#B83A2D]/10 transition-all">
              <div className="space-y-4">
                 <h3 className="font-headline text-3xl font-black uppercase tracking-tighter">Real-Time Intelligence</h3>
                 <p className="text-[#DCC9A9]/50 text-sm italic leading-relaxed">
                   A private community where you can post a problem at midnight and wake up to three solved versions from people who've already shipped the same system.
                 </p>
              </div>
              <div className="mt-8 flex items-center justify-between font-mono text-[10px] text-[#B83A2D]">
                 <span>LIVE_FEED / SYNCED</span>
                 <div className="flex gap-2">
                    <div className="w-1 h-1 bg-[#B83A2D] rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 bg-[#B83A2D] rounded-full animate-pulse delay-75"></div>
                    <div className="w-1 h-1 bg-[#B83A2D] rounded-full animate-pulse delay-150"></div>
                 </div>
              </div>
           </div>

           {/* Second Cell */}
           <div className="reveal-up bg-white/[0.02] border border-white/5 p-12 rounded-2xl flex flex-col justify-between hover:bg-white/[0.04] transition-all">
              <div className="space-y-4">
                 <h3 className="font-headline text-2xl font-black uppercase tracking-tighter">The Execution Vault</h3>
                 <p className="text-[#DCC9A9]/30 text-xs italic">Every resource, script, template, and sales deck used to deliver high-ticket work.</p>
              </div>
              <div className="mt-8">
                 <span className="text-4xl font-black italic">50+</span>
                 <div className="text-[9px] uppercase tracking-widest font-black text-[#DCC9A9]/20">Active Playbooks</div>
              </div>
           </div>

           {/* Third Cell */}
           <div className="reveal-up bg-white/[0.02] border border-white/5 p-12 rounded-2xl flex flex-col justify-between hover:bg-white/[0.04] transition-all">
              <div className="space-y-4">
                 <h3 className="font-headline text-2xl font-black uppercase tracking-tighter">Overflow Protocol</h3>
                 <p className="text-[#DCC9A9]/30 text-xs italic">Referrals, white-label work, and co-builds flow through the community.</p>
              </div>
              <div className="mt-8">
                 <span className="text-4xl font-black italic">$10k+</span>
                 <div className="text-[9px] uppercase tracking-widest font-black text-[#DCC9A9]/20">Shared Project Value</div>
              </div>
           </div>
        </section>

        {/* DENSE COLLABORATION MATRIX */}
        <section className="mb-32">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
             <div className="lg:col-span-1 space-y-8 reveal-up">
                <h2 className="font-headline text-4xl font-black uppercase tracking-tighter leading-none italic">THE <br /><span className="text-white/20">COLLABORATION</span> <br />MATRIX.</h2>
                <p className="text-base text-[#DCC9A9]/60 leading-relaxed italic">
                   We use the word "collaboration" deliberately — it means a senior member sharing their retainer contract so you don't get burned on payment terms. No fluff. Just execution.
                </p>
                <Link href="/audit" className="bg-[#B83A2D] text-white px-8 py-4 rounded-xl font-headline font-black uppercase text-xs tracking-[0.2em] hover:scale-95 transition-all inline-block">
                   JOIN_THE_NETWORK.sh
                </Link>
             </div>
             
             <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 reveal-up">
                {[
                  { label: 'Live Build Hangouts', desc: 'Weekly co-working sessions where members ship together in real time. No presentations, just execution.' },
                  { label: 'Asset Sharing (UI/UX)', desc: 'A growing library of components, templates, and design systems released to the network.' },
                  { label: 'Acquisition Audits', desc: 'Submit your outreach or deck and get direct feedback from operators who are actively closing.' },
                  { label: 'The "Black Ops" Archive', desc: 'The stuff we don\'t post publicly. Scripts, automations, and deal structures contributed over time.' }
                ].map((item, i) => (
                   <div key={i} className="bg-white/[0.01] p-8 border border-white/5 rounded-xl group hover:border-[#B83A2D]/20 hover:bg-white/[0.02] transition-all">
                      <h4 className="font-bold uppercase tracking-widest text-[#DCC9A9] text-xs mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#B83A2D] rounded-full"></span>
                        {item.label}
                      </h4>
                      <p className="text-[#DCC9A9]/30 text-[11px] italic leading-normal">{item.desc}</p>
                   </div>
                ))}
             </div>
           </div>
        </section>

        {/* COMPRESSED GROWTH CARDS */}
        <section className="mb-32 grid grid-cols-1 md:grid-cols-2 gap-8 reveal-up">
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-10 flex flex-col justify-between group hover:border-[#B83A2D]/40 transition-all">
               <div className="space-y-4">
                  <span className="text-[#B83A2D] font-black text-[9px] tracking-widest uppercase">INTEL_01 // ACCESS</span>
                  <h3 className="font-headline text-3xl font-black uppercase">Direct Technical Access</h3>
                  <p className="text-[#DCC9A9]/40 italic leading-relaxed text-sm">
                     The community responds with working solutions — not "have you tried Stack Overflow?" Helping each other is the highest-status move in the room.
                  </p>
               </div>
            </div>
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-10 flex flex-col justify-between group hover:border-[#B83A2D]/40 transition-all">
               <div className="space-y-4">
                  <span className="text-[#B83A2D] font-black text-[9px] tracking-widest uppercase">INTEL_02 // DEALS</span>
                  <h3 className="font-headline text-3xl font-black uppercase">Shared Deal Architecture</h3>
                  <p className="text-[#DCC9A9]/40 italic leading-relaxed text-sm">
                     Our senior members share contracts, scopes, and price structures — because a rising network revenue lifts every member.
                  </p>
               </div>
            </div>
        </section>

        {/* CTA */}
        <section className="text-center py-20 border-t border-white/5 reveal-up">
           <h2 className="font-headline text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 italic">THE SOVEREIGN NETWORK <span className="text-white/10">AWAITS.</span></h2>
           <Link href="/audit" className="bg-[#B83A2D] text-white px-10 py-5 rounded-xl font-headline font-black uppercase text-xs tracking-[0.4em] hover:scale-95 transition-all inline-block">
              APPLY_FOR_MEMBERSHIP.sh
           </Link>
        </section>
      </main>

      {/* FOOTER - SYNCED */}
      <footer className="border-t border-[#DCC9A9]/5 py-16 px-8 bg-[#080808]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
           <div className="space-y-2">
              <h3 className="text-xl font-black uppercase tracking-tighter text-[#DCC9A9] font-headline">FounderFlow</h3>
              <p className="text-[#DCC9A9]/20 text-[9px] uppercase font-bold tracking-[0.6em]">Independent Agency Ecosystem</p>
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
