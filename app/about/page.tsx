import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function AboutPage() {
  return (
    <div className="relative z-10 flex flex-col min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Header />
      <main className="flex-1 w-full pt-20 pb-24">
        <section className="w-full text-white relative border-b border-white/10">
          {/* Top Header Section */}
          <div className="container max-w-7xl border-x border-white/10 mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between py-24 gap-12">
              <div className="flex-1">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight leading-[0.9]">
                  About <br />
                  <span className="text-zinc-500">Rokda</span>
                </h1>
              </div>
              <div className="flex flex-col justify-end items-start lg:items-end lg:text-right max-w-md gap-12">
                <p className="text-zinc-400 text-lg leading-relaxed text-left lg:text-left">
                  We believe every SaaS founder deserves to know their real numbers. No vanity, no guesswork, just pure profitability.
                </p>
                <div className="w-full flex justify-end">
                  <span className="text-sm text-zinc-500 font-mono">Founded: 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="container max-w-7xl mx-auto border-x border-t border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              
              <div className="p-8 md:p-12 space-y-12">
                <div>
                  <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">01 — The Problem</span>
                  <h2 className="text-3xl font-normal mb-8 uppercase font-display tracking-tight text-white italic">Spreadsheets are failing us.</h2>
                  <p className="text-zinc-400 leading-relaxed text-sm">
                    In the modern SaaS stack, costs are dynamic. API tokens, GPU compute, database reads, and third-party webhooks are all usage-based. 
                    Tracking these in a static spreadsheet leads to inaccurate margins and silent burn.
                  </p>
                </div>
                
                <div>
                  <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">02 — The Mission</span>
                  <h2 className="text-3xl font-normal mb-8 uppercase font-display tracking-tight text-white italic">Brutal transparency.</h2>
                  <p className="text-zinc-400 leading-relaxed text-sm">
                    ROKDA was built to be the financial awareness layer of your software. We map real-time infrastructure costs directly to your revenue, 
                    showing you exactly which users and features are truly profitable.
                  </p>
                </div>
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-between bg-white/[0.01]">
                <div>
                  <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-12 font-mono">03 — Our Philosophy</span>
                  <p className="text-2xl md:text-3xl font-medium text-white leading-tight mb-12">
                    &ldquo;Revenue is a vanity metric. <br />
                    Profit is the only truth. <br />
                    Awareness is the only path.&rdquo;
                  </p>
                </div>

                <div className="space-y-8 pt-12 border-t border-white/10">
                  <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono">Core Principles</p>
                  <ul className="space-y-4 text-xs text-zinc-300 font-mono">
                    <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Developer-First Integration</li>
                    <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span> Real-Time Unit Economics</li>
                    <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> Privacy by Default</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
