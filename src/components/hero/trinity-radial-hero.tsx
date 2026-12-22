"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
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
    PACKAGING_CATEGORIES.forEach((cat) => {
      const img = new Image();
      img.src = cat.image;
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PACKAGING_CATEGORIES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const total = PACKAGING_CATEGORIES.length;
  const prevIdx = (activeIdx - 1 + total) % total;
  const nextIdx = (activeIdx + 1) % total;
  const activeCategory = PACKAGING_CATEGORIES[activeIdx];
  const visibleSlots = [
    { cat: PACKAGING_CATEGORIES[prevIdx], role: "left" as const, idx: prevIdx },
    { cat: PACKAGING_CATEGORIES[activeIdx], role: "center" as const, idx: activeIdx },
    { cat: PACKAGING_CATEGORIES[nextIdx], role: "right" as const, idx: nextIdx },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F59121] text-[#1F2023] py-6 lg:py-8 lg:h-[calc(100svh-116px)] lg:min-h-[560px] lg:max-h-[860px] flex flex-col justify-between">
      {/* Background Spotlight + Signature Wave Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.24)_0%,rgba(245,145,33,0.98)_68%)]"
      />
      <TrinityWave variant="hero" tone="onOrange" className="absolute inset-0 z-[1] h-full w-full -translate-y-8 opacity-80" />
      {/* Gradient overlay behind bottom headline/CTAs for crisp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-52 bg-gradient-to-t from-[#F59121]/95 via-[#F59121]/55 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 min-h-0 flex flex-col justify-between gap-2">
        {/* Top Micro Bar — Single clean label */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/95 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#EA2427] shadow-xs">
            Smart Factory · Chennai
          </span>
        </div>

        {/* CENTERPIECE: Big Standalone Product PNG + Subtle Watermark */}
        <div
          className="relative flex-1 min-h-0 flex flex-col items-center justify-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[46%] -translate-y-1/2 select-none text-center text-[6.5vw] font-black uppercase leading-[0.95] tracking-tight z-0"
          >
            <span className="block whitespace-nowrap bg-gradient-to-b from-white/[0.48] to-white/[0.16] bg-clip-text text-transparent">
              {activeCategory.titleLight}
            </span>
            <span className="block bg-gradient-to-b from-[#EA2427]/[0.45] via-[#EA2427]/[0.26] to-[#EA2427]/[0.1] bg-clip-text text-transparent">
              {activeCategory.titleBold}
            </span>
          </div>

          {/* Center Stage: Big Standalone Product PNG */}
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
              className="relative flex flex-1 min-h-[240px] sm:min-h-[300px] max-h-[480px] w-full items-center justify-center cursor-pointer group"
            >
              {/* Soft ground shadow & clean neutral halo behind the product alone */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[75%] w-[75%] rounded-full bg-white/[0.06] blur-3xl transition-transform duration-500 group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 h-6 w-[62%] rounded-full bg-black/75 blur-xl"
              />

              <AnimatePresence mode="popLayout" initial={false}>
                {visibleSlots.map(({ cat, role, idx }) => {
                  const isCenter = role === "center";
                  const target =
                    role === "left"
                      ? { x: "-34vw", y: "-26%", scale: 0.46, opacity: 0.55, zIndex: 10 }
                      : role === "right"
                      ? { x: "34vw", y: "-26%", scale: 0.46, opacity: 0.55, zIndex: 10 }
                      : { x: "0%", y: "4%", scale: 1, opacity: 1, zIndex: 20 };

                  return (
                    <motion.img
                      key={cat.id}
                      src={cat.image}
                      alt={cat.imageAlt}
                      initial={{ x: "52vw", y: "-32%", scale: 0.36, opacity: 0 }}
                      animate={target}
                      exit={{ x: "-52vw", y: "-32%", scale: 0.36, opacity: 0 }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isCenter) {
                          openProductModal(cat);
                        } else {
                          setActiveIdx(idx);
                        }
                      }}
                      className={`absolute inset-0 m-auto h-full max-h-[clamp(250px,48svh,460px)] w-auto max-w-full object-contain drop-shadow-[0_26px_34px_rgba(0,0,0,0.82)] cursor-pointer ${
                        isCenter ? "hover:scale-[1.03]" : "hover:opacity-90"
                      }`}
                    />
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: Left Sentence-Case Headline + Single Primary CTA | Right Clean Stat */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 pt-1">
          <div className="max-w-xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[clamp(2rem,4.2svh,2.75rem)] font-semibold leading-[1.12] tracking-tight text-[#1F2023]">
              We don&apos;t just print.
              <br />
              We engineer.
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#1F2023]/85 leading-relaxed">
              {BRAND_CONTACT.tagline} Built for drop, burst, and seal performance across real-world
              transport, storage, and climate conditions.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openConfiguratorModal(activeCategory)}
                className="inline-flex items-center gap-2 rounded-lg bg-trinity-red px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/20 hover:bg-[#d31f22] cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Configure Your Pouch
              </motion.button>

              <button
                type="button"
                onClick={() => openProductModal(activeCategory)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#FFF3E3] underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors cursor-pointer"
              >
                Inspect {SHORT_CATEGORY_LABELS[activeCategory.id] ?? activeCategory.titleLight}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Bottom-Right Clean Geometric Stat */}
          <div className="lg:text-right shrink-0">
            <div className="font-display text-4xl sm:text-5xl lg:text-[clamp(2.75rem,6.5svh,4rem)] font-bold leading-none tracking-tight select-none text-white drop-shadow-[0_2px_10px_rgba(180,80,0,0.28)]">
              99.94%
            </div>
            <div className="mt-1.5 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white/95">
              <span className="h-[2px] w-4 rounded-full bg-trinity-red" />
              IoT-Verified Batch Pass Rate
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
