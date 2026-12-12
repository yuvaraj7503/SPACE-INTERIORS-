"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY_ITEMS, GalleryItem } from "@/lib/content";

const CATEGORIES: ("All" | GalleryItem["category"])[] = [
  "All",
  "Living Rooms",
  "Bedrooms",
  "Modular Kitchens",
  "Commercial",
  "Exterior",
  "3D & Details",
];

export function GalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryItem["category"]
  >("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <>
      {/* Filter Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-widest rounded-sm transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#222222] text-white border border-[#222222]"
                  : "bg-[#F5F5F5] text-[#333333] hover:bg-[#C99A3B] hover:text-white border border-transparent"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setLightboxIndex(idx)}
            className="group relative aspect-[4/3] overflow-hidden rounded-sm bg-[#F5F5F5] text-left cursor-pointer border border-[#222222]/10"
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/85 via-[#222222]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
            <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#222222] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4 text-[#C99A3B]" />
            </div>
            <div className="absolute bottom-0 inset-x-0 p-5 text-white">
              <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#C99A3B] font-semibold mb-1">
                {item.category}
              </span>
              <h3 className="font-display text-lg font-semibold leading-snug">
                {item.title}
              </h3>
              <p className="flex items-center gap-1 text-xs text-white/75 mt-1">
                <MapPin className="w-3 h-3 text-[#C99A3B]" />
                <span>{item.location}, Tamil Nadu</span>
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#222222]/95 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={closeLightbox}
          >
            <div
              className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-[#222222] border border-white/15 rounded-sm overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#222222]/90 border border-[#C99A3B]/60 text-white hover:bg-[#C99A3B] transition-colors flex items-center justify-center cursor-pointer shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full h-[44vh] sm:h-[68vh] bg-black shrink-0">
                <Image
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-white/10 bg-[#222222]">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#C99A3B] font-semibold">
                    {activeItem.category} • {activeItem.location}, Tamil Nadu
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl text-white font-semibold mt-1">
                    {activeItem.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="w-10 h-10 rounded-sm border border-white/20 text-white hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="w-10 h-10 rounded-sm border border-white/20 text-white hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
