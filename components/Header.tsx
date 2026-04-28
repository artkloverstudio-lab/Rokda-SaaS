import React from 'react';
import Link from 'next/link';
import { Calculator } from 'lucide-react';
import Image from 'next/image';

export function Header() {
  return (
    <header className="w-full flex justify-center pt-6 px-4 absolute top-0 z-50">
      <nav className="bg-[#18181b]/70 backdrop-blur-xl border border-white/5 rounded-full px-5 py-2.5 flex items-center justify-between w-full max-w-2xl shadow-2xl">
        <Link href="/" className="flex items-center gap-3 cursor-pointer group">
          <div className="flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform duration-300">
            {/* User requested to use their logo image */}
            <Image 
              src="/Logo.png" 
              alt="ROKDA Logo" 
              width={100} 
              height={28} 
              className="h-7 w-auto object-contain"
              priority
            />
          </div>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/pricing"
            className="text-xs font-medium text-[#888888] hover:text-white transition-colors duration-200 hidden sm:block"
          >
            Pricing
          </Link>
          <Link
            href="/insights"
            className="text-xs font-medium text-[#888888] hover:text-white transition-colors duration-200 hidden sm:block"
          >
            Insights
          </Link>
          <Link
            href="/docs"
            className="text-xs font-medium text-[#888888] hover:text-white transition-colors duration-200 hidden sm:block"
          >
            Docs
          </Link>
          <div className="w-px h-4 bg-white/10 mx-2 hidden sm:block"></div>
          <Link
            href="/wishlist"
            className="text-xs font-medium text-[#888888] hover:text-white transition-colors duration-200"
          >
            Wishlist
          </Link>
        </div>
      </nav>
    </header>
  );
}
