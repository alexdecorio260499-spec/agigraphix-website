import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MOCK_PROJECTS } from "@/lib/data";

const HERO_SERVICES = [
  {
    title: "SIGNAGE",
    tagline: "Make your brand impossible to miss.",
    link: "/services/signage",
    cta: "Explore →",
    image: "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Luminous/signage-luminous-005.webp",
  },
  {
    title: "LARGE FORMAT PRINTING",
    tagline: "Big ideas deserve to be seen.",
    link: "/services/large-format-printing",
    cta: "Explore →",
    image: "/images/AGIGRAPHIX_WEBSITE_ASSETS/02_LARGE_FORMAT_PRINTING/Wall_Cladding_Sticker_Application/large-format-wall-cladding-001.webp",
  },
  {
    title: "DISPLAYS & FABRICATION",
    tagline: "Custom displays built around your brand.",
    link: "/services/displays-fabrication",
    cta: "Explore →",
    image: "/images/AGIGRAPHIX_WEBSITE_ASSETS/03_DISPLAYS_FURNITURE/Reception_Desks/display-reception-desk-002.webp",
  },
  {
    title: "EVENTS & EXHIBITIONS",
    tagline: "Turn an empty space into a branded experience.",
    link: "/services/events",
    cta: "Explore →",
    image: "/images/AGIGRAPHIX_WEBSITE_ASSETS/04_EVENTS_EXHIBITIONS/Booths/events-booth-017.webp",
  },
];

