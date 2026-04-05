'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ShapeGrid from '../../components/ShapeGrid';

export default function AgencyAboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reveal-up', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-[#0B0B0B] min-h-screen text-[#DCC9A9] selection:bg-[#B83A2D] selection:text-white overflow-x-hidden">
      {/* Background */}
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
          <div className="hidden md:flex items-center space-x-8 font-['Space_Grotesk'] font-bold tracking-tight text-[10px] uppercase tracking-widest">
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/">Home</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/learn">Learn</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/tools">Tools</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/community">Community</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/about">About</Link>
            <Link className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/audit">Audit</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#DCC9A9] hover:bg-[#2A2A2A] transition-all">Login</Link>
            <Link href="/audit" className="bg-[#B83A2D] text-white px-6 py-2 rounded-lg font-bold uppercase tracking-widest text-xs hover:scale-95 transition-transform duration-100 ease-out">Book Audit</Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-48 pb-32 px-8 max-w-7xl mx-auto">
        {/* HERO SECTION - SYNCED SCULPTURAL STYLE */}
        <header className="mb-60 text-center">
           <span className="text-[#B83A2D] font-black text-[10px] uppercase tracking-[0.6em] mb-8 block reveal-up italic uppercase">THE_AGENCY_GENESIS.sys</span>
           <h1 className="font-headline text-[12vw] md:text-[10vw] font-black tracking-tighter leading-[0.8] text-[#DCC9A9] uppercase mb-16 flex flex-col items-center">
             <span className="reveal-up italic">ARCHITECT.</span>
             <span className="reveal-up text-white/10 italic">BUILD.</span>
             <span className="reveal-up italic">SOVEREIGN.</span>
           </h1>
           <div className="max-w-3xl mx-auto space-y-12 reveal-up">
              <p className="text-[#DCC9A9]/60 text-xl leading-relaxed italic">
                We are an independent agency hub built for founders who refuse to compromise. We don't just "teach" scaling—we architect the systems that make it a reality.
              </p>
           </div>
        </header>

        {/* BRAGGING RIGHTS / DATA BENTO */}
        <section className="mb-48 grid grid-cols-1 md:grid-cols-4 gap-4 reveal-up">
           <div className="md:col-span-2 bg-white/[0.03] p-12 rounded-2xl border border-white/5 flex flex-col justify-between">
              <h3 className="font-headline text-4xl font-black uppercase mb-8">The Exit Protocol.</h3>
              <p className="text-[#DCC9A9]/40 text-sm italic">Our primary goal is to take founders from $0 to $10k/mo in high-ticket systems using our 80/20 agency model.</p>
           </div>
           <div className="bg-[#B83A2D]/10 p-12 rounded-2xl border border-[#B83A2D]/20 flex flex-col justify-center text-center">
              <span className="text-6xl font-black mb-2">$2M+</span>
              <Link href="/audit" className="text-[#B83A2D] font-black text-sm uppercase tracking-widest flex items-center gap-4 mt-8 group">
                Book An Audit <span className="w-12 h-12 rounded-full border border-[#B83A2D] flex items-center justify-center group-hover:bg-[#B83A2D] group-hover:text-white transition-all italic italic">{"->"}</span>
             </Link>
           </div>
           <div className="bg-white/[0.03] p-12 rounded-2xl border border-white/5 flex flex-col justify-center text-center">
              <span className="text-6xl font-black mb-2">350+</span>
              <p className="text-[10px] uppercase font-bold tracking-widest opacity-40">Sovereign Builders</p>
           </div>
        </section>

        {/* CORE VALUES (80/20 SYNC) */}
        <section className="mb-48 space-y-24">
           <div className="flex items-center gap-12">
              <div className="h-[1px] flex-1 bg-white/5"></div>
              <h2 className="font-headline text-3xl font-black uppercase tracking-widest italic opacity-20">80/20 Priority Protocol</h2>
              <div className="h-[1px] flex-1 bg-white/5"></div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-32">
              {[
                { title: '80% Agency Execution', desc: 'No one cares about what you "know." They only care about what you build. We focus 100% on high-fidelity technical architecture and scalable systems.' },
                { title: '20% Institutional Mastery', desc: 'We build the machine, then we provide the manual. Our education wing ensures you have the 20% operational intelligence to maintain the scale we built.' },
                { title: 'Museum-Grade UX', desc: 'Quality is non-negotiable. Every system we deploy is visually and technically world-class. If it doesn\'t wow, it doesn\'t ship.' },
                { title: 'Radical Sovereignty', desc: 'Our end goal is your independence. We build systems that run without external help, giving you absolute control.' }
              ].map((val, i) => (
                 <div key={i} className="reveal-up group">
                    <span className="text-[#B83A2D] font-black text-xs mb-8 block font-mono">VAL-0{i+1} —</span>
                    <h3 className="font-headline text-3xl font-black mb-6 uppercase italic">{val.title}</h3>
                    <p className="text-[#DCC9A9]/40 leading-relaxed italic text-sm">{val.desc}</p>
                 </div>
              ))}
           </div>
        </section>

        {/* TEAM (SIMPLIFIED & POWERFUL) */}
        <section className="mb-40">
           <div className="mb-20">
              <h2 className="font-headline text-5xl font-black uppercase tracking-tighter italic reveal-up">THE SYSTEM ARCHITECTS.</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 reveal-up">
              {[
                { name: 'ARYAN K.', role: 'Agency Lead', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArMDsiSlti_0yingmu476ZiQN-ysJsJLByXIQhup6AfMiSziam5Y04L7W5yIxZv3t6aJEWC6pkCRngBCA5YH9kuLnwEftUx009Swy15vVcCS2hw6J6AVGpqtwbosYNlIxwhsD5H97eAFKx3UB5szyNQBWEN6OHfB_mqWxc8ARLsrw2bVJ4OSARZcS7556Rl0ZQ4By5E8vqa_NuOrD_i8Bvb1PfFXt7mNysJINrA8HINQVVKZjHmSxCZUMSuLKuA9-WY38_LI4KS1VD' },
                { name: 'SYSTEM_02', role: 'UX Architect', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOGZ4PsTBlbQzpVJy2bGFA-QNDsT9p38bm7QlrIXBRqztHuNiv2PoB00xa9xhCAaJ9P-Jcexd1tBbjZQLBqsR_uWn-7eBdquWvMRtTZ7pymGZ09ep7Iofnfzp8S2GMYbcgYvtgC_KgLxhdtm9AZp26ej_3Hmoy3Oy1WUA5lzen9v9ARYfEgEdaOrK5jNHxD6XyJdq3vKeoo6JTyZmGr_IaqAkAZ2Pb8-0Jh5ePLmgdTCWuON7C4a4TLHfXR1sczOmQ8053ERtH_tnU' },
                { name: 'SYSTEM_03', role: 'Workflow Lead', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBT4r5tMm2IQNZsclSfPrC6qCBVKWMp08rRkWHOXHJX2pPDnVoquABkQbIad0mkSvjwIOEh2bFNRBs0E3NePT1RFDrZ0VP3R9syIERc70ED7zV08Uf2kXIyJLPxRY_R8UtZoyHoX1Q9FY2_mLPynviMkr7iNuMwTG8xvrnKyBhT9aNioRg0mPICRqxk7nSKXoAq0-58JMpwBkfDHWHliXXz8EinBfg5R9Pa8k51g0GAAO8i-_ZUwDjTx_rDshvS75zSIJJnKgoAdzEe' }
              ].map((member, i) => (
                 <div key={i} className="group overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02]">
                    <img src={member.img} alt={member.name} className="w-full h-[400px] object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" />
                    <div className="p-10">
                       <h4 className="font-headline text-xl font-bold uppercase tracking-widest">{member.name}</h4>
                       <p className="text-[10px] font-bold text-[#B83A2D] uppercase tracking-widest mt-2">{member.role}</p>
                    </div>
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
              <Link href="/audit" className="hover:text-[#B83A2D]">Audit</Link>
           </div>
        </div>
      </footer>
    </div>
  );
}
