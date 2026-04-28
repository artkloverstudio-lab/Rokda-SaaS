import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function TermsPage() {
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
                  Terms of <br />
                  <span className="text-zinc-500">Service</span>
                </h1>
              </div>
              <div className="flex flex-col justify-end items-start lg:items-end lg:text-right max-w-md gap-12">
                <p className="text-zinc-400 text-lg leading-relaxed text-left lg:text-left">
                  The rules of the game. Clear, honest, and legally binding.
                </p>
                <div className="w-full flex justify-end">
                  <span className="text-sm text-zinc-500 font-mono">Effective: April 2026</span>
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
                  {['Acceptance', 'Account', 'Payment', 'Liability', 'Termination'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="block text-[10px] uppercase tracking-widest font-mono text-zinc-500 hover:text-white transition-colors">
                      {item}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-9 p-8 md:p-12 group transition-colors">
                <div className="prose prose-invert prose-zinc max-w-none space-y-16">
                  
                  <section id="acceptance">
                    <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">01 — Acceptance</span>
                    <h2 className="text-3xl font-normal mb-8 uppercase font-display tracking-tight text-white">Legal Agreement</h2>
                    <p className="text-zinc-400 leading-relaxed">
                      By accessing ROKDA, you agree to be bound by these Terms. If you do not agree to all of the terms and conditions, you must not use our services.
                    </p>
                  </section>

                  <section id="account">
                    <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">02 — Account</span>
                    <h2 className="text-3xl font-normal mb-8 uppercase font-display tracking-tight text-white">Your Responsibilities</h2>
                    <p className="text-zinc-400 leading-relaxed">
                      You are responsible for maintaining the security of your account and SDK keys. ROKDA cannot and will not be liable for any loss or damage from your failure to comply with this security obligation.
                    </p>
                  </section>

                  <section id="payment">
                    <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">03 — Payment</span>
                    <h2 className="text-3xl font-normal mb-8 uppercase font-display tracking-tight text-white">Billing & Fees</h2>
                    <p className="text-zinc-400 leading-relaxed">
                      Fees are based on the plan selected. For usage-based tiers (Growth/Scale), we calculate &ldquo;tracked costs&rdquo; at the end of each billing cycle. You agree to pay the calculated total via the provided payment method.
                    </p>
                  </section>

                  <section id="liability">
                    <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">04 — Liability</span>
                    <h2 className="text-3xl font-normal mb-8 uppercase font-display tracking-tight text-white">Limit of Liability</h2>
                    <p className="text-zinc-400 leading-relaxed">
                      ROKDA provides insights based on the data you provide. We are not liable for any financial decisions made based on our analysis. Use ROKDA as a tool, not as the sole source of financial truth.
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
