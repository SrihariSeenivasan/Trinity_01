"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, SlidersHorizontal } from "lucide-react";
import { BRAND_CONTACT, PACKAGING_CATEGORIES } from "@/data/packaging";
import { TrinityWave } from "@/components/brand/trinity-wave";
import { useGlobalModals } from "@/components/modals/global-modals-provider";

const SHORT_CATEGORY_LABELS: Record<string, string> = {
  "food-packaging": "Food",
  "liquid-packaging": "Liquid",
  "personal-care-packaging": "Personal Care",
  "general-repack": "General Repack",
  "industrial-packaging": "Industrial",
  "agro-chemical-packaging": "Agro-Chem",
  "agarbatti-incense-packaging": "Agarbatti",
};

export function TrinityRadialHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { openProductModal, openConfiguratorModal } = useGlobalModals();

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PACKAGING_CATEGORIES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeCategory = PACKAGING_CATEGORIES[activeIdx];
  const tech0 = activeCategory.techStack[0];
  const tech1 = activeCategory.techStack[1];
  const tech2 = activeCategory.techStack[2];
  const isLongTitle = activeCategory.titleLight.length > 13;

  return (
    <section className="relative overflow-hidden bg-[#1D1C1C] text-white py-3 sm:py-4 lg:py-3.5 lg:h-[calc(100svh-116px)] lg:min-h-[540px] lg:max-h-[860px] flex flex-col justify-between">
      {/* Subtle Signature Wave & Ambient Trinity Charcoal/Orange/Red Spotlight */}
      <TrinityWave variant="hero" className="absolute inset-0 h-full w-full opacity-20" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(245,145,33,0.14)_0%,rgba(234,36,39,0.08)_28%,rgba(29,28,28,0.92)_68%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 min-h-0 flex flex-col justify-between gap-2 lg:gap-1">
        {/* Top Micro Bar — Type names only, no numbers */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-trinity-orange">
              Smart Factory · Chennai
            </span>
            <span className="hidden sm:inline-flex items-center gap-2 font-stat text-xs font-medium uppercase tracking-[0.12em] text-white/75">
              <span className="h-1 w-1 rounded-full bg-trinity-red" />
              {activeCategory.titleLight} {activeCategory.titleBold}
            </span>
          </div>

          {/* Category Switcher Pills (Type Names Only) */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex items-center gap-1.5"
          >
            <button
              type="button"
              aria-label="Previous product"
              onClick={() =>
                setActiveIdx(
                  (prev) => (prev - 1 + PACKAGING_CATEGORIES.length) % PACKAGING_CATEGORIES.length
                )
              }
              className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white hover:border-trinity-orange hover:text-trinity-orange cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <div className="hidden xl:flex items-center gap-1">
              {PACKAGING_CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-md px-2.5 py-1 font-stat text-[11px] font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
                    idx === activeIdx
                      ? "bg-trinity-red text-white shadow-sm"
                      : "bg-white/5 text-white/65 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {SHORT_CATEGORY_LABELS[cat.id] ?? cat.titleLight}
                </button>
              ))}
            </div>
            <div className="flex xl:hidden items-center px-2 font-stat text-[11px] font-medium tracking-wide text-white/80">
              {SHORT_CATEGORY_LABELS[activeCategory.id] ?? activeCategory.titleLight}
            </div>
            <button
              type="button"
              aria-label="Next product"
              onClick={() => setActiveIdx((prev) => (prev + 1) % PACKAGING_CATEGORIES.length)}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white hover:border-trinity-orange hover:text-trinity-orange cursor-pointer"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* CENTERPIECE: Clean Editorial Product Name Watermark + Big Standalone Product PNG */}
        <div className="relative flex-1 min-h-0 flex flex-col items-center justify-center py-1">
          {/* Background Giant Product Name Watermark — clean smooth gradient fill, no harsh stroke */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none z-0"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`watermark-${activeCategory.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center justify-center text-center leading-[0.9] tracking-[0.04em] uppercase font-stat font-extrabold w-full px-2"
              >
                <span
                  className={`block whitespace-nowrap bg-gradient-to-b from-white/[0.12] via-white/[0.05] to-transparent bg-clip-text text-transparent ${
                    isLongTitle
                      ? "text-[clamp(1.85rem,5.5vw,5rem)]"
                      : "text-[clamp(2.5rem,7.8vw,6.75rem)]"
                  }`}
                >
                  {activeCategory.titleLight}
                </span>
                <span className="block whitespace-nowrap text-[clamp(2.6rem,8.2vw,7.25rem)] bg-gradient-to-b from-trinity-orange/[0.14] via-trinity-red/[0.06] to-transparent bg-clip-text text-transparent">
                  {activeCategory.titleBold}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Stage: Big Standalone Product PNG + Clean Inline Spec Strip */}
          <div className="relative z-10 w-full flex-1 min-h-0 flex flex-col items-center justify-center">
            {/* Center BIG Standalone Product PNG — fills the hero stage */}
            <div
              onClick={() => openProductModal(activeCategory)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openProductModal(activeCategory);
                }
              }}
              aria-label={`Inspect ${activeCategory.titleLight} ${activeCategory.titleBold} engineering details`}
              className="relative flex flex-1 min-h-[240px] sm:min-h-[300px] max-h-[480px] w-full max-w-[440px] sm:max-w-[580px] lg:max-w-[700px] items-center justify-center cursor-pointer group"
            >
              {/* Soft ground shadow & warm Trinity halo behind the product alone */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[75%] w-[75%] rounded-full bg-gradient-to-tr from-trinity-orange/18 via-trinity-red/12 to-transparent blur-3xl transition-transform duration-500 group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 h-6 w-[62%] rounded-full bg-black/75 blur-xl"
              />

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeCategory.id}
                  src={activeCategory.image}
                  alt={activeCategory.imageAlt}
                  initial={{ opacity: 0, scale: 0.9, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.93, y: -12 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className="relative z-10 h-full max-h-[clamp(240px,48svh,460px)] w-auto max-w-full object-contain drop-shadow-[0_26px_34px_rgba(0,0,0,0.82)] transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </AnimatePresence>
            </div>

            {/* Clean Sample Spec Strip (inline beneath product, no floating boxes) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`specs-${activeCategory.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 shrink-0 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 px-2 text-center font-stat text-[11px] sm:text-xs font-medium tracking-wide text-white/70"
              >
                <span>{tech0.title}</span>
                <span className="h-1 w-1 rounded-full bg-trinity-orange" aria-hidden="true" />
                <span>{tech1.title}</span>
                <span className="h-1 w-1 rounded-full bg-trinity-red" aria-hidden="true" />
                <span>{tech2.title}</span>
                <span className="h-1 w-1 rounded-full bg-trinity-orange" aria-hidden="true" />
                <span className="text-trinity-orange">{activeCategory.keyMetric.value}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* BOTTOM BAR: Left Bold Headline + CTAs | Right Clean Geometric Stat */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 pt-1">
          <div className="max-w-xl">
            <h1 className="font-display text-2xl sm:text-3xl lg:text-[clamp(1.75rem,3.8svh,2.5rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-white">
              WE DON&apos;T JUST PRINT.
              <br />
              WE ENGINEER.
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
              {BRAND_CONTACT.tagline} Built for drop, burst, and seal performance across real-world
              transport, storage, and climate conditions.
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openProductModal(activeCategory)}
                className="inline-flex items-center gap-2 rounded-lg bg-trinity-red px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-black/30 hover:bg-[#d31f22] cursor-pointer"
              >
                Inspect {SHORT_CATEGORY_LABELS[activeCategory.id] ?? activeCategory.titleLight}
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openConfiguratorModal(activeCategory)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4 text-trinity-orange" />
                Configure Pouch
              </motion.button>
            </div>
          </div>

          {/* Bottom-Right Clean Geometric Stat */}
          <div className="lg:text-right shrink-0">
            <div className="font-stat text-5xl sm:text-6xl lg:text-[clamp(3.25rem,8svh,5rem)] font-bold leading-none tracking-tight select-none bg-gradient-to-br from-white via-trinity-orange to-trinity-red bg-clip-text text-transparent">
              100%
            </div>
            <div className="mt-1 inline-flex items-center gap-2 font-stat text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-white/80">
              <span className="h-[2px] w-4 rounded-full bg-trinity-orange" />
              Zero-Defect Batch Tracking
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
