"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowRight } from "lucide-react";

interface Chapter {
  id: string;
  label: string;
  title: string;
  story: string;
  description: string;
  specs: string[];
  image: string;
}

const CHAPTERS: Chapter[] = [
  {
    id: "unwinding",
    label: "Unwinding",
    title: "Precision unwinding",
    story:
      "Every pouch starts as a multi-layer laminated film roll, held under constant tension so the material reaches the line flat and calm.",
    description:
      "Multi-layer laminated film rolls are tension-controlled and aligned for zero-wrinkle feeding.",
    specs: ["Tension held within ±2%", "Zero-wrinkle feeding"],
    image: "/assets/packingAbout/Step-by-Step-Manufacturing1.webp",
  },
  {
    id: "forming",
    label: "Forming",
    title: "Gusset & web forming",
    story:
      "The film is folded and registered with micron-level precision, shaping the geometry that will define each pouch.",
    description:
      "Film webs are folded and registered with micron-level accuracy to form the pouch geometry.",
    specs: ["Micron-level registration", "Consistent gusset geometry"],
    image: "/assets/packingAbout/Step-by-Step-Manufacturing2.webp",
  },
  {
    id: "production",
    label: "Production",
    title: "High-speed FFS production",
    story:
      "At full speed, the line runs on planned parameters, keeping every batch consistent from the first pouch to the last.",
    description:
      "AI-planned line parameters maintain consistent speed, registration, and batch traceability.",
    specs: ["AI-planned line parameters", "Batch traceability"],
    image: "/assets/packingAbout/Step-by-Step-Manufacturing3.webp",
  },
  {
    id: "sealing",
    label: "Sealing",
    title: "Thermal & ultrasonic sealing",
    story:
      "Sealant layers are welded under calibrated pressure, so every seam holds and every pouch stays sealed.",
    description:
      "High-metallocene sealant layers are welded under calibrated pressure for leak-proof integrity.",
    specs: ["High-metallocene sealant", "Calibrated pressure"],
    image: "/assets/packingAbout/Step-by-Step-Manufacturing4.webp",
  },
  {
    id: "shaping",
    label: "Shaping",
    title: "Pouch shaping",
    story:
      "Flat pouches take their final form here, standing upright and ready to present the product on shelf.",
    description: "Pouches are shaped into their final stand-up form.",
    specs: ["Stand-up final form"],
    image: "/assets/packingAbout/Step-by-Step-Manufacturing5.webp",
  },
  {
    id: "packing",
    label: "Packing",
    title: "IoT-verified packing",
    story:
      "Before dispatch, each batch is inspected automatically and tagged with IoT data, so its full history travels with it.",
    description:
      "Finished pouches undergo automated inspection and IoT batch tagging before dispatch.",
    specs: ["Automated inspection", "IoT batch tagging"],
    image: "/assets/packingAbout/Step-by-Step-Manufacturing6.webp",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function SmartFactoryProcess() {
  const [active, setActive] = useState(0);
  const storyRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start center", "end center"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const activeChapter = CHAPTERS[active];

  return (
    <section
      className="border-b border-[#F59121]/30 bg-[#F59121] py-14 sm:py-20 text-white"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main 2-Column Grid: Sticky Header + Image (Left 5/12) + Stages (Right 7/12) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Desktop Left Column (Header + Image Frame) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <header className="mb-6 lg:mb-8">
              <p className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#EA2427]">
                Inside the Smart Factory
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1F2023]">
                From raw laminate to sealed pouch, traced at every step.
              </h2>
            </header>

            <div className="hidden lg:block">
              <div className="relative aspect-[4/3] max-h-[55vh] w-full overflow-hidden rounded-2xl border-2 border-white/60 bg-white/20 shadow-lg">
              <AnimatePresence mode="sync" initial={false}>
                <motion.img
                  key={activeChapter.id}
                  src={activeChapter.image}
                  alt={activeChapter.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.6, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Compact "Now in" label & 0X / 06 counter */}
            <div className="mt-3 flex items-center justify-between text-xs text-[#1F2023]/75">
              <span>
                Now in{" "}
                <strong className="font-semibold text-[#1F2023]">
                  {activeChapter.label}
                </strong>
              </span>
              <span className="font-mono font-semibold tabular-nums text-[#1F2023]/75">
                0{active + 1} / 0{CHAPTERS.length}
              </span>
            </div>
            </div>
          </div>

          {/* Right Column: 6 Stages with Vertical Timeline Rail */}
          <div ref={storyRef} className="lg:col-span-7 relative pl-7 sm:pl-9">
            {/* Vertical Track */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[5px] top-4 w-[2px] bg-white/40"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: reduceMotion ? 1 : lineScale, originY: 0 }}
              className="absolute bottom-4 left-[5px] top-4 w-[2px] bg-[#EA2427]"
            />

            <div className="space-y-8 lg:space-y-10">
              {CHAPTERS.map((c, i) => {
                const isActive = i === active;
                return (
                  <motion.article
                    key={c.id}
                    id={`chapter-${c.id}`}
                    initial={
                      reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    onViewportEnter={() => setActive(i)}
                    transition={{
                      duration: reduceMotion ? 0 : 0.5,
                      ease: EASE,
                    }}
                    className="relative py-4 lg:py-6 flex flex-col justify-center scroll-mt-32"
                  >
                    {/* Rail Node: sits on the vertical line, outside text column */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 sm:-left-9 top-6 lg:top-8 h-3 w-3 rounded-full border-2 transition-colors duration-300 ${
                        isActive
                          ? "border-[#EA2427] bg-[#EA2427]"
                          : "border-[#EA2427]/50 bg-white"
                      }`}
                    />

                    {/* Mobile / Tablet Image (< lg) */}
                    <div className="mb-4 lg:hidden overflow-hidden rounded-xl border border-white/50 bg-white/20">
                      <img
                        src={c.image}
                        alt={c.title}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>

                    {/* Stage Number & Label */}
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-display text-xs font-bold tabular-nums ${
                          isActive ? "text-[#EA2427]" : "text-[#1F2023]/60"
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <span className="h-px w-8 bg-white/60" />
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1F2023]/80">
                        {c.label}
                      </span>
                    </div>

                    {/* Heading & Body */}
                    <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2023]">
                      {c.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm sm:text-base leading-relaxed text-[#1F2023]/90">
                      {c.story}
                    </p>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#1F2023]/75">
                      {c.description}
                    </p>

                    {/* Specs */}
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {c.specs.map((spec) => (
                        <li
                          key={spec}
                          className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white px-3 py-1 text-xs font-medium text-[#1F2023]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#EA2427]" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-10 pt-6 border-t border-white/30 flex justify-start">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-lg bg-[#EA2427] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d31f22]"
          >
            Read the Smart Factory story
            <ArrowRight className="h-4 w-4 stroke-[1.75]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
