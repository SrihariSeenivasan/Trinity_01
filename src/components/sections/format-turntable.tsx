"use client";

import { useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { CUSTOM_FORMATS } from "@/data/packaging";
import {
  PouchTurntableCanvas,
  type FormatId,
} from "@/components/sections/pouch-turntable-canvas";
import { FormatViewerModal } from "@/components/sections/FormatViewerModal";

interface FormatTurntableProps {
  onConfigure: () => void;
}

const ADDON_CHIPS = [
  "Tear Notches",
  "Euro Holes & Round Punches",
  "D-Cut Handles",
  "One-Way Degassing Valves",
];

function CMYKBar() {
  return (
    <div className="flex items-center justify-between border-y border-[#E6E4DF] bg-[#FAF9F6] px-4 py-2 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-2.5 w-2.5 bg-[#00AEEF]" />
          <span className="h-2.5 w-2.5 bg-[#EC008C]" />
          <span className="h-2.5 w-2.5 bg-[#FFF200]" />
          <span className="h-2.5 w-2.5 bg-[#1F2023]" />
          <span className="h-2.5 w-2.5 bg-[#E11D2E]" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5B5F66]">
          CMYK + SPOT
        </span>
      </div>
      <span className="select-none font-mono text-xs text-[#5B5F66]" aria-hidden="true">
        ⊕
      </span>
    </div>
  );
}

export function FormatTurntable({ onConfigure }: FormatTurntableProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const reduce = Boolean(useReducedMotion());

  const [activeFormat, setActiveFormat] = useState<FormatId>("stand-up-zipper");
  const [hoveredFormat, setHoveredFormat] = useState<FormatId | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -24]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], [0.4, 1, 1, 0.35]);

  const activeFormatObj = CUSTOM_FORMATS.find((f) => f.id === activeFormat);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative overflow-hidden border-t border-[#E6E4DF] bg-white"
      >

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-2xl tracking-tight text-[#1F2023] sm:text-3xl">
                <span className="font-semibold">The Trinity </span>
                <span className="font-bold text-[#E11D2E]">Format Stack</span>
              </h2>
              <p className="mt-1 text-sm font-medium text-[#5B5F66] sm:text-base">
                Built around your product, industry &amp; packaging needs
              </p>
            </div>

            <button
              type="button"
              onClick={onConfigure}
              className="inline-flex cursor-pointer items-center gap-2 self-start rounded-lg bg-[#E11D2E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#c81827] sm:text-sm md:self-auto"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Configure
            </button>
          </div>

          {/* Stage + rack */}
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Stage */}
            <motion.div
              style={reduce ? undefined : { y: stageY, opacity: stageOpacity }}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6E4DF] bg-white p-4 sm:p-6 lg:col-span-7"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-[#5B5F66]">
                <span>W: 120 mm</span>
                <span className="text-[10px] uppercase tracking-widest text-[#1F2023]/60">
                  360° Turntable · Drag to inspect
                </span>
                <span>H: 180 mm</span>
              </div>

              <PouchTurntableCanvas
                activeFormat={activeFormat}
                hoveredFormat={hoveredFormat}
                reducedMotion={reduce}
                className="h-[300px] sm:h-[380px]"
              />

              <div className="mt-2 flex items-center justify-between gap-3 border-t border-[#E6E4DF] pt-3">
                <p className="truncate font-mono text-[11px] text-[#5B5F66]">
                  {activeFormatObj?.name}
                </p>
                <button
                  type="button"
                  onClick={() => setViewerOpen(true)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#EA2427] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#d31f22] cursor-pointer"
                >
                  Open 3D viewer
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>

            {/* Rack */}
            <div className="flex flex-col divide-y divide-[#E6E4DF] overflow-hidden rounded-2xl border border-[#E6E4DF] bg-white lg:col-span-5">
              {CUSTOM_FORMATS.map((fmt, idx) => {
                const id = fmt.id as FormatId;
                const isActive = id === activeFormat;
                return (
                  <motion.button
                    key={fmt.id}
                    type="button"
                    initial={reduce ? { opacity: 1 } : { opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : undefined}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    onClick={() => setActiveFormat(id)}
                    onMouseEnter={() => setHoveredFormat(id)}
                    onMouseLeave={() => setHoveredFormat(null)}
                    onFocus={() => setHoveredFormat(id)}
                    onBlur={() => setHoveredFormat(null)}
                    aria-pressed={isActive}
                    className={`group flex flex-1 cursor-pointer items-start gap-3.5 border-l-4 px-5 py-4 text-left transition-all ${
                      isActive
                        ? "border-l-[#EA2427] bg-[#EA2427]/[0.05]"
                        : "border-l-transparent hover:translate-x-[6px] hover:bg-[#FFF8F1]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono text-xs font-bold ${
                        isActive ? "text-[#E11D2E]" : "text-[#5B5F66]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-display text-sm font-bold ${
                            isActive ? "text-[#E11D2E]" : "text-[#1F2023]"
                          }`}
                        >
                          {fmt.name}
                        </span>
                        {isActive && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#E11D2E]">
                            ◀ Active
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#5B5F66]">
                        {fmt.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Add-ons: static reference chips */}
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-[#E6E4DF] bg-white px-4 py-3.5">
            <span className="mr-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#5B5F66]">
              Add-Ons
            </span>
            {ADDON_CHIPS.map((name, i) => (
              <span
                key={name}
                className="inline-flex items-center gap-2 rounded-full border border-[#F59121]/30 bg-[#FFF8F1] px-3.5 py-1.5 text-xs font-medium text-[#1F2023]"
              >
                <span className="font-mono text-[10px] font-bold text-[#E11D2E]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <FormatViewerModal
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
        initialFormat={activeFormat}
      />
    </>
  );
}