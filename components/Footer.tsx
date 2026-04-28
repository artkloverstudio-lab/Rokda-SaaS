import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="max-w-[1600px] mx-auto px-6 lg:px-12 pb-8 w-full bg-[#050505]">
      <div className="border rounded-3xl p-8 lg:p-12 shadow-sm bg-[#050505] border-neutral-800">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 justify-between">
          <div className="lg:w-1/3 space-y-5">
            <div className="flex gap-2 items-center">
              <img src="/Logo.png" alt="ROKDA Logo" className="h-8 w-auto" />
            </div>
            <p className="text-sm text-neutral-500 font-sans max-w-sm leading-relaxed">
              The financial awareness layer for software.<br />
              Track cost, understand profit, and build sustainably.
            </p>
          </div>
          <div className="flex flex-wrap gap-10 lg:gap-20 text-sm">
            <div className="space-y-4">
              <h3 className="text-xs uppercase font-semibold tracking-wider text-neutral-600">
                Platform
              </h3>
              <ul className="space-y-3 text-neutral-400">
                <li>
                  <Link href="/pricing" className="hover:text-white transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/insights" className="hover:text-white transition-colors">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-white transition-colors">
                    Docs
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xs uppercase font-semibold tracking-wider text-neutral-600">
                Company
              </h3>
              <ul className="space-y-3 text-neutral-400">
                <li>
                  <Link href="/about" className="flex items-center gap-2 hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="flex items-center gap-2 hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="flex items-center gap-2 hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xs uppercase font-semibold tracking-wider text-neutral-600">
                Social
              </h3>
              <ul className="space-y-3 text-neutral-400">
                <li>
                  <Link href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                    Twitter / X
                  </Link>
                </li>
                <li>
                  <Link href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                    LinkedIn
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs border-neutral-800 text-neutral-500">
          <p>© 2026 ROKDA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
