import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function ProductPage() {
  return (
    <div className="relative z-10 flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 w-full pt-32 pb-24 px-6 lg:px-12 max-w-[1000px] mx-auto text-center mt-12">
        <h1 className="text-4xl md:text-5xl font-instrument mb-6 text-white tracking-tight">Product Features</h1>
        <p className="text-neutral-400 mb-12 text-lg">ROKDA gives you every tool you need to understand where your money is going.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="p-8 bg-neutral-900 border border-neutral-800 rounded-2xl group hover:border-white/20 transition-colors">
            <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">Live Cost Telemetry</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">Stream your infra, API, and LLM costs in real-time as users make requests. No wait times.</p>
          </div>
          <div className="p-8 bg-neutral-900 border border-neutral-800 rounded-2xl group hover:border-white/20 transition-colors">
            <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">User Profit Margins</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">Automatically calculate MRR vs. Cost-to-Serve per user, instantly identifying your most expensive clients.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
