import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function CareersPage() {
  return (
    <div className="relative z-10 flex flex-col min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Header />
      <main className="flex-1 w-full pt-20 pb-24">
        <section className="w-full text-white relative border-b border-white/10">
          <div className="container max-w-7xl border-x border-white/10 mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between py-24 gap-12">
              <div className="flex-1">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight leading-[0.9]">
                  Join the <br />
                  <span className="text-zinc-500">Mission</span>
                </h1>
              </div>
              <div className="flex flex-col justify-end items-start lg:items-end lg:text-right max-w-md gap-12">
                <p className="text-zinc-400 text-lg leading-relaxed text-left lg:text-left">
                  We&apos;re looking for designers, engineers, and operators who are obsessed with the truth.
                </p>
                <div className="w-full flex justify-end">
                  <span className="text-sm text-zinc-500 font-mono">Openings: 0</span>
                </div>
              </div>
            </div>
          </div>

          <div className="container max-w-7xl mx-auto border-x border-t border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              <div className="p-8 md:p-12 space-y-8">
                <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">Work Culture</span>
                <h2 className="text-3xl font-display uppercase tracking-tight text-white italic">Truth over ego.</h2>
                <p className="text-zinc-400 leading-relaxed text-sm">
                  We value brutal honesty, radical transparency, and ownership. We are a remote-first, async-heavy team that 
                  focuses on output rather than hours.
                </p>
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-center bg-white/[0.01]">
                <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-12 font-mono">Open Positions</span>
                <div className="p-8 border border-white/10 rounded-2xl text-center space-y-4">
                  <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">No active openings</p>
                  <p className="text-zinc-400 text-sm">We are not hiring right now, but we are always looking for exceptional talent. If you believe you belong at ROKDA, reach out.</p>
                  <div className="pt-4">
                    <a href="mailto:careers@rokda.app" className="text-white text-[10px] uppercase tracking-widest font-mono border-b border-white hover:text-zinc-400 transition-colors">
                      talents@rokda.app
                    </a>
                  </div>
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
