"use client";

import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-agigraphix-black text-white/60 py-4 border-t border-white/10 text-xs">
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between gap-6 whitespace-nowrap overflow-x-auto">
        <div className="flex items-center gap-x-3 shrink-0">
          <Link href="/" className="shrink-0 flex items-center group py-0.5" aria-label="Agigraphix Ltd Home">
            <Image
              src="/images/agigraphix-logo.svg"
              alt="Agigraphix Ltd"
              width={140}
              height={25}
              className="h-5 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </Link>
          <span className="text-white/20">|</span>
          <span className="hidden md:inline">Visual Communication Solutions</span>
          <span className="hidden md:inline text-white/20">|</span>
          <span>6 Wellington Street, Rose-Hill, Mauritius</span>
          <span className="text-white/20">|</span>
          <span>+230 465 1111</span>
          <span className="text-white/20">|</span>
          <span>hello@agigraphix.mu</span>
        </div>
        
        <div className="flex items-center gap-x-3 shrink-0">
          <span>© 2026 Agigraphix Ltd. All rights reserved.</span>
          <span className="text-white/20">|</span>
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <span className="text-white/20">|</span>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
