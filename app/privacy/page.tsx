import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function PrivacyPage() {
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
                  Privacy <br />
                  <span className="text-zinc-500">Policy</span>
                </h1>
              </div>
              <div className="flex flex-col justify-end items-start lg:items-end lg:text-right max-w-md gap-12">
                <p className="text-zinc-400 text-lg leading-relaxed text-left lg:text-left">
                  How we handle your data, your costs, and your privacy. Transparency is our baseline.
                </p>
                <div className="w-full flex justify-end">
                  <span className="text-sm text-zinc-500 font-mono">Last Updated: April 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="container max-w-7xl mx-auto border-x border-t border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              
              {/* Sidebar Navigation */}
              <div className="lg:col-span-3 p-8 md:p-12 hidden lg:block sticky top-20 h-fit">
                <nav className="space-y-6">
                  {['Overview', 'Data Collection', 'Usage', 'Security', 'Rights'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="block text-[10px] uppercase tracking-widest font-mono text-zinc-500 hover:text-white transition-colors">
                      {item}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-9 p-8 md:p-12 group transition-colors">
                <div className="prose prose-invert prose-zinc max-w-none space-y-16">
                  
                  <section id="overview">
                    <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">01 — Overview</span>
                    <h2 className="text-3xl font-normal mb-8 uppercase font-display tracking-tight text-white">Introduction</h2>
                    <p className="text-zinc-400 leading-relaxed">
                      At ROKDA, we understand that your financial data is your most sensitive asset. Our privacy policy is designed with a single goal: to protect your data while providing you with the insights you need to build a profitable business.
                    </p>
                  </section>

                  <section id="data-collection">
                    <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">02 — Data Collection</span>
                    <h2 className="text-3xl font-normal mb-8 uppercase font-display tracking-tight text-white">What we track</h2>
                    <p className="text-zinc-400 leading-relaxed mb-6">
                      To provide real-time cost analysis, we collect:
                    </p>
                    <ul className="space-y-4 text-sm text-zinc-300 font-mono list-none p-0">
                      <li className="flex items-start gap-3"><span className="text-zinc-600">—</span> API usage metadata (tokens, endpoints)</li>
                      <li className="flex items-start gap-3"><span className="text-zinc-600">—</span> User identifiers (obfuscated by default)</li>
                      <li className="flex items-start gap-3"><span className="text-zinc-600">—</span> Infrastructure cost events</li>
                    </ul>
                  </section>

                  <section id="usage">
                    <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">03 — Usage</span>
                    <h2 className="text-3xl font-normal mb-8 uppercase font-display tracking-tight text-white">How we use it</h2>
                    <p className="text-zinc-400 leading-relaxed">
                      Your data is exclusively used to generate your profitability reports. We do not sell your data to third parties, nor do we use it to train external models without your explicit consent.
                    </p>
                  </section>

                  <section id="security">
                    <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">04 — Security</span>
                    <h2 className="text-3xl font-normal mb-8 uppercase font-display tracking-tight text-white">Safety First</h2>
                    <p className="text-zinc-400 leading-relaxed">
                      All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Access to production databases is strictly limited to essential systems and monitored 24/7.
                    </p>
                  </section>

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
