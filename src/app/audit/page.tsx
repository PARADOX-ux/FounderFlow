'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function AuditPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const ctx = gsap.context(() => {
      gsap.from('.reveal-up', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power4.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Prevent hydration mismatch by only rendering the complex UI on the client
  if (!mounted) return <div className="bg-[#0B0B0B] min-h-screen" />;

  return (
    <div ref={containerRef} className="bg-[#0B0B0B] min-h-screen text-[#DCC9A9] selection:bg-[#B83A2D] selection:text-white">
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
            <Link className="text-[#DCC9A9] border-b-2 border-[#B83A2D] pb-1" href="/audit">Audit</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#DCC9A9] hover:bg-[#2A2A2A] transition-all">Login</Link>
            <Link href="/audit" className="bg-[#B83A2D] text-white px-6 py-2 rounded-lg font-bold uppercase tracking-widest text-xs hover:scale-95 transition-transform duration-100 ease-out">Book Audit</Link>
          </div>
        </div>
      </nav>

      <main className="pt-40 pb-20 px-8 max-w-4xl mx-auto">
        <header className="mb-20 text-center">
          <span className="text-[#B83A2D] font-black text-[10px] uppercase tracking-[0.6em] mb-4 block reveal-up">THE_INTAKE_PROTOCOL.sys</span>
          <h1 className="font-headline text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8 reveal-up">
            BOOK YOUR <br /><span className="text-white/20 italic">GROWTH AUDIT.</span>
          </h1>
          <p className="text-[#DCC9A9]/40 text-lg leading-relaxed reveal-up italic max-w-2xl mx-auto">
            We don't take everyone. To maintain high-fidelity results, we only work with founders who have the infrastructure to scale. Fill the form below for a technical evaluation.
          </p>
        </header>

        <section className="bg-white/[0.02] border border-white/5 p-12 md:p-20 rounded-3xl reveal-up">
           <form className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <label className="text-[10px] uppercase font-black tracking-widest text-[#DCC9A9]/20 block">01. Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-white/5 border-b border-white/10 p-4 focus:border-[#B83A2D] outline-none text-[#DCC9A9] transition-all" />
                 </div>
                 <div className="space-y-4">
                    <label className="text-[10px] uppercase font-black tracking-widest text-[#DCC9A9]/20 block">02. Work Email</label>
                    <input type="email" placeholder="john@company.com" className="w-full bg-white/5 border-b border-white/10 p-4 focus:border-[#B83A2D] outline-none text-[#DCC9A9] transition-all" />
                 </div>
              </div>

              <div className="space-y-4">
                 <label className="text-[10px] uppercase font-black tracking-widest text-[#DCC9A9]/20 block">03. Project URL / Infrastructure</label>
                 <input type="text" placeholder="https://yourproject.com" className="w-full bg-white/5 border-b border-white/10 p-4 focus:border-[#B83A2D] outline-none text-[#DCC9A9] transition-all" />
              </div>

              <div className="space-y-4">
                 <label className="text-[10px] uppercase font-black tracking-widest text-[#DCC9A9]/20 block">04. Current Monthly Revenue</label>
                 <select className="w-full bg-white/5 border-b border-white/10 p-4 focus:border-[#B83A2D] outline-none text-[#DCC9A9] transition-all">
                    <option className="bg-[#0B0B0B]">$0 - $5,000</option>
                    <option className="bg-[#0B0B0B]">$5,000 - $20,000</option>
                    <option className="bg-[#0B0B0B]">$20,000 - $50,000</option>
                    <option className="bg-[#0B0B0B]">$50,000+</option>
                 </select>
              </div>

              <div className="space-y-4">
                 <label className="text-[10px] uppercase font-black tracking-widest text-[#DCC9A9]/20 block">05. Growth Bottleneck</label>
                 <textarea rows={4} placeholder="What is stopping you from hitting the next 10x?" className="w-full bg-white/5 border-b border-white/10 p-4 focus:border-[#B83A2D] outline-none text-[#DCC9A9] transition-all resize-none"></textarea>
              </div>

              <button className="w-full bg-[#B83A2D] text-white py-6 rounded-xl font-headline font-black uppercase text-sm tracking-[0.4em] hover:brightness-110 active:scale-95 transition-all">
                 SUBMIT_AUDIT_REQUEST.dmg
              </button>
           </form>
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
