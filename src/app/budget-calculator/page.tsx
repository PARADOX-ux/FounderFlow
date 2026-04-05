"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';

interface Expense {
  id: string;
  name: string;
  amount: string;
}

export default function BudgetCalculatorPage() {
  const [income, setIncome] = useState<string>('');
  const [fixedHardware, setFixedHardware] = useState<string>('');
  const [variableTools, setVariableTools] = useState<string>('');
  const [customExpenses, setCustomExpenses] = useState<Expense[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const addExpenseRow = () => {
    setCustomExpenses([...customExpenses, { id: Date.now().toString(), name: '', amount: '' }]);
  };

  const removeExpenseRow = (id: string) => {
    setCustomExpenses(customExpenses.filter(e => e.id !== id));
  };

  const updateCustomExpense = (id: string, field: keyof Expense, value: string) => {
    setCustomExpenses(customExpenses.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (income && isNaN(Number(income))) newErrors.income = "MALFORMED_DATA: NUMERIC_REQUIRED";
    if (fixedHardware && isNaN(Number(fixedHardware))) newErrors.fixed = "MALFORMED_DATA: NUMERIC_REQUIRED";
    if (variableTools && isNaN(Number(variableTools))) newErrors.variable = "MALFORMED_DATA: NUMERIC_REQUIRED";
    
    customExpenses.forEach(e => {
      if (e.amount && isNaN(Number(e.amount))) {
        newErrors[e.id] = "MALFORMED_DATA: NUMERIC_REQUIRED";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculations = useMemo(() => {
    const inc = Number(income) || 0;
    const fixed = Number(fixedHardware) || 0;
    const variable = Number(variableTools) || 0;
    const customTotal = customExpenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
    
    const totalExpenses = fixed + variable + customTotal;
    const savings = inc - totalExpenses;
    const annualRunway = savings * 12;

    return {
      savings,
      annualRunway,
      isPositive: savings > 0,
      verdict: savings > 0 ? "STABLE" : "DEFICIT",
      verdictSub: savings > 0 
        ? "Your financial foundation is stable. You have the runway to focus on building."
        : "Your budget is in a deficit. Consider reducing expenses or increasing income to sustain your building process."
    };
  }, [income, fixedHardware, variableTools, customExpenses]);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  };

  return (
    <div className="bg-[#0B0B0B] min-h-screen text-[#DCC9A9] font-['Space_Grotesk']">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0B0B0B]/80 backdrop-blur-xl border-b border-[#DCC9A9]/5">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
          <div className="text-2xl font-black tracking-tighter text-[#DCC9A9] uppercase font-headline">
            FounderFlow
          </div>
          <div className="hidden md:flex items-center space-x-8 font-['Space_Grotesk'] font-bold tracking-tight">
            <Link className="inline-block text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/">Home</Link>
            <Link className="inline-block text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/learn">Learn</Link>
            <Link className="inline-block text-[#DCC9A9] border-b-2 border-[#B83A2D] pb-1" href="/tools">Tools</Link>
            <Link className="inline-block text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/community">Community</Link>
            <Link className="inline-block text-[#DCC9A9]/60 hover:text-[#DCC9A9] transition-colors" href="/about">About</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="inline-block px-5 py-2 text-sm font-bold uppercase tracking-widest text-[#DCC9A9] hover:bg-[#2A2A2A] transition-all duration-300">Login</Link>
            <Link href="/manifesto" className="inline-block bg-[#B83A2D] text-white px-6 py-2 rounded-lg font-bold uppercase tracking-widest text-sm hover:scale-95 transition-transform duration-100 ease-out">The Manifesto</Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Hero Header */}
        <section className="mb-16 md:mb-24">
          <h1 className="text-5xl md:text-8xl font-black uppercase leading-none tracking-tighter mb-4">
            BUDGET <br/><span className="text-primary-container">CALCULATOR</span>
          </h1>
          <p className="text-xs md:text-sm uppercase tracking-[0.4em] opacity-50">
            MAPPING YOUR RUNWAY. NO FLUFF. JUST DATA.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Input Terminal */}
          <div className="lg:col-span-7 space-y-8">
            <form onSubmit={handleCalculate} className="bg-surface-container-low p-8 md:p-12 rounded-2xl border border-[#DCC9A9]/5 shadow-2xl">
              
              <div className="space-y-10 mb-12">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 mb-3">01. MONTHLY INCOME (₹)</label>
                  <input 
                    value={income}
                    onChange={(e) => setIncome(e.target.value)}
                    className={`w-full bg-surface-container-lowest border-none text-3xl font-bold placeholder:opacity-10 focus:ring-1 focus:ring-primary-container transition-all rounded-xl p-6 ${errors.income ? 'ring-1 ring-error text-error' : ''}`} 
                    placeholder="50,000" 
                    type="text"
                  />
                  {errors.income && <p className="text-error text-[10px] mt-2 font-bold uppercase tracking-widest">{errors.income}</p>}
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 mb-3">02. FIXED EXPENSES (RENT, FOOD, BILLS)</label>
                  <input 
                    value={fixedHardware}
                    onChange={(e) => setFixedHardware(e.target.value)}
                    className={`w-full bg-surface-container-lowest border-none text-3xl font-bold placeholder:opacity-10 focus:ring-1 focus:ring-primary-container transition-all rounded-xl p-6 ${errors.fixed ? 'ring-1 ring-error text-error' : ''}`} 
                    placeholder="20,000" 
                    type="text"
                  />
                  {errors.fixed && <p className="text-error text-[10px] mt-2 font-bold uppercase tracking-widest">{errors.fixed}</p>}
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 mb-3">03. TOOLS & SUBSCRIPTIONS</label>
                  <input 
                    value={variableTools}
                    onChange={(e) => setVariableTools(e.target.value)}
                    className={`w-full bg-surface-container-lowest border-none text-3xl font-bold placeholder:opacity-10 focus:ring-1 focus:ring-primary-container transition-all rounded-xl p-6 ${errors.variable ? 'ring-1 ring-error text-error' : ''}`} 
                    placeholder="5,000" 
                    type="text"
                  />
                  {errors.variable && <p className="text-error text-[10px] mt-2 font-bold uppercase tracking-widest">{errors.variable}</p>}
                </div>

                {/* Dynamic Custom Expenses */}
                {customExpenses.map((expense, index) => (
                  <div key={expense.id} className="relative group animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1">
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 mb-3">EXPENSE NAME</label>
                        <input 
                          value={expense.name}
                          onChange={(e) => updateCustomExpense(expense.id, 'name', e.target.value)}
                          className="w-full bg-surface-container-lowest border-none text-xl font-bold focus:ring-1 focus:ring-primary-container rounded-xl p-5" 
                          placeholder="e.g. Cloud Hosting"
                        />
                      </div>
                      <div className="w-full md:w-48">
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 mb-3">AMOUNT (₹)</label>
                        <input 
                          value={expense.amount}
                          onChange={(e) => updateCustomExpense(expense.id, 'amount', e.target.value)}
                          className={`w-full bg-surface-container-lowest border-none text-xl font-bold focus:ring-1 focus:ring-primary-container rounded-xl p-5 ${errors[expense.id] ? 'ring-1 ring-error' : ''}`} 
                          placeholder="0"
                        />
                      </div>
                      <button 
                        type="button"
                        onClick={() => removeExpenseRow(expense.id)}
                        className="md:self-end p-5 text-error opacity-40 hover:opacity-100 transition-opacity"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                    {errors[expense.id] && <p className="text-error text-[10px] mt-2 font-bold uppercase tracking-widest">{errors[expense.id]}</p>}
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  type="button"
                  onClick={addExpenseRow}
                  className="w-full py-4 border border-dashed border-[#DCC9A9]/20 rounded-xl text-[10px] font-bold uppercase tracking-widest opacity-60 hover:opacity-100 hover:border-primary-container transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">add</span> Add Custom Expense Row
                </button>

                <button 
                  type="submit"
                  className="w-full py-6 bg-primary-container text-white font-bold uppercase tracking-[0.3em] text-lg rounded-xl hover:brightness-125 transition-all active:scale-[0.98] shadow-2xl flex items-center justify-center gap-4"
                >
                  EXECUTE CALCULATION
                  <span className="material-symbols-outlined">analytics</span>
                </button>
              </div>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-high p-8 rounded-2xl flex flex-col justify-between items-start gap-8">
                <span className="material-symbols-outlined text-4xl text-primary-container">database</span>
                <div>
                  <h3 className="font-bold text-xl uppercase mb-2">Data Accuracy</h3>
                  <p className="text-xs opacity-50 leading-relaxed">Your runway is only as accurate as your inputs. Account for every expense.</p>
                </div>
              </div>
              <div className="bg-surface-container-high p-8 rounded-2xl flex flex-col justify-between items-start gap-8">
                <span className="material-symbols-outlined text-4xl text-secondary">memory</span>
                <div>
                  <h3 className="font-bold text-xl uppercase mb-2">Builder Logic</h3>
                  <p className="text-xs opacity-50 leading-relaxed">Minimize high-cost liabilities to maximize your experimentation window.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Output Dashboard */}
          <div className="lg:col-span-5">
            <div className={`bg-surface-container-lowest border border-outline-variant/10 p-8 md:p-10 rounded-2xl sticky top-28 transition-all duration-500 ${showResults ? 'opacity-100 scale-100' : 'opacity-40 scale-[0.98] pointer-events-none grayscale'}`}>
              <div className="mb-12">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30 block mb-8">OUTPUT STREAM_</span>
                
                <div className="mb-10">
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-2">TOTAL MONTHLY SAVINGS</p>
                  <h2 className={`text-6xl font-black ${calculations.isPositive ? 'text-secondary' : 'text-error'}`}>
                    {calculations.savings < 0 ? '-' : ''}₹{Math.abs(calculations.savings).toLocaleString()}
                  </h2>
                </div>

                <div className="mb-10 p-8 bg-surface-container-low rounded-xl border border-[#DCC9A9]/5">
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-2">ANNUAL RUNWAY PROJECTION</p>
                  <h2 className={`text-4xl font-bold ${calculations.isPositive ? 'text-primary-container' : 'text-error/60'}`}>
                    {calculations.annualRunway < 0 ? '-' : ''}₹{Math.abs(calculations.annualRunway).toLocaleString()}
                  </h2>
                  <p className="text-[10px] font-bold uppercase tracking-widest mt-4 opacity-30">
                    {calculations.isPositive ? 'ESTIMATED 12 MONTHS SURVIVAL' : 'IMMEDIATE CAPITAL EXHAUSTION'}
                  </p>
                </div>

                <div className="pt-8 border-t border-outline-variant/10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-2 h-2 rounded-full animate-pulse ${calculations.isPositive ? 'bg-secondary' : 'bg-error'}`}></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">THE VERDICT</span>
                  </div>
                  <div className={`p-8 rounded-xl border transition-colors ${calculations.isPositive ? 'bg-secondary/5 border-secondary/20' : 'bg-error/5 border-error/20'}`}>
                    <h3 className={`text-2xl font-black uppercase tracking-tight mb-3 ${calculations.isPositive ? 'text-secondary' : 'text-error'}`}>
                      {calculations.verdict}
                    </h3>
                    <p className={`text-sm leading-relaxed italic opacity-80 ${calculations.isPositive ? 'text-secondary' : 'text-error'}`}>
                      "{calculations.verdictSub}"
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative h-48 overflow-hidden rounded-xl bg-black">
                <img className="w-full h-full object-cover grayscale opacity-20" src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000" alt="tech-pattern" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">SYSTEM STATUS: {calculations.isPositive ? 'STABLE' : 'CRITICAL'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-[#DCC9A9]/10 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <span className="text-lg font-bold text-[#DCC9A9] font-headline uppercase tracking-tighter">FOUNDERFLOW</span>
            <span className="font-['Manrope'] text-[10px] uppercase tracking-widest text-[#DCC9A9]/40">
              © {new Date().getFullYear()} FOUNDERFLOW. ALL RIGHTS RESERVED.
            </span>
          </div>
          <div className="flex gap-8">
            <Link href="#" className="font-['Manrope'] text-xs uppercase tracking-widest text-[#DCC9A9]/40 hover:text-[#B83A2D] transition-colors">Twitter</Link>
            <Link href="#" className="font-['Manrope'] text-xs uppercase tracking-widest text-[#DCC9A9]/40 hover:text-[#B83A2D] transition-colors">Discord</Link>
            <Link href="#" className="font-['Manrope'] text-xs uppercase tracking-widest text-[#DCC9A9]/40 hover:text-[#B83A2D] transition-colors">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
