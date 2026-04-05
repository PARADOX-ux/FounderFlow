import Link from 'next/link';

export default function PersonalFinanceCourse() {
  return (
    <>
      {/* Minimal Top Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#0B0B0B]/90 backdrop-blur-xl border-b border-[#DCC9A9]/10">
        <div className="flex justify-between items-center px-8 py-4">
          <Link href="/learn" className="text-[#DCC9A9]/60 hover:text-[#DCC9A9] text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Hub
          </Link>
          <div className="text-sm font-black tracking-widest text-secondary uppercase font-headline">
            FOUNDERFLOW • FREE TRACK
          </div>
          <Link href="/login" className="px-4 py-2 border border-[#B83A2D]/30 text-[#B83A2D] text-xs font-bold uppercase tracking-widest rounded hover:bg-[#B83A2D]/10 transition-colors">
            Login to Save Progress
          </Link>
        </div>
      </nav>

      <div className="flex pt-20 min-h-screen bg-[#0B0B0B]">
        {/* Sidebar Index */}
        <aside className="hidden lg:block w-72 border-r border-[#DCC9A9]/10 p-8 fixed h-full overflow-y-auto">
          <h4 className="font-headline text-xs font-bold uppercase tracking-[0.2em] text-[#DCC9A9]/50 mb-8">Personal Finance 101</h4>
          <ul className="space-y-6">
            <li>
              <Link href="#" className="block border-l-2 border-primary-container pl-4">
                <span className="block text-[10px] font-bold text-primary-container uppercase tracking-widest mb-1">Module 01</span>
                <span className="block text-sm font-bold text-tertiary">Why You Are Always Broke</span>
              </Link>
            </li>
            <li>
              <div className="block border-l-2 border-[#DCC9A9]/10 pl-4 opacity-50 cursor-not-allowed">
                <span className="block text-[10px] font-bold text-[#DCC9A9]/40 uppercase tracking-widest mb-1">Module 02 (Locked)</span>
                <span className="block text-sm font-bold text-tertiary">The 50-30-20 Rule For Students</span>
              </div>
            </li>
            <li>
              <div className="block border-l-2 border-[#DCC9A9]/10 pl-4 opacity-50 cursor-not-allowed">
                <span className="block text-[10px] font-bold text-[#DCC9A9]/40 uppercase tracking-widest mb-1">Module 03 (Locked)</span>
                <span className="block text-sm font-bold text-tertiary">Bank Accounts & UPI Traps</span>
              </div>
            </li>
            <li>
              <div className="block border-l-2 border-[#DCC9A9]/10 pl-4 opacity-50 cursor-not-allowed">
                <span className="block text-[10px] font-bold text-[#DCC9A9]/40 uppercase tracking-widest mb-1">Module 04 (Locked)</span>
                <span className="block text-sm font-bold text-tertiary">Your First Emergency Fund</span>
              </div>
            </li>
          </ul>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 lg:ml-72 max-w-4xl mx-auto px-8 py-16">
          <header className="mb-16 pb-8 border-b border-[#DCC9A9]/10">
            <div className="flex items-center gap-4 mb-6">
              <span className="px-3 py-1 bg-surface-container-high text-[#d7c4a4] text-[10px] font-bold uppercase tracking-widest rounded">6 Min Read</span>
              <span className="text-[#DCC9A9]/30 text-[10px] font-bold uppercase tracking-widest">Free Lead Magnet</span>
            </div>
            <h1 className="font-headline text-5xl md:text-6xl font-black text-tertiary tracking-tight leading-none mb-6">
              MODULE 01: Why You Are Always Broke (And How the Trap Works)
            </h1>
            <p className="text-xl text-[#DCC9A9]/60 font-medium leading-relaxed">
              Stop bleeding money on things designed to keep you poor.
            </p>
          </header>

          <article className="prose prose-invert prose-lg max-w-none font-['Space_Grotesk'] text-[#DCC9A9]/80 leading-relaxed space-y-12">
            
            <section>
              <h2 className="text-3xl font-bold text-tertiary font-headline flex items-center gap-4 mb-6">
                <span className="text-primary-container">1.</span> The Income Illusion
              </h2>
              <p className="mb-4">
                Most students think to stop being broke, they just need to earn more money. <strong>That is a lie.</strong> 
              </p>
              <p>
                If you cannot manage ₹5,000 a month, you will go bankrupt earning ₹50,000 a month. The system is perfectly engineered to separate you from your cash before you even realize it's gone. Wealth is not what you make; wealth is what you keep from the system.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-tertiary font-headline flex items-center gap-4 mb-6">
                <span className="text-primary-container">2.</span> The Big 3 "Invisible Bleeds"
              </h2>
              <p className="mb-6">
                Look at your UPI transaction history right now. Your money isn't vanishing because of one huge, stupid purchase. It is vanishing because of "The Big 3" micro-bleeds:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
                <div className="bg-surface-container-low p-6 rounded-xl border border-tertiary/10">
                  <span className="material-symbols-outlined text-[#B83A2D] mb-4 text-3xl">fastfood</span>
                  <h4 className="font-bold text-tertiary mb-2 uppercase tracking-wide text-sm">The Comfort Tax</h4>
                  <p className="text-sm text-[#DCC9A9]/60">Swiggy, Zomato, and Zepto fees. You aren't paying for food; you are paying a 30% markup because you are too lazy to walk 500 meters or cook.</p>
                </div>
                <div className="bg-surface-container-low p-6 rounded-xl border border-tertiary/10">
                  <span className="material-symbols-outlined text-[#B83A2D] mb-4 text-3xl">subscriptions</span>
                  <h4 className="font-bold text-tertiary mb-2 uppercase tracking-wide text-sm">The Sub Graveyard</h4>
                  <p className="text-sm text-[#DCC9A9]/60">Spotify Premium, Netflix, Amazon Prime, and that gym membership you used twice. If it auto-deducts, you are statistically guaranteed to forget about it.</p>
                </div>
                <div className="bg-surface-container-low p-6 rounded-xl border border-tertiary/10">
                  <span className="material-symbols-outlined text-[#B83A2D] mb-4 text-3xl">groups</span>
                  <h4 className="font-bold text-tertiary mb-2 uppercase tracking-wide text-sm">The Social Premium</h4>
                  <p className="text-sm text-[#DCC9A9]/60">Spending ₹800 at a cafe you hate, just because your college group decided to sit there. You are paying to maintain proximity to people who are also broke.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-tertiary font-headline flex items-center gap-4 mb-6">
                <span className="text-primary-container">3.</span> The 48-Hour Deferral Commandment
              </h2>
              <div className="bg-surface-container-high border-l-4 border-primary-container p-6 rounded-r-xl my-6">
                <p className="text-lg font-medium text-[#DCC9A9] italic">
                  "The psychological thrill of buying something lasts exactly 3 minutes. The regret lasts until your next allowance."
                </p>
              </div>
              <p>
                <strong>The Rule:</strong> If it costs more than ₹1,000 and it is not a pure emergency (medical, rent, or vital transport), you must wait exactly 48 hours before buying it. Put it in your cart, close the app. 90% of the time, the dopamine spike crashes and you won't buy it.
              </p>
            </section>

            <section className="mt-16">
              <div className="bg-primary-container/10 border border-primary-container/30 p-8 rounded-2xl">
                <h2 className="text-2xl font-black text-tertiary font-headline uppercase tracking-wide mb-6 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary-container">bolt</span>
                  The Action Plan (Do This Today)
                </h2>
                <p className="mb-6 font-bold text-[#DCC9A9]">We don't do theory. Do this right now before moving to Module 2:</p>
                <ol className="list-decimal list-inside space-y-4 text-[#DCC9A9]/80 font-medium ml-2">
                  <li className="pl-2">Open your primary bank app or GPay/PhonePe.</li>
                  <li className="pl-2">Tally up every single transaction under ₹300 from the last 30 days. You will be disgusted by the final number.</li>
                  <li className="pl-2">Cancel two subscriptions you haven't used in 14 days.</li>
                </ol>
              </div>
            </section>

          </article>

          {/* Upsell / Next Module CTA */}
          <footer className="mt-24 pt-12 border-t border-[#DCC9A9]/10">
            <div className="bg-surface-container-low p-8 rounded-xl flex flex-col md:flex-row justify-between items-center gap-8 border border-tertiary/20">
              <div>
                <span className="text-primary-container font-bold text-[10px] uppercase tracking-widest mb-2 block">Next Step</span>
                <h3 className="text-2xl font-bold font-headline text-tertiary mb-2">Module 02: The 50-30-20 Rule</h3>
                <p className="text-sm text-[#DCC9A9]/50">Create an automated budget adapted for a ₹5K/mo student allowance.</p>
              </div>
              <Link href="/login" className="whitespace-nowrap bg-tertiary text-surface px-8 py-4 rounded-lg font-black uppercase tracking-widest text-xs hover:bg-[#DCC9A9] transition-all">
                Unlock Module 02
              </Link>
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-[#DCC9A9]/40 text-xs font-bold uppercase tracking-widest mb-4">Or Upgrade to Full Access</p>
              <Link href="/learn" className="inline-block px-8 py-4 bg-[#B83A2D] text-white font-black uppercase tracking-widest text-xs rounded-xl shadow-[0_0_20px_rgba(184,58,45,0.2)] hover:bg-[#A32F24] transition-all">
                Buy The Stock Market Bundle (₹799)
              </Link>
            </div>
          </footer>

        </main>
      </div>
    </>
  );
}
