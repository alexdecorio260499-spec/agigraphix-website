import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { SelectedWorkGallery } from "@/components/home/SelectedWorkGallery";

export default function Home() {
  return (
    <>
      {/* 1. HERO SECTION WITH 8K HQ PHOTO ENDING AT MIDDLE OF 4 SERVICE CARDS */}
      <HeroSection />

      {/* 2. SELECTED WORK / PREVIOUS WORK GALLERY (Clicking opens category picture slider) */}
      <SelectedWorkGallery />

      {/* 3. FINAL CTA & STATS — Fits exactly with footer in one viewport on desktop */}
      <section className="relative min-h-0 md:h-[calc(100vh-120px)] flex flex-col justify-center items-center py-6 sm:py-8 bg-agigraphix-black text-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center opacity-25 mix-blend-overlay"
          style={{ backgroundImage: "url('/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Cut_Out_Letters/signage-cut-out-letters-009.webp')" }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-agigraphix-black to-transparent" />
        
        {/* Compact, focused container (max-w-2xl) */}
        <div className="container mx-auto px-6 max-w-2xl relative z-10 flex flex-col items-center justify-center">
          <div className="mb-6 sm:mb-8 w-full max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter text-white mb-2 leading-tight">
              Have a project <br /> in mind?
            </h2>
            <p className="text-xs sm:text-sm font-medium text-white/80 mb-4 sm:mb-5">
              Let&apos;s make it visible.
            </p>
            <Link 
              href="/contact" 
              className="px-6 py-2.5 sm:px-7 sm:py-3 bg-agigraphix-red text-white font-bold rounded text-xs sm:text-sm hover:bg-red-700 transition-colors inline-flex items-center shadow-lg"
            >
              Start a Project <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="w-full border-t border-white/20 pt-4 sm:pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center sm:text-left">
              {[
                { stat: "25+ YEARS", desc: "Industry experience" },
                { stat: "BESPOKE", desc: "Tailored to your project" },
                { stat: "IN-HOUSE PRODUCTION", desc: "From concept to finished product" },
                { stat: "PRECISION", desc: "Modern equipment & techniques" },
              ].map((item, i) => (
                <div key={i} className="text-center sm:text-left">
                  <div className="w-7 h-0.5 bg-agigraphix-red mb-1.5 mx-auto sm:mx-0" />
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wide mb-0.5 text-white leading-tight">{item.stat}</h3>
                  <p className="text-[10px] sm:text-xs text-white/60 leading-snug">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
