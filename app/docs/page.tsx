import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { FileText, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function DocsComingSoon() {
  return (
    <div className="relative z-10 flex flex-col min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Header />
      
      <main className="flex-1 w-full relative overflow-hidden flex flex-col">
        {/* Animated Shader Background */}
        <div className="absolute inset-0 pointer-events-none">
          <AnimatedBackground />
        </div>

        {/* Content Section */}
        <section className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 py-32">
          <div className="max-w-4xl w-full border-x border-white/10 mx-auto py-24 text-center">
            <div className="mb-8 flex justify-center">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                <FileText className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-display uppercase tracking-tight leading-[0.9] mb-8">
              Documentation <br />
              <span className="text-zinc-600 italic">Coming Soon</span>
            </h1>
            
            <p className="text-zinc-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-12">
              We&apos;re currently architecturalizing the most comprehensive guide to SaaS profitability. 
              The SDK docs, API references, and best practices are arriving shortly.
            </p>

            <Link 
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all rounded-full"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>

          {/* Decorative Grid Marker */}
          <div className="container max-w-7xl border-x border-t border-white/10 mx-auto py-12 flex justify-between px-12 mt-auto">
            <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">ROKDA Docs v0.1</span>
            <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">ETA: Q2 2026</span>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
