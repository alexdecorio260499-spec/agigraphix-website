"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ArrowRight, Sparkles, Layers } from "lucide-react";
import {
  ServiceCategoryKey,
  CategorySlide,
  CATEGORY_META,
  getCategorySlides,
} from "@/lib/gallery-slides";

interface CategoryPictureSliderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory: ServiceCategoryKey;
  initialImage?: string;
  initialProjectId?: string;
}

export function CategoryPictureSliderModal({
  isOpen,
  onClose,
  initialCategory,
  initialImage,
  initialProjectId,
}: CategoryPictureSliderModalProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryKey>(initialCategory);
  const [slides, setSlides] = useState<CategorySlide[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isImageLoading, setIsImageLoading] = useState<boolean>(true);

  // Touch tracking for mobile swipe gestures
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Sync category and load slides when opened or when initialCategory changes
  useEffect(() => {
    if (isOpen) {
      const cat = initialCategory || "signage";
      setActiveCategory(cat);
      const catSlides = getCategorySlides(cat);
      setSlides(catSlides);

      // Find matching starting slide
      let startIdx = 0;
      if (initialImage) {
        const found = catSlides.findIndex((s) => s.image === initialImage);
        if (found !== -1) startIdx = found;
      } else if (initialProjectId) {
        const found = catSlides.findIndex((s) => s.projectId === initialProjectId);
        if (found !== -1) startIdx = found;
      }
      setCurrentIndex(startIdx);
      setIsImageLoading(true);
    }
  }, [isOpen, initialCategory, initialImage, initialProjectId]);

  // Handle switching category inside the modal
  const handleCategoryChange = (newCat: ServiceCategoryKey) => {
    if (newCat === activeCategory) return;
    setActiveCategory(newCat);
    const newSlides = getCategorySlides(newCat);
    setSlides(newSlides);
    setCurrentIndex(0);
    setIsImageLoading(true);
  };

  const prevSlide = useCallback(() => {
    if (!slides.length) return;
    setIsImageLoading(true);
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  }, [slides.length]);

  const nextSlide = useCallback(() => {
    if (!slides.length) return;
    setIsImageLoading(true);
    setCurrentIndex((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  }, [slides.length]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, prevSlide, nextSlide]);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 40; // minimum pixels for swipe
    if (diff > threshold) {
      nextSlide();
    } else if (diff < -threshold) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (!isOpen || !slides.length) return null;

  const currentSlide = slides[currentIndex] || slides[0];
  const categoryKeys: ServiceCategoryKey[] = [
    "signage",
    "large-format-printing",
    "displays-fabrication",
    "events-exhibitions",
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Project Picture Slider"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 backdrop-blur-xl animate-in fade-in duration-200 select-none"
      onClick={onClose}
    >
      {/* 1. TOP CONTROL BAR */}
      <div
        className="w-full z-20 flex flex-col sm:flex-row items-center justify-between px-4 sm:px-6 md:px-8 py-3.5 sm:py-4 border-b border-white/10 bg-black/60 backdrop-blur-md gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Active Category & Slide Count */}
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-agigraphix-red/20 border border-agigraphix-red/40 text-agigraphix-red text-xs font-black uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-agigraphix-red animate-pulse" />
            <span>{CATEGORY_META[activeCategory].label}</span>
          </div>

          <span className="text-white/60 text-xs sm:text-sm font-medium">
            Photo <span className="text-white font-bold">{currentIndex + 1}</span> of{" "}
            <span className="text-white font-bold">{slides.length}</span>
          </span>
        </div>

        {/* Center: Category Filter Tabs to browse other types */}
        <div className="hidden lg:flex items-center gap-1.5 p-1 rounded-xl bg-neutral-900 border border-white/10">
          {categoryKeys.map((catKey) => {
            const isActive = catKey === activeCategory;
            return (
              <button
                key={catKey}
                type="button"
                onClick={() => handleCategoryChange(catKey)}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-agigraphix-red text-white shadow-md shadow-agigraphix-red/30"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {CATEGORY_META[catKey].label}
              </button>
            );
          })}
        </div>

        {/* Right: Close Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            className="p-2 sm:p-2.5 rounded-full bg-neutral-800/80 hover:bg-agigraphix-red text-white transition-colors duration-200 cursor-pointer border border-white/10 hover:border-agigraphix-red focus:outline-none"
            aria-label="Close slider"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 2. MAIN VIEWER: IMAGE + ARROWS */}
      <div
        className="relative flex-1 w-full flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Previous Arrow Button */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3.5 md:p-4 rounded-full bg-black/60 hover:bg-agigraphix-red text-white border border-white/20 hover:border-agigraphix-red transition-all duration-200 shadow-2xl backdrop-blur-md hover:scale-110 cursor-pointer focus:outline-none"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
        </button>

        {/* Next Arrow Button */}
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3.5 md:p-4 rounded-full bg-black/60 hover:bg-agigraphix-red text-white border border-white/20 hover:border-agigraphix-red transition-all duration-200 shadow-2xl backdrop-blur-md hover:scale-110 cursor-pointer focus:outline-none"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
        </button>

        {/* Current Image with Smooth Fade */}
        <div className="relative max-w-5xl max-h-[68vh] md:max-h-[72vh] w-full flex items-center justify-center">
          <img
            key={currentSlide.image}
            src={currentSlide.image}
            alt={currentSlide.title}
            onLoad={() => setIsImageLoading(false)}
            className={`max-w-full max-h-[68vh] md:max-h-[72vh] w-auto h-auto object-contain rounded-xl shadow-2xl transition-opacity duration-300 ${
              isImageLoading ? "opacity-40" : "opacity-100"
            }`}
          />
        </div>
      </div>

      {/* 3. BOTTOM CAPTION & ACTION DOCK */}
      <div
        className="w-full z-20 px-4 sm:px-6 md:px-8 py-3.5 sm:py-4 border-t border-white/10 bg-black/75 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Caption */}
        <div className="min-w-0 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
            <span className="text-agigraphix-red text-xs font-bold uppercase tracking-wider">
              {currentSlide.category}
            </span>
            {currentSlide.location && (
              <>
                <span className="text-white/40 text-xs">&middot;</span>
                <span className="text-white/70 text-xs font-medium">
                  {currentSlide.location}
                </span>
              </>
            )}
            {currentSlide.client && (
              <>
                <span className="text-white/40 text-xs">&middot;</span>
                <span className="text-white/70 text-xs font-medium">
                  {currentSlide.client}
                </span>
              </>
            )}
          </div>

          <h3 className="text-sm sm:text-base md:text-lg font-bold text-white tracking-tight line-clamp-1">
            {currentSlide.title}
          </h3>
        </div>

        {/* Thumbnail Preview Strip / Action Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Quick Slider Thumbnails (5 adjacent slides) */}
          <div className="hidden md:flex items-center gap-1.5 px-2 py-1 rounded-lg bg-neutral-900 border border-white/10">
            {slides.slice(Math.max(0, currentIndex - 2), Math.min(slides.length, currentIndex + 3)).map((s) => {
              const realIdx = slides.findIndex((item) => item.id === s.id);
              const isSelected = realIdx === currentIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setIsImageLoading(true);
                    setCurrentIndex(realIdx);
                  }}
                  className={`relative w-8 h-8 rounded overflow-hidden border transition-all cursor-pointer ${
                    isSelected
                      ? "border-agigraphix-red scale-110 ring-2 ring-agigraphix-red/50"
                      : "border-white/20 opacity-60 hover:opacity-100"
                  }`}
                  aria-label={`Jump to slide ${realIdx + 1}`}
                >
                  <img
                    src={s.image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          {/* Direct Inquiry CTA Button */}
          <Link
            href={`/contact?service=${activeCategory}&project=${encodeURIComponent(
              currentSlide.title
            )}`}
            className="px-5 py-2.5 bg-agigraphix-red hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider rounded-lg transition-colors inline-flex items-center gap-2 shadow-lg shadow-agigraphix-red/20 cursor-pointer"
          >
            <span>Inquire This Service</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
