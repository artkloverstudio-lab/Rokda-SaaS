'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ArrowRight, ChevronRight } from 'lucide-react';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  const calculatePrice = (monthlyPrice: number) => {
    if (monthlyPrice === 0) return 0;
    const price = isAnnual ? monthlyPrice * 0.8 : monthlyPrice;
    return Math.floor(price);
  };

  return (
    <div className="relative z-10 flex flex-col min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Header />
      <main className="flex-1 w-full pt-20 pb-24">
        <section className="w-full text-white relative border-b border-white/10">
          {/* Top Header Section */}
          <div className="container max-w-7xl border-x border-white/10 mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between py-24 gap-12">
              {/* Main Title */}
              <div className="flex-1">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight leading-[0.9]">
                  Simple pricing <br />
                  <span className="text-zinc-600">that scales</span>
                </h1>
              </div>

              {/* Right Description & Counter */}
              <div className="flex flex-col justify-end items-start lg:items-end lg:text-right max-w-md gap-12">
                <div className="flex flex-col items-start lg:items-end gap-6 w-full">
                  <p className="text-zinc-400 text-lg leading-relaxed text-left lg:text-left">
                    We charge a small fraction of the costs we help you track and optimize. No guesswork. No surprises.
                  </p>
                  
                  {/* Billing Toggle */}
                  <div className="flex items-center gap-4 bg-zinc-900/50 border border-white/10 p-1 rounded-full">
                    <button 
                      onClick={() => setIsAnnual(false)}
                      className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${!isAnnual ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
                    >
                      Monthly
                    </button>
                    <button 
                      onClick={() => setIsAnnual(true)}
                      className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all relative ${isAnnual ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}
                    >
                      Annual
                      <span className="absolute -top-2 -right-2 bg-emerald-500 text-[8px] text-white px-2 py-0.5 rounded-full font-mono tracking-tighter">
                        -20%
                      </span>
                    </button>
                  </div>
                </div>
                <div className="w-full flex justify-end mt-8">
                  <span className="text-sm text-zinc-500 font-mono">003 — 003</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="container max-w-7xl mx-auto border-x border-t border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              
              {/* Plan 1: Starter */}
              <div className="flex flex-col p-8 md:p-12 h-full group hover:bg-white/[0.02] transition-colors">
                <div className="mb-16">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">Tier 01</span>
                  </div>
                  <h2 className="text-3xl font-normal mb-6 uppercase font-display tracking-tight">Starter</h2>
                  <p className="text-zinc-400 leading-relaxed text-sm">
                    For early-stage builders getting started. Track up to ₹25,000/month in costs.
                  </p>
                </div>

                <div className="border-t border-white/10 pt-12">
                  <div className="space-y-12">
                    <div>
                      <div className="mb-8">
                        <div className="text-4xl lg:text-5xl font-normal tracking-tight font-display mb-1">
                          ₹0
                        </div>
                        <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">
                          {isAnnual ? 'Billed Annually' : 'Billed Monthly'}
                        </div>
                      </div>
                      <button className="w-full py-4 px-6 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors mb-12">
                        Start Free
                      </button>

                      <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">
                        Includes
                      </span>
                      <ul className="space-y-4 text-sm text-zinc-300 font-mono">
                        <li className="flex items-start gap-3">
                          <span className="text-zinc-600">—</span>
                          Basic cost breakdown
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-zinc-600">—</span>
                          Limited insights
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-zinc-600">—</span>
                          Community support
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Plan 2: Growth */}
              <div className="flex flex-col p-8 md:p-12 h-full group hover:bg-white/[0.02] transition-colors bg-white/[0.01]">
                <div className="mb-16">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                      <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">Tier 02</span>
                    </div>
                    <span className="text-[10px] bg-white text-black px-2 py-0.5 font-bold uppercase tracking-tighter">Most Popular</span>
                  </div>
                  <h2 className="text-3xl font-normal mb-6 uppercase font-display tracking-tight">Growth</h2>
                  <p className="text-zinc-400 leading-relaxed text-sm">
                    Best for growing SaaS with real usage. Per-user profit insights & feature-level breakdown.
                  </p>
                </div>

                <div className="border-t border-white/10 pt-12">
                  <div className="space-y-12">
                    <div>
                      <div className="mb-8">
                        <div className="text-4xl lg:text-5xl font-normal tracking-tight font-display mb-1">
                          ₹{calculatePrice(2999).toLocaleString()}<span className="text-lg text-zinc-600 font-mono">*</span>
                        </div>
                        <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">
                          {isAnnual ? 'Billed Annually' : 'Billed Monthly'}
                        </div>
                      </div>
                      <button className="w-full py-4 px-6 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors mb-12">
                        Select Growth
                      </button>

                      <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">
                        Pricing Model
                      </span>
                      <div className="text-xs text-zinc-400 font-mono space-y-2 mb-12">
                        <p>₹{calculatePrice(2999).toLocaleString()}/mo base fee</p>
                        <p className="text-emerald-400">+ 1% of tracked costs</p>
                        <div className="pt-4 border-t border-white/5 opacity-50">
                          <p className="text-[9px] uppercase mb-1">Example:</p>
                          <p>₹1L Costs = ₹{(calculatePrice(2999) + 1000).toLocaleString()} total</p>
                        </div>
                      </div>

                      <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">
                        Includes
                      </span>
                      <ul className="space-y-4 text-sm text-zinc-300 font-mono">
                        <li className="flex items-start gap-3">
                          <span className="text-zinc-600">—</span>
                          Per-user profit insights
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-zinc-600">—</span>
                          Feature-level cost breakdown
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-zinc-600">—</span>
                          Real-time tracking
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-zinc-600">—</span>
                          Alerts on cost spikes
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Plan 3: Scale */}
              <div className="flex flex-col p-8 md:p-12 h-full group hover:bg-white/[0.02] transition-colors">
                <div className="mb-16">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">Tier 03</span>
                  </div>
                  <h2 className="text-3xl font-normal mb-6 uppercase font-display tracking-tight">Scale</h2>
                  <p className="text-zinc-400 leading-relaxed text-sm">
                    Built for high-scale, cost-heavy products. Unlimited tracking & custom models.
                  </p>
                </div>

                <div className="border-t border-white/10 pt-12">
                  <div className="space-y-12">
                    <div>
                      <div className="mb-8">
                        <div className="text-4xl lg:text-5xl font-normal tracking-tight font-display mb-1">
                          ₹{calculatePrice(9999).toLocaleString()}<span className="text-lg text-zinc-600 font-mono">*</span>
                        </div>
                        <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">
                          {isAnnual ? 'Billed Annually' : 'Billed Monthly'}
                        </div>
                      </div>
                      <button className="w-full py-4 px-6 bg-zinc-900 border border-white/10 text-white text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors mb-12">
                        Contact Sales
                      </button>

                      <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">
                        Pricing Model
                      </span>
                      <div className="text-xs text-zinc-400 font-mono space-y-2 mb-12">
                        <p>₹{calculatePrice(9999).toLocaleString()}/mo base fee</p>
                        <p className="text-emerald-400">+ 0.5% of tracked costs</p>
                        <div className="pt-4 border-t border-white/5 opacity-50">
                          <p className="text-[9px] uppercase mb-1">Example:</p>
                          <p>₹10L Costs = ₹{(calculatePrice(9999) + 5000).toLocaleString()} total</p>
                        </div>
                      </div>

                      <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">
                        Includes
                      </span>
                      <ul className="space-y-4 text-sm text-zinc-300 font-mono">
                        <li className="flex items-start gap-3">
                          <span className="text-zinc-600">—</span>
                          Unlimited cost tracking
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-zinc-600">—</span>
                          Advanced analytics
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-zinc-600">—</span>
                          Custom cost models
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-zinc-600">—</span>
                          Team access & Priority support
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Clarification & Positioning Section */}
        <section className="w-full border-b border-white/10">
          <div className="container max-w-7xl border-x border-white/10 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              <div className="p-8 md:p-12">
                <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-8 font-mono">Definition</span>
                <h3 className="text-2xl font-display uppercase tracking-tight mb-6 italic">What are &ldquo;tracked costs&rdquo;?</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                  We only charge based on the costs we track for you, such as AI/API usage (tokens, calls), 
                  Email, SMS, notifications, third-party services, and usage-based infrastructure.
                </p>
                <div className="text-emerald-400 font-mono text-xs uppercase tracking-widest">
                  We do not charge based on your revenue.
                </div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-8 font-mono">Philosophy</span>
                <p className="text-xl md:text-2xl font-medium text-white leading-tight">
                  &ldquo;We don&apos;t take a cut of your revenue. <br />
                  We help you understand your costs—and charge a small fraction of that.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Line Section */}
        <section className="w-full">
          <div className="container max-w-7xl border-x border-white/10 mx-auto">
            <div className="py-24 px-8 md:px-12 text-center">
              <p className="text-2xl md:text-4xl text-zinc-500 font-medium leading-tight max-w-4xl mx-auto">
                If your product is spending <span className="text-white">₹5L/month</span> and you don&apos;t know where it&apos;s going, 
                that&apos;s a <span className="text-white underline decoration-red-500 decoration-4 underline-offset-8">bigger problem</span> than paying us ₹5K to find out.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
