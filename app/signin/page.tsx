import React from 'react';
import Link from 'next/link';

export default function SignInPage() {
  return (
    <div className="relative z-10 flex flex-col min-h-screen bg-black items-center justify-center p-6">
      <div className="fixed grid-lines w-full h-[100vh] top-0 right-0 left-0 pointer-events-none z-0 border-none bg-black"></div>
      
      <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 p-8 rounded-3xl shadow-[0_0_50px_rgba(255,255,255,0.02)] relative z-10">
        <div className="flex justify-center mb-8">
            <Link href="/" className="text-2xl font-bold tracking-tighter font-display text-white">
                ROK<span className="text-neutral-600">DA</span>
            </Link>
        </div>
        
        <h1 className="text-2xl font-semibold text-white mb-2 text-center tracking-tight">Welcome back</h1>
        <p className="text-neutral-400 text-sm text-center mb-8">Enter your details to access your dashboard.</p>
        
        <form className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider" htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              placeholder="you@company.com" 
              className="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neutral-500 transition-colors"
            />
          </div>
          <div className="space-y-2 pb-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider" htmlFor="password">Password</label>
              <Link href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Forgot?</Link>
            </div>
            <input 
              type="password" 
              id="password" 
              placeholder="••••••••" 
              className="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neutral-500 transition-colors"
            />
          </div>
          
          <button type="button" className="w-full bg-white text-black font-medium text-sm py-3 rounded-xl hover:bg-neutral-200 transition-colors hover:scale-[1.01] active:scale-[0.99] duration-200 shadow-lg">
            Sign In
          </button>
        </form>
        
        <div className="mt-8 text-center text-sm text-neutral-500">
          Not tracking yet? <Link href="/" className="text-white hover:underline underline-offset-4">Get started</Link>
        </div>
      </div>
    </div>
  );
}
