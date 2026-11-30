import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[calc(100vh-88px)] flex flex-col justify-center overflow-hidden bg-agigraphix-black text-white py-16 md:py-24">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-top bg-no-repeat opacity-35 transition-opacity duration-700"
          style={{ backgroundImage: "url('/images/agigraphix-headquarters-8k.webp')" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-agigraphix-black via-agigraphix-black/85 to-agigraphix-black/40" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="inline-flex items-center gap-2 text-agigraphix-red text-xs sm:text-sm font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-agigraphix-red" />
            <span>About Agigraphix Mauritius</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.95] mb-8 max-w-5xl">
            25+ YEARS <br />
            <span className="text-agigraphix-red">OF MAKING BRANDS VISIBLE.</span>
          </h1>
          <div className="max-w-3xl text-lg sm:text-xl md:text-2xl text-white/85 leading-relaxed font-normal">
            <p className="mb-6">
              Established in 2001, Agigraphix has grown into Mauritius&apos;s premier visual communication and fabrication studio.
            </p>
            <p>
              We combine decades of craftsmanship with modern technology to deliver bespoke signage, large-format printing, and complete branded environments. We don&apos;t just print — we build.
            </p>
          </div>
        </div>
      </section>

      {/* Headquarters & In-House Production Facility Spotlight */}
      <section className="py-16 md:py-24 bg-white text-agigraphix-black border-b border-gray-100">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Image Column */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-neutral-200 group bg-neutral-900">
                <img
                  src="/images/agigraphix-headquarters-8k.webp"
                  alt="Agigraphix Headquarters and Fabrication Studio in Mauritius"
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm font-medium flex items-center justify-between">
                  <span className="font-bold uppercase tracking-wider">Agigraphix Headquarters & Workshop</span>
                  <span className="text-white/80">Mauritius</span>
                </div>
              </div>
            </div>

            {/* Description Column */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-agigraphix-red text-xs font-mono font-bold uppercase tracking-widest mb-3">
                <span className="w-2 h-2 rounded-full bg-agigraphix-red" />
                <span>Our Production Facility</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-agigraphix-black leading-tight mb-5">
                Purpose-Built <br />
                <span className="text-agigraphix-red">For Precision.</span>
              </h2>
              <p className="text-neutral-600 text-base sm:text-lg leading-relaxed mb-4">
                Operating from our purpose-built headquarters and manufacturing bays in Mauritius, Agigraphix houses an integrated visual fabrication ecosystem.
              </p>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-6">
                From technical CAD detailing and CNC routing to fiber laser cutting, large-format UV printing, and custom acrylic forming, everything is manufactured in-house under strict quality controls.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <div>
                  <h4 className="text-xl sm:text-2xl font-black text-agigraphix-black">2001</h4>
                  <p className="text-xs text-neutral-500 uppercase font-semibold">Established In Mauritius</p>
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-black text-agigraphix-red">100%</h4>
                  <p className="text-xs text-neutral-500 uppercase font-semibold">In-House Manufacturing</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Values */}
      <ValuesSection />

      {/* Capabilities */}
      <CapabilitiesSection />
      
      {/* CTA */}
      <section className="py-24 text-center bg-agigraphix-red text-white">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8">Ready to build something?</h2>
        <Link 
          href="/contact" 
          className="px-8 py-4 bg-agigraphix-black text-white font-bold rounded hover:bg-agigraphix-charcoal transition-colors inline-flex items-center"
        >
          Start a Project <ArrowRight className="ml-2 w-5 h-5" />
        </Link>
      </section>
    </div>
  );
}
