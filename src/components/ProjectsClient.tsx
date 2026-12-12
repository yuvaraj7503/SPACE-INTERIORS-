"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Maximize2, Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { PROJECTS_DATA, ProjectItem } from "@/lib/content";

const CATEGORIES: ("All" | ProjectItem["category"])[] = [
  "All",
  "Residential",
  "Commercial",
  "Modular Kitchen",
  "3D Visualization",
  "Exterior",
];

export function ProjectsClient() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectItem["category"]
  >("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Category Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
        {CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-widest rounded-sm transition-colors cursor-pointer ${
                active
                  ? "bg-[#222222] text-white"
                  : "bg-[#F5F5F5] text-[#333333] hover:bg-[#C99A3B] hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((project) => (
          <motion.article
            key={project.id}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="group bg-white border border-[#222222]/10 rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F5F5]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 px-3 py-1 bg-[#222222]/90 text-[#C99A3B] text-[10px] font-semibold uppercase tracking-widest rounded-sm">
                {project.category}
              </span>
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-display text-2xl font-semibold text-[#222222] mb-2">
                {project.title}
              </h3>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#333333]/75 mb-4 pb-4 border-b border-[#F5F5F5]">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C99A3B]" />
                  {project.location}
                </span>
                <span className="flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5 text-[#C99A3B]" />
                  {project.area}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#C99A3B]" />
                  {project.year}
                </span>
              </div>

              <p className="text-sm text-[#333333]/85 leading-relaxed mb-5">
                {project.summary}
              </p>

              <ul className="space-y-2 mb-6 mt-auto">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-[#333333]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C99A3B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#222222] hover:text-[#C99A3B] transition-colors pt-3 border-t border-[#F5F5F5]"
              >
                <span>Enquire Similar Design</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C99A3B]" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </>
  );
}
