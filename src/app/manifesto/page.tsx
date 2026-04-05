'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function ManifestoPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reveal-up', {
        y: 40,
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

      <main className="pt-40 pb-24 px-8 max-w-4xl mx-auto">
        <header className="mb-24 reveal-up">
          <span className="font-label text-xs uppercase tracking-[0.4em] text-[#B83A2D] font-black mb-4 block">Manifesto 001.sys</span>
          <h1 className="font-headline text-6xl md:text-9xl font-black tracking-tighter uppercase text-[#DCC9A9] leading-[0.8] mb-12">
            BUILD.<br />SCALE.<br /><span className="text-white/10 italic">EXIT.</span>
          </h1>
        </header>

        <article className="space-y-16 reveal-up">
          <section className="space-y-6">
            <h2 className="font-headline text-3xl font-bold uppercase text-[#DCC9A9] tracking-tight italic">01. The Debt Trap</h2>
            <p className="text-xl text-[#DCC9A9]/60 leading-relaxed italic">
              Modern education is an industrial process designed to create compliant workers. It sells the promise of safety in exchange for decades of debt. We are here to break that contract.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="font-headline text-3xl font-bold uppercase text-[#DCC9A9] tracking-tight italic">02. Execution Over Theory</h2>
            <p className="text-xl text-[#DCC9A9]/60 leading-relaxed italic">
              Degrees are static. Skills are dynamic. We believe in learning by building. Your equity is your authority. If you haven't shipped it, you don't know it.
            </p>
          </section>

          <section className="space-y-6 border-l-4 border-[#B83A2D] pl-12 py-4">
            <h2 className="font-headline text-3xl font-bold uppercase text-[#DCC9A9] tracking-tight italic">03. The Agency Mindset</h2>
            <p className="text-xl text-[#DCC9A9]/60 leading-relaxed italic">
              "Don't wait for a seat at the table. Build your own table. Then build the room around it."
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="font-headline text-3xl font-bold uppercase text-[#DCC9A9] tracking-tight italic">04. Total Sovereignty</h2>
            <p className="text-xl text-[#DCC9A9]/60 leading-relaxed italic">
              The goal is not a better job. The goal is the ability to walk away. We build systems that automate the grunt work, leaving you free to focus on what matters: your vision.
            </p>
          </section>

          <footer className="pt-24 border-t border-white/5">
            <p className="font-label text-[10px] uppercase tracking-[0.5em] text-[#B83A2D] font-black">THIS IS THE END OF THE OLD WAY.</p>
            <div className="mt-12 flex flex-col md:flex-row gap-6">
              <Link href="/audit" className="inline-block bg-[#B83A2D] text-white px-10 py-4 rounded-xl font-headline font-bold uppercase tracking-widest text-sm hover:scale-95 transition-all text-center">Start Building</Link>
              <Link href="/learn" className="inline-block border border-[#DCC9A9]/20 text-[#DCC9A9] px-10 py-4 rounded-xl font-headline font-bold uppercase tracking-widest text-sm hover:bg-[#DCC9A9] hover:text-[#0B0B0B] transition-all text-center">View Learning Path</Link>
            </div>
          </footer>
        </article>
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
