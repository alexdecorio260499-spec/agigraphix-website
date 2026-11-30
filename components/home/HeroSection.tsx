"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroService {
  title: string;
  tagline: string;
  link: string;
  cta: string;
  image: string;
}

const HERO_SERVICES: HeroService[] = [
  {
    title: "SIGNAGE",
    tagline: "High-impact illuminated & architectural signage.",
    link: "/services/signage",
    cta: "Explore →",
    image: "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Luminous/signage-luminous-015.webp",
  },
  {
    title: "LARGE FORMAT PRINTING",
    tagline: "Vibrant banners, wall cladding & vehicle graphics.",
    link: "/services/large-format-printing",
    cta: "Explore →",
    image: "/images/AGIGRAPHIX_WEBSITE_ASSETS/02_LARGE_FORMAT_PRINTING/Wall_Cladding_Sticker_Application/large-format-wall-cladding-005.webp",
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

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [containerHeight, setContainerHeight] = useState<number | null>(null);

  useEffect(() => {
    const updateDimensions = () => {
      if (cardsRef.current && heroRef.current) {
        const heroRect = heroRef.current.getBoundingClientRect();
        const cardsRect = cardsRef.current.getBoundingClientRect();
        // Midpoint of the 4 service cards relative to hero top
        const cardMidpoint = cardsRect.top - heroRect.top + cardsRect.height / 2;
        // Natural full-height of the 8K building image (aspect ratio: 7680 / 2280 = 3.3684)
        const naturalBuildingHeight = window.innerWidth / 3.3684;
        // Make sure the container accommodates the whole building down to the service cards midpoint
        const optimalHeight = Math.max(cardMidpoint, naturalBuildingHeight);
        setContainerHeight(Math.round(optimalHeight));
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && heroRef.current) {
      observer = new ResizeObserver(updateDimensions);
      observer.observe(heroRef.current);
      if (cardsRef.current) {
        observer.observe(cardsRef.current);
      }
    }

    return () => {
      window.removeEventListener("resize", updateDimensions);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[calc(100vh-72px)] md:min-h-[calc(100vh-76px)] flex flex-col justify-center overflow-hidden bg-agigraphix-black text-white pt-8 sm:pt-10 md:pt-12 pb-10 sm:pb-12 md:pb-14"
    >
      {/* 8K Agigraphix Headquarters Photo: Whole building fully visible, ending at the 4 service squares */}
      <div
        className="absolute top-0 left-0 right-0 z-0 overflow-hidden pointer-events-none transition-[height] duration-300 ease-out"
        style={{
          height: containerHeight ? `${containerHeight}px` : "max(55vh, calc(100vw / 3.3684))",
        }}
        aria-hidden="true"
      >
        {/* Whole Building Visible: 100% width, proportional height, no cropping */}
        <div
          className="w-full h-full bg-[length:100%_auto] bg-top bg-no-repeat transition-all duration-700 opacity-95"
          style={{
            backgroundImage: "url('/images/agigraphix-headquarters-8k.webp')",
          }}
        />

        {/* Transparent atmospheric overlay: light tint on top for text contrast, completely clear across the building facade, smooth blend at the ground */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 via-55% to-agigraphix-black/90 pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 w-full flex flex-col items-center">
        {/* Headline & Taglines */}
        <div className="w-full max-w-3xl mx-auto text-center flex flex-col items-center mb-6 sm:mb-8 md:mb-10">
          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black text-white tracking-tighter uppercase leading-[0.95] mb-3.5 text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
            We Make <br />
            Brands <span className="text-agigraphix-red">Visible.</span>
          </h1>

          {/* Established Tagline */}
          <p className="text-white text-base sm:text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto text-center mb-2 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
            Established in 2001, Agigraphix has grown into Mauritius&apos;s premier visual communication and fabrication studio.
          </p>

          {/* Introductory Paragraph */}
          <p className="text-white/90 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-2xl mx-auto text-center drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
            From bespoke signage and large-format printing to displays and branded environments, we turn ideas into physical experiences.
          </p>
        </div>

        {/* 4 Service Squares: Sits directly over the boundary, so the top half is over the building image and the bottom half is over the solid black background */}
        <div ref={cardsRef} className="w-full">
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
  );
}
