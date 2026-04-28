import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function ManifestoPage() {
  return (
    <div className="relative z-10 flex flex-col min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Header />
      <main className="flex-1 w-full pt-20 pb-24">
        <section className="w-full text-white relative border-b border-white/10">
          <div className="container max-w-7xl border-x border-white/10 mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between py-24 gap-12">
              <div className="flex-1">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight leading-[0.9]">
                  The <br />
                  <span className="text-zinc-500">Manifesto</span>
                </h1>
              </div>
              <div className="flex flex-col justify-end items-start lg:items-end lg:text-right max-w-md gap-12">
                <p className="text-zinc-400 text-lg leading-relaxed text-left lg:text-left">
                  Why we build. Why profit matters. Why awareness is the only way forward.
                </p>
                <div className="w-full flex justify-end">
                  <span className="text-sm text-zinc-500 font-mono">Ver 1.0 — April 2026</span>
                </div>
              </div>
            </div>
          </div>

          <div className="container max-w-7xl mx-auto border-x border-t border-white/10">
            <div className="p-8 md:p-24 max-w-4xl mx-auto space-y-16">
              <div className="space-y-8">
                <h2 className="text-4xl font-display uppercase tracking-tight text-white">01. Profit is Freedom</h2>
                <p className="text-zinc-400 text-xl leading-relaxed">
                  Revenue is vanity. Profit is sanity. Without profitability, you are beholden to external forces. 
                  We believe in the power of independent, sustainable software companies.
                </p>
              </div>

              <div className="space-y-8">
                <h2 className="text-4xl font-display uppercase tracking-tight text-white">02. Awareness is Control</h2>
                <p className="text-zinc-400 text-xl leading-relaxed">
                  You cannot fix what you do not measure. Most founders are flying blind, unaware of their true margins 
                  until it&apos;s too late. ROKDA is the instrument cluster for your SaaS cockpit.
                </p>
              </div>

              <div className="space-y-8">
                <h2 className="text-4xl font-display uppercase tracking-tight text-white">03. Build for Value, Not Valuation</h2>
                <p className="text-zinc-400 text-xl leading-relaxed">
                  The valuation era is fading. The profitability era is here. We build tools for those who want to 
                  create lasting value, not just quick exits.
                </p>
              </div>
              
              <div className="pt-16 border-t border-white/10 text-center">
                <p className="text-2xl font-medium text-white italic">
                  &ldquo;Build it to last. Track it to thrive.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
