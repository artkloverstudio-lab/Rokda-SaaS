import React from 'react';
import Link from 'next/link';
import { 
  PlayCircle, Code, Cpu, Rocket, Hammer, Settings, Users, Box, Activity, 
  ArrowRight, CheckCircle, User, ChevronRight, LayoutDashboard, 
  TrendingUp, TrendingDown, Eye, Terminal, Clock, GitMerge, Calculator
} from 'lucide-react';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="relative z-10 flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 w-full">
        {/* Hero Section */}
        <section className="relative w-full min-h-screen flex flex-col bg-[#030303] overflow-hidden font-sans pt-24">
          <AnimatedBackground />
          
          <div className="relative z-10 flex flex-col min-h-[calc(100vh-6rem)]">
            <div className="flex-1 flex flex-col items-center justify-center px-4 pb-32 text-center mt-12 sm:mt-0">
              {/* Animated Badge */}
              <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-white/10 px-2.5 py-2 ring-1 ring-white/15 backdrop-blur animate-fade-up">
                <span className="inline-flex items-center text-xs font-medium text-neutral-900 bg-white/90 rounded-full pt-0.5 pr-2 pb-0.5 pl-2">
                  New
                </span>
                <span className="text-sm font-medium text-white/90">
                  Financial Awareness for Software
                </span>
              </div>
        
              {/* Typography */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-instrument font-normal text-white mb-5 max-w-4xl tracking-tight leading-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
                Know your <br className="hidden sm:block" />
                Real <span className="line-through decoration-red-500 decoration-[4px] opacity-70">Profit</span> ROKDA.
              </h1>
        
              <p className="text-sm md:text-base text-gray-400 max-w-3xl mx-auto text-balance leading-relaxed mb-9 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                You track revenue. But do you track cost? ROKDA shows you exactly how much each user, feature, and action actually costs &mdash; and whether you&apos;re making money or burning it.
              </p>
        
              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <button className="w-full sm:w-auto px-7 py-3 bg-white text-black text-sm font-medium rounded-full shadow-[0_0_24px_rgba(255,255,255,0.25)] hover:shadow-[0_0_35px_rgba(255,255,255,0.45)] hover:scale-[1.02] transition-all duration-300">
                  Start Tracking
                </button>
                <button className="w-full sm:w-auto px-7 py-3 bg-black/40 backdrop-blur-md border border-white/10 text-white text-sm font-medium rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center gap-2">
                  See How It Works
                  <PlayCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* DARK BACKGROUND SECTION */}
        <div className="bg-[#050505] w-full z-20 rounded-t-[40px] pt-12 pb-12 relative shadow-[0_-20px_40px_rgba(255,255,255,0.02)] border-t border-white/5">

          {/* Marquee (Trust Signal) */}
          <section className="max-w-[1600px] mx-auto w-full mb-16 lg:mb-24 px-6 lg:px-12">
            <p className="text-left text-sm font-medium text-neutral-500 uppercase tracking-widest mb-6">Built for Modern SaaS Teams</p>
            <div className="overflow-hidden w-full relative">
              <div className="z-10 bg-gradient-to-r to-transparent w-12 lg:w-40 h-full absolute top-0 left-0 from-[#050505]"></div>
              <div className="bg-gradient-to-l to-transparent w-12 lg:w-40 h-full z-10 absolute top-0 right-0 from-[#050505]"></div>
              
              <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                {/* Duplicate items for seamless loop */}
                {[...Array(2)].map((_, idx) => (
                  <div key={idx} className={`flex items-center gap-12 lg:gap-24 opacity-40 hover:opacity-100 transition-all duration-500 text-white ${idx === 1 ? 'ml-12 lg:ml-24' : ''}`}>
                    <div className="flex items-center gap-2 text-xl lg:text-2xl font-semibold font-display">
                      <Code className="w-6 h-6" /> Indie Hackers
                    </div>
                    <div className="flex items-center gap-2 text-xl lg:text-2xl font-semibold font-display">
                      <Cpu className="w-6 h-6" /> AI Startups
                    </div>
                    <div className="flex items-center gap-2 text-xl lg:text-2xl font-semibold font-display">
                      <Rocket className="w-6 h-6" /> SaaS Founders
                    </div>
                    <div className="flex items-center gap-2 text-xl lg:text-2xl font-semibold font-display">
                      <Hammer className="w-6 h-6" /> Builders
                    </div>
                    <div className="flex items-center gap-2 text-xl lg:text-2xl font-semibold font-display">
                      <Settings className="w-6 h-6" /> Operators
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Pain Point Reversal */}
          <section className="max-w-[1600px] mx-auto px-6 lg:px-12 animate-fade-up w-full mb-12 lg:mb-20" style={{ animationDelay: '0.4s' }}>
            <div className="text-center mb-12">
              <h2 className="lg:text-5xl text-3xl font-medium text-white tracking-tight font-display">
                Revenue Looks Good. <span className="text-neutral-500">Profit Tells the Truth.</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {/* Card 1 */}
              <div className="p-8 bg-neutral-900 border border-neutral-800 rounded-2xl hover:shadow-2xl transition-all duration-300 group card-hover-mono relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-neutral-800 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-neutral-700">
                    <Users className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Founders</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    You see revenue growing &mdash; but you don&apos;t know what it&apos;s costing you. ROKDA shows which users are silently draining your margins.
                  </p>
                </div>
              </div>
              
              {/* Card 2 */}
              <div className="p-8 bg-neutral-900 border border-neutral-800 rounded-2xl hover:shadow-2xl transition-all duration-300 group card-hover-mono relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-neutral-800 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-neutral-700">
                    <Box className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Product Teams</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    Every feature has a cost. APIs, compute, infra. We make those costs visible &mdash; per action, not guesses.
                  </p>
                </div>
              </div>
              
              {/* Card 3 */}
              <div className="p-8 bg-neutral-900 border border-neutral-800 rounded-2xl hover:shadow-2xl transition-all duration-300 group card-hover-mono relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-neutral-800 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-neutral-700">
                    <Activity className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Operators</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    Stop relying on spreadsheets that break at scale. Track real-time cost and profit without manual chaos.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Core Services Grid */}
          <section id="services" className="lg:px-12 lg:mb-20 max-w-[1600px] mx-auto mb-12 px-6">
            <h2 className="text-3xl lg:text-5xl font-medium text-white tracking-tight font-display mb-10 lg:mb-12">
              Your <span className="text-neutral-500">Money.</span> Fully Tracked.
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 auto-rows-fr">
              {/* Card 1 */}
              <div className="row-span-1 lg:row-span-2 group overflow-hidden lg:p-10 flex flex-col min-h-[500px] lg:min-h-full transition-transform hover:scale-[1.01] duration-300 bg-neutral-950 border-neutral-800 border rounded-[32px] p-6 relative justify-between card-hover-mono">
                {/* Visual Anchor (Top) */}
                <div className="z-20 mt-auto relative">
                  <div className="flex text-white bg-neutral-800/50 w-12 h-12 border border-neutral-700 rounded-2xl mb-6 backdrop-blur-md items-center justify-center group-hover:bg-white/10 group-hover:border-white/30 transition-colors">
                    <Activity className="w-6 h-6 group-hover:text-white text-neutral-400 transition-colors" strokeWidth={1.5} />
                  </div>
                  <h3 className="lg:text-3xl text-2xl font-semibold text-white font-display mb-3 tracking-tight">Real-Time Cost Tracking</h3>
                  <p className="text-neutral-400 mb-6 text-sm lg:text-base leading-relaxed max-w-sm">
                    Track cost at the exact moment it happens. Every API call, every action, every user.
                  </p>
                  <Link href="#" className="inline-flex items-center text-white font-medium text-sm hover:text-neutral-300 transition-colors group/link">
                    Explore SDK 
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
                
                <div className="flex-1 flex w-full mt-8 mb-8 relative items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-b from-neutral-800/20 to-transparent rounded-2xl pointer-events-none"></div>
                  
                  {/* Fake JSON/Code UI */}
                  <div className="transform group-hover:-translate-y-2 transition-transform duration-500 bg-black w-full max-w-[280px] z-10 rounded-xl p-5 relative shadow-2xl border border-neutral-800 group-hover:border-neutral-600">
                    <div className="flex gap-2 border-neutral-800 border-b mb-4 pb-3 items-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-neutral-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-neutral-700"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-neutral-700"></div>
                      <div className="text-[10px] text-neutral-500 font-mono ml-2">tracking_event.json</div>
                    </div>
                    <div className="space-y-3 font-mono text-[10px] text-neutral-400">
                      <div className="flex gap-2"><span className="text-neutral-300">&quot;action&quot;</span>: <span className="text-white">&quot;ai_call&quot;</span>,</div>
                      <div className="flex gap-2"><span className="text-neutral-300">&quot;cost&quot;</span>: <span className="text-emerald-400">0.82</span>,</div>
                      <div className="flex gap-2"><span className="text-neutral-300">&quot;user&quot;</span>: <span className="text-white">&quot;u_3421&quot;</span>,</div>
                      <div className="flex gap-2"><span className="text-neutral-300">&quot;status&quot;</span>: <span className="text-white">&quot;tracked&quot;</span></div>
                      
                      <div className="flex gap-3 bg-neutral-900 border-neutral-800 border rounded-lg mt-4 p-2 items-center">
                        <div className="h-6 w-6 rounded bg-neutral-800 text-white flex items-center justify-center shrink-0">
                          <CheckCircle className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 text-[9px] text-neutral-300">Logged to ROKDA</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="col-span-1 md:col-span-2 group overflow-hidden lg:p-10 min-h-[400px] flex flex-col md:flex-row transition-transform hover:scale-[1.01] duration-300 bg-neutral-950 border-neutral-800 border rounded-[32px] p-6 relative items-center justify-between card-hover-mono">
                <div className="relative z-20 flex flex-col h-full justify-between w-full md:w-1/2 mb-8 md:mb-0">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-neutral-800/50 border border-neutral-700 flex items-center justify-center mb-6 text-neutral-400 group-hover:bg-white/10 group-hover:border-white/30 group-hover:text-white transition-colors">
                      <GitMerge className="w-6 h-6" strokeWidth={1.5} />
                    </div>
                    <h3 className="lg:text-3xl text-2xl font-semibold text-white font-display mb-3 tracking-tight">Revenue Mapping</h3>
                    <p className="text-neutral-400 text-sm lg:text-base mb-6 leading-relaxed max-w-xs">
                      Bring in your revenue data and map it directly to users. No guessing. No assumptions.
                    </p>
                  </div>
                  <Link href="#" className="inline-flex items-center text-white font-medium text-sm hover:text-neutral-300 transition-colors group/link">
                    View Revenue Setup
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>

                <div className="relative w-full md:w-1/2 h-full min-h-[220px] flex items-center justify-end">
                  <div className="absolute right-[-20px] md:right-[-40px] w-[120%] md:w-[110%] group-hover:scale-105 group-hover:-rotate-1 transition-all duration-500 ease-out">
                    <div className="bg-black/80 backdrop-blur rounded-xl shadow-2xl border border-neutral-800 p-6">
                      <div className="space-y-4">
                        <div className="bg-neutral-900 p-4 rounded-lg border border-neutral-800 shadow-sm flex items-center justify-between">
                          <div className="text-xs font-mono text-neutral-400 flex items-center gap-2">
                            <User className="w-4 h-4 text-neutral-500" />
                            user_3421
                          </div>
                          <div className="flex-1 border-t border-dashed border-neutral-700 mx-4 relative flex items-center justify-end">
                            <ChevronRight className="w-4 h-4 text-neutral-600 -mr-2" />
                          </div>
                          <div className="text-sm font-bold text-emerald-400">₹2,499/month</div>
                        </div>
                        <div className="bg-neutral-900 p-4 rounded-lg border border-neutral-800 shadow-sm flex items-center justify-between opacity-50">
                          <div className="text-xs font-mono text-neutral-400 flex items-center gap-2">
                            <User className="w-4 h-4 text-neutral-500" />
                            user_8910
                          </div>
                          <div className="flex-1 border-t border-dashed border-neutral-700 mx-4 relative flex items-center justify-end">
                            <ChevronRight className="w-4 h-4 text-neutral-600 -mr-2" />
                          </div>
                          <div className="text-sm font-bold text-emerald-400">₹999/month</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="group overflow-hidden lg:p-10 flex flex-col min-h-[350px] transition-transform hover:scale-[1.01] duration-300 bg-neutral-950 border-neutral-800 border rounded-[32px] pt-6 pr-6 pb-6 pl-6 relative justify-between card-hover-mono">
                <div className="relative w-full h-32 mb-4">
                  <div className="absolute right-0 top-0 w-full flex justify-end">
                    <div className="bg-neutral-900 p-4 rounded-2xl shadow-sm text-sm text-white border border-neutral-700 font-mono w-fit transform group-hover:scale-105 transition-transform delay-75">
                      <span className="text-emerald-400 font-bold">profit</span> <span className="text-neutral-500">=</span> revenue <span className="text-red-400">-</span> cost
                    </div>
                  </div>
                </div>

                <div className="mt-auto relative z-20">
                  <div className="w-10 h-10 rounded-xl bg-neutral-800/50 border border-neutral-700 flex items-center justify-center mb-4 text-neutral-400 group-hover:bg-white/10 group-hover:border-white/30 group-hover:text-white transition-colors">
                    <Calculator className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="lg:text-2xl text-xl font-semibold text-white font-display mb-2 tracking-tight">Profit Engine</h3>
                  <p className="leading-relaxed text-sm text-neutral-400 mb-4">
                    ROKDA combines cost + revenue to show actual profit &mdash; per user, feature, and action.
                  </p>
                  <Link href="#" className="inline-flex items-center text-white font-semibold text-xs uppercase tracking-wide hover:text-neutral-300 transition-colors">
                    See Profit Logic <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>

              {/* Card 4 */}
              <div className="group relative overflow-hidden bg-neutral-950 border-neutral-800 border rounded-[32px] p-6 lg:p-10 flex flex-col justify-between min-h-[350px] transition-transform hover:scale-[1.01] duration-300 card-hover-mono">
                <div className="flex w-full h-32 relative justify-end">
                  <div className="relative transform rotate-3 group-hover:rotate-6 transition-transform duration-500 origin-bottom-right">
                    <div className="bg-black p-4 rounded-xl shadow-2xl border border-neutral-800 w-44">
                      <div className="flex justify-between items-end mb-3 border-b border-neutral-800 pb-2">
                        <div className="text-xs text-neutral-400">Net Profit</div>
                        <div className="text-sm font-bold text-emerald-400 flex items-center gap-1">↑ <TrendingUp className="w-3 h-3" /></div>
                      </div>
                      <div className="flex justify-between items-end">
                        <div className="text-xs text-neutral-400">Loss-Making Users</div>
                        <div className="text-sm font-bold text-red-400 flex items-center gap-1">↓ <TrendingDown className="w-3 h-3" /></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="z-20 mt-auto relative">
                  <div className="w-10 h-10 rounded-xl bg-neutral-800/50 border border-neutral-700 flex items-center justify-center mb-4 text-neutral-400 group-hover:bg-white/10 group-hover:border-white/30 group-hover:text-white transition-colors">
                    <LayoutDashboard className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="lg:text-2xl text-xl font-semibold text-white font-display mb-2 tracking-tight">Profit Dashboard</h3>
                  <p className="text-neutral-400 text-sm mb-4 leading-relaxed">
                    See what&apos;s working, what&apos;s bleeding, and where to fix it &mdash; instantly.
                  </p>
                  <Link href="#" className="inline-flex items-center text-white font-semibold text-xs uppercase tracking-wide hover:text-neutral-300 transition-colors">
                    View Dashboard <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>

            </div>
          </section>

          {/* Why ROKDA? */}
          <section className="lg:py-16 lg:px-12 max-w-[1600px] mr-auto ml-auto pt-12 pr-6 pb-12 pl-6">
            <div className="text-center max-w-4xl mx-auto space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 gap-x-8 gap-y-8">
                <div className="space-y-3">
                  <div className="mx-auto w-12 h-12 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center text-white mb-2">
                    <Eye className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Brutal Clarity</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">No vanity metrics. Just the truth &mdash; profit or loss.</p>
                </div>
                <div className="space-y-3">
                  <div className="mx-auto w-12 h-12 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center text-white mb-2 relative">
                    <Terminal className="w-6 h-6 relative z-10" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Built for Devs</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">Drop in an SDK. Start tracking in minutes. No complex setup.</p>
                </div>
                <div className="space-y-3">
                  <div className="mx-auto w-12 h-12 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center text-white mb-2">
                    <Clock className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Real-Time Awareness</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">Not monthly reports. Not delayed insights. Live financial visibility.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Footer CTA */}
          <section className="max-w-[1600px] mx-auto px-6 lg:px-12 my-12 lg:my-20">
            <div className="border border-neutral-800 hover:border-white/20 transition-colors bg-black rounded-[32px] p-[2px] shadow-[0_0_50px_rgba(255,255,255,0.02)]">
              <div className="lg:p-20 overflow-hidden text-center bg-black rounded-[30px] pt-12 pr-8 pb-12 pl-8 relative z-10">
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/50 to-transparent pointer-events-none"></div>
                <div className="relative z-20 max-w-3xl mx-auto space-y-8">
                  <h2 className="text-3xl lg:text-6xl leading-tight font-medium tracking-tight font-display text-white">
                    You&apos;re not profitable <br />
                    <span className="text-neutral-400">until you prove it.</span>
                  </h2>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                    <button className="font-medium px-8 py-4 rounded-full transition-transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.1)] bg-white text-black hover:bg-neutral-200 w-full sm:w-auto text-center justify-center flex">
                      Start Tracking Now
                    </button>
                  </div>
                </div>
                <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(255,255,255,0.8) 0%, transparent 20%), radial-gradient(circle at 90% 80%, rgba(255,255,255,0.8) 0%, transparent 20%)' }}></div>
              </div>
            </div>
          </section>

          <Footer />
        </div>
      </main>
    </div>
  );
}
