'use client';

import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Sparkles, Gift, ShieldCheck, Zap } from 'lucide-react';
import { useState } from 'react';
import { submitToWishlist } from './actions';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

export default function WishlistPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      costRange: formData.get('costRange') as string,
    };

    if (!data.costRange) {
      setError('Please select a cost range.');
      setIsSubmitting(false);
      return;
    }

    const result = await submitToWishlist(data);
    
    if (result.success) {
      setIsSuccess(true);
    } else {
      setError(result.message || 'Something went wrong.');
    }
    setIsSubmitting(false);
  }

  return (
    <div className="relative z-10 flex flex-col min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Header />
      
      <main className="flex-1 w-full relative overflow-hidden flex flex-col">
        {/* Background Layer: Warm Nature Daytime Image with 60% blur & film grain */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 opacity-60 scale-110 blur-[80px]"
            style={{ 
              backgroundImage: 'url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2000&auto=format&fit=crop")' 
            }}
          />
          {/* Film Grain Overlay - Higher Intensity */}
          <div className="absolute inset-0 opacity-20 mix-blend-soft-light pointer-events-none" 
               style={{ 
                 backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
                 backgroundSize: '200px 200px'
               }}></div>
          {/* Subtle Dark Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Content Section */}
        <section className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 py-32">
          <div className="container max-w-7xl border-x border-white/10 mx-auto">
            
            {/* Header Content */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between py-24 px-8 md:px-12 gap-12 border-b border-white/10">
              <div className="flex-1">
                <div className="mb-8 flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500 italic">Early Access Program</span>
                </div>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight leading-[0.9]">
                  Booking <br />
                  <span className="text-zinc-500">Waitlist</span>
                </h1>
              </div>
              <div className="max-w-md space-y-6">
                <p className="text-zinc-400 text-lg leading-relaxed">
                  Secure your spot for the official ROKDA release. We are onboarding founders in cohorts to ensure a white-glove setup experience.
                </p>
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  <Gift className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Early Adopter Bonus: 2 Months Free</span>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              <div className="p-8 md:p-12 space-y-12">
                <div>
                  <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-mono">01 — The Offer</span>
                  <h2 className="text-3xl font-normal mb-8 uppercase font-display tracking-tight text-white">Why Join Early?</h2>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="mt-1"><ShieldCheck className="w-5 h-5 text-zinc-500" /></div>
                      <div>
                        <h4 className="text-white font-medium mb-1">Guaranteed Pricing</h4>
                        <p className="text-zinc-500 text-sm leading-relaxed">Lock in current base rates forever. No future price hikes for early adopters.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="mt-1"><Zap className="w-5 h-5 text-zinc-500" /></div>
                      <div>
                        <h4 className="text-white font-medium mb-1">Priority Support</h4>
                        <p className="text-zinc-500 text-sm leading-relaxed">Direct access to the engineering team for custom integration logic.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="mt-1"><Gift className="w-5 h-5 text-zinc-500" /></div>
                      <div>
                        <h4 className="text-white font-medium mb-1">2 Months Free</h4>
                        <p className="text-zinc-500 text-sm leading-relaxed">Get 2 months of any premium plan (Growth or Scale) completely on us.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* The Wishlist Form */}
              <div className="p-8 md:p-12 bg-white/[0.01]">
                <span className="block text-zinc-500 text-[10px] uppercase tracking-widest mb-12 font-mono">02 — Reservation</span>
                
                {isSuccess ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-fade-up">
                    <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-emerald-400" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-display uppercase tracking-tight">You&apos;re on the list.</h3>
                      <p className="text-zinc-400 text-sm">We&apos;ll reach out soon with your early adopter credentials.</p>
                    </div>
                    <button 
                      onClick={() => setIsSuccess(false)}
                      className="text-[10px] uppercase tracking-widest font-mono text-zinc-500 hover:text-white transition-colors"
                    >
                      Submit another reservation
                    </button>
                  </div>
                ) : (
                  <form className="space-y-8" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono px-1">Founder / Company Name</label>
                      <input 
                        name="name"
                        type="text" 
                        required
                        placeholder="e.g. Acme SaaS"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-white/30 transition-colors placeholder:text-zinc-600"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono px-1">Work Email</label>
                      <input 
                        name="email"
                        type="email" 
                        required
                        placeholder="founder@acme.com"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-white/30 transition-colors placeholder:text-zinc-600"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono px-1">Estimated Monthly Costs</label>
                      <Select name="costRange" required>
                        <SelectTrigger className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-7 text-sm focus:ring-0 focus:ring-offset-0 focus:border-white/30 transition-colors text-zinc-400">
                          <SelectValue placeholder="Select Range" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-white/10 text-white">
                          <SelectItem value="under-50k">Under ₹50k / mo</SelectItem>
                          <SelectItem value="50k-2l">₹50k - ₹2L / mo</SelectItem>
                          <SelectItem value="2l-10l">₹2L - ₹10L / mo</SelectItem>
                          <SelectItem value="over-10l">Over ₹10L / mo</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {error && <p className="text-red-400 text-[10px] uppercase font-mono tracking-widest">{error}</p>}

                    <button 
                      disabled={isSubmitting}
                      className="w-full py-5 px-6 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all rounded-xl flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                      {isSubmitting ? 'Reserving...' : 'Reserve My Spot'}
                      <Sparkles className="w-3.5 h-3.5" />
                    </button>
                    
                    <p className="text-center text-[10px] text-zinc-600 font-mono uppercase tracking-tighter">
                      Limited spots available for the Q2 release cohort.
                    </p>
                  </form>
                )}
              </div>
            </div>
            {/* Bottom Marker */}
            <div className="py-12 border-t border-white/10 flex justify-between px-12">
              <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">ROKDA Launch HQ</span>
              <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">Release Date: June 2026</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