export default function Home() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[calc(100vh-72px)] md:min-h-[calc(100vh-76px)] flex flex-col justify-between overflow-hidden bg-agigraphix-black text-white">
        {/* Upper Photographic Area: Spans flush from header down to the start of the services band */}
        <div className="relative flex-1 flex flex-col items-center justify-center py-8 sm:py-10 md:py-12 overflow-hidden">
          {/* Agigraphix Headquarters Photo: full width, gently stretched vertically on desktop to eliminate dark gap */}
          <div 
            className="absolute inset-0 z-0 bg-cover md:bg-[length:100%_100%] bg-top bg-no-repeat opacity-85 transition-opacity duration-700"
            style={{ backgroundImage: "url('/images/agigraphix-headquarters-feathered.webp')" }}
            aria-hidden="true"
          />
          {/* Balanced scrim behind text that blends cleanly into the black band starting above the services cards */}
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/20 via-black/30 via-75% to-agigraphix-black pointer-events-none" />

          <div className="container mx-auto px-6 max-w-7xl relative z-10 w-full flex flex-col items-center">
            <div className="w-full max-w-3xl mx-auto text-center flex flex-col items-center">
              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black text-white tracking-tighter uppercase leading-[0.95] mb-3.5 text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
                We Make <br />
                Brands <span className="text-agigraphix-red">Visible.</span>
              </h1>

              {/* Established Tagline */}
              <p className="text-white/95 text-base sm:text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto text-center mb-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                Established in 2001, Agigraphix has grown into Mauritius&apos;s premier visual communication and fabrication studio.
              </p>

              {/* Introductory Paragraph */}
              <p className="text-white/85 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-2xl mx-auto text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                From bespoke signage and large-format printing to displays and branded environments, we turn ideas into physical experiences.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Dark Band: Symmetrical top & bottom padding around the 4 service cards */}
        <div className="relative z-10 w-full bg-agigraphix-black pt-6 sm:pt-7 md:pt-8 pb-6 sm:pb-7 md:pb-8">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {HERO_SERVICES.map((service, idx) => (
                <Link
                  key={idx}
                  href={service.link}
                  className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-xl bg-neutral-900 border border-white/25 hover:border-agigraphix-red transition-all duration-300 shadow-2xl shadow-black/80 ring-1 ring-white/10 hover:-translate-y-1 overflow-hidden min-h-[150px] sm:min-h-[160px] lg:aspect-[16/10]"
                >
                  {/* Authentic Service Project Photo Background - High Visibility */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-85 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-105"
                    style={{ backgroundImage: `url('${service.image}')` }}
                    aria-hidden="true"
                  />
                  {/* Targeted gradient scrim: darker at bottom for text, clear across image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15 z-0 transition-opacity duration-300 group-hover:from-black group-hover:via-black/30" />

                  {/* Subtle top indicator on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-transparent group-hover:bg-agigraphix-red transition-colors z-10" />
                  
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      <h3 className="text-sm sm:text-base font-black uppercase tracking-wide text-white drop-shadow-md mb-1 leading-tight">
                        {service.title}
                      </h3>
                      
                      <p className="text-xs text-white/90 leading-snug drop-shadow line-clamp-2">
                        {service.tagline}
                      </p>
                    </div>

                    <div className="pt-2.5 mt-2 border-t border-white/20 flex items-center justify-between text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white group-hover:text-agigraphix-red transition-colors drop-shadow">
                      <span>{service.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SELECTED WORK / PREVIOUS WORK */}
      <section className="py-14 md:py-16 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 md:mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-[#E52525] text-xs sm:text-sm font-bold uppercase tracking-widest mb-2.5">
                <span className="w-2 h-2 rounded-full bg-[#E52525]" />
                <span>Previous Work &middot; Portfolio</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#111111] leading-tight mb-2">
                Selected Work
              </h2>
              <p className="text-neutral-600 text-sm sm:text-base md:text-lg max-w-2xl">
                A curated selection of bespoke signage, installations, displays, and branded environments.
              </p>
            </div>
            <Link
              href="/work"
              className="hidden md:inline-flex items-center font-bold text-sm uppercase tracking-wider text-[#111111] hover:text-[#E52525] transition-colors group mb-2"
            >
              <span>View All Projects</span>
              <ArrowRight className="ml-2 w-4 h-4 text-[#E52525] group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </div>

          {/* Compact 4-Column Grid — Smaller Cards Fitting 8 Projects Cleanly */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MOCK_PROJECTS.map((project, idx) => {
              const numStr = String(idx + 1).padStart(2, "0");
              return (
                <Link
                  key={project.id}
                  href={`/work/${project.slug}`}
                  className="group relative overflow-hidden rounded-xl bg-[#111111] border border-neutral-800 hover:border-[#E52525] transition-all duration-300 shadow-lg flex flex-col justify-between aspect-[4/3]"
                >
                  {/* Authentic Agigraphix Photography */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url('${project.coverImage}')` }}
                    role="img"
                    aria-label={project.title}
                  />

                  {/* Dark Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/15 group-hover:from-black group-hover:via-black/50 transition-colors duration-300 z-10" />

                  {/* Subtle top indicator on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-transparent group-hover:bg-[#E52525] transition-colors duration-300 z-20" />

                  {/* Card Header: Project Number and Location */}
                  <div className="relative z-20 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[#E52525] font-black text-xs tracking-widest font-mono">
                        {numStr}
                      </span>
                      <span className="h-[2px] w-4 bg-[#E52525] group-hover:w-7 transition-all duration-300" />
                    </div>
                    <span className="text-white/60 text-[10px] font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.location.replace(", Mauritius", "")}
                    </span>
                  </div>

                  {/* Card Footer: Category, Title, and CTA */}
                  <div className="relative z-20 p-4 flex flex-col justify-end">
                    <p className="text-[#E52525] text-[10px] font-bold uppercase tracking-widest mb-1">
                      {project.category} &middot; {project.industry}
                    </p>

                    <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-white mb-2 leading-tight line-clamp-2">
                      {project.title}
                    </h3>

                    <div className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider text-white/90 group-hover:text-[#E52525] transition-colors duration-200">
                      <span>View Project</span>
                      <ArrowRight className="ml-1 w-3.5 h-3.5 text-[#E52525] group-hover:translate-x-1.5 transition-transform duration-200" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 md:hidden">
            <Link
              href="/work"
              className="inline-flex items-center font-bold text-sm uppercase tracking-wider text-[#111111] hover:text-[#E52525] w-full justify-center py-4 border border-gray-200 rounded-lg transition-colors"
            >
              View All Projects <ArrowRight className="ml-2 w-4 h-4 text-[#E52525]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. FINAL CTA & STATS — Fits exactly with footer in one viewport on desktop */}
      <section className="relative min-h-0 md:h-[calc(100vh-120px)] flex flex-col justify-center items-center py-6 sm:py-8 bg-agigraphix-black text-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center opacity-25 mix-blend-overlay"
          style={{ backgroundImage: "url('/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Cut_Out_Letters/signage-cut-out-letters-009.webp')" }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-agigraphix-black to-transparent" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col items-center justify-center">
          <div className="mb-6 sm:mb-8 w-full max-w-3xl mx-auto">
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
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {[
                { stat: "25+ YEARS", desc: "Industry experience" },
                { stat: "BESPOKE", desc: "Tailored to your project" },
                { stat: "IN-HOUSE PRODUCTION", desc: "From concept to finished product" },
                { stat: "PRECISION", desc: "Modern equipment & techniques" },
              ].map((item, i) => (
                <div key={i} className="text-center md:text-left">
                  <div className="w-7 h-0.5 bg-agigraphix-red mb-1.5 mx-auto md:mx-0" />
                  <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide mb-0.5 text-white">{item.stat}</h3>
                  <p className="text-[11px] sm:text-xs text-white/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
