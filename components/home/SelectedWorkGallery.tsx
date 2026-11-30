"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MOCK_PROJECTS, Project } from "@/lib/data";
import {
  ServiceCategoryKey,
  mapProjectCategoryToKey,
} from "@/lib/gallery-slides";
import { CategoryPictureSliderModal } from "@/components/work/CategoryPictureSliderModal";

export function SelectedWorkGallery() {
  const [isSliderOpen, setIsSliderOpen] = useState<boolean>(false);
  const [sliderCategory, setSliderCategory] = useState<ServiceCategoryKey>("signage");
  const [sliderImage, setSliderImage] = useState<string>("");
  const [sliderProjectId, setSliderProjectId] = useState<string>("");

  const handleOpenProjectSlider = (project: Project) => {
    const categoryKey = mapProjectCategoryToKey(project.category);
    setSliderCategory(categoryKey);
    setSliderImage(project.coverImage);
    setSliderProjectId(project.id);
    setIsSliderOpen(true);
  };

  return (
    <section className="py-14 md:py-16 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 md:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-agigraphix-red text-xs sm:text-sm font-bold uppercase tracking-widest mb-2.5">
              <span className="w-2 h-2 rounded-full bg-agigraphix-red" />
              <span>Previous Work &middot; Portfolio</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight text-agigraphix-black leading-tight mb-2">
              Selected Work
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base md:text-lg max-w-2xl">
              A curated selection of bespoke signage, installations, displays, and branded environments.
            </p>
          </div>

          <Link
            href="/work"
            className="hidden md:inline-flex items-center font-bold text-sm uppercase tracking-wider text-agigraphix-black hover:text-agigraphix-red transition-colors group mb-2"
          >
            <span>View All Projects</span>
            <ArrowRight className="ml-2 w-4 h-4 text-agigraphix-red group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>

        {/* Compact 4-Column Grid — Clicking opens the category picture slider */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_PROJECTS.map((project, idx) => {
            const numStr = String(idx + 1).padStart(2, "0");
            return (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => handleOpenProjectSlider(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenProjectSlider(project);
                  }
                }}
                className="group relative overflow-hidden rounded-xl bg-agigraphix-black border border-neutral-800 hover:border-agigraphix-red transition-all duration-300 shadow-lg flex flex-col justify-between aspect-[4/3] cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-agigraphix-red"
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

                {/* Red top indicator line on hover */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-transparent group-hover:bg-agigraphix-red transition-colors duration-300 z-20" />

                {/* Card Header: Project Number and Location */}
                <div className="relative z-20 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-agigraphix-red font-black text-xs tracking-widest font-mono">
                      {numStr}
                    </span>
                    <span className="h-[2px] w-4 bg-agigraphix-red group-hover:w-7 transition-all duration-300" />
                  </div>
                  <span className="text-white/60 text-[10px] font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.location.replace(", Mauritius", "")}
                  </span>
                </div>

                {/* Card Footer: Category, Title, and View Project CTA */}
                <div className="relative z-20 p-4 flex flex-col justify-end">
                  <p className="text-agigraphix-red text-[10px] font-bold uppercase tracking-widest mb-1">
                    {project.category} &middot; {project.industry}
                  </p>

                  <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-white mb-2 leading-tight line-clamp-2">
                    {project.title}
                  </h3>

                  <div className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider text-white/90 group-hover:text-agigraphix-red transition-colors duration-200">
                    <span>View Project</span>
                    <ArrowRight className="ml-1 w-3.5 h-3.5 text-agigraphix-red group-hover:translate-x-1.5 transition-transform duration-200" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile View All Link */}
        <div className="mt-8 md:hidden">
          <Link
            href="/work"
            className="inline-flex items-center font-bold text-sm uppercase tracking-wider text-agigraphix-black hover:text-agigraphix-red w-full justify-center py-4 border border-gray-200 rounded-lg transition-colors"
          >
            View All Projects <ArrowRight className="ml-2 w-4 h-4 text-agigraphix-red" />
          </Link>
        </div>
      </div>

      {/* Picture Slider Modal Popup */}
      <CategoryPictureSliderModal
        isOpen={isSliderOpen}
        onClose={() => setIsSliderOpen(false)}
        initialCategory={sliderCategory}
        initialImage={sliderImage}
        initialProjectId={sliderProjectId}
      />
    </section>
  );
}
