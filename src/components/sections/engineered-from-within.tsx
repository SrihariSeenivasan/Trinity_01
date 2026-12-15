"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Flame, Layers, Shield, Sparkles, Maximize2, Minimize2 } from "lucide-react";

interface LaminateLayerItem {
  id: string;
  code: string;
  name: string;
  shortName: string;
  material: string;
  metric: string;
  detail: string;
  shieldTarget: string;
  icon: "print" | "barrier" | "bond" | "seal";
  planeStyle: string;
  glowColor: string;
  badgeClass: string;
}

const LAMINATE_LAYERS: LaminateLayerItem[] = [
  {
    id: "outer-print",
    code: "LAYER 01",
    name: "High-Definition Outer Print Film",
    shortName: "Outer Print",
    material: "12 µm PET / BOPP",
    metric: "Scuff & UV Shield",
    detail:
      "Surface or reverse rotogravure print film engineered for razor-sharp shelf presence, scratch resistance, and matte/gloss tactile finishes.",
    shieldTarget: "Shelf Impact & Abrasion",
    icon: "print",
    planeStyle:
      "bg-gradient-to-br from-[#343333] via-[#262525] to-[#171616] border-white/25 text-white",
    glowColor: "rgba(255, 255, 255, 0.22)",
    badgeClass: "bg-trinity-charcoal text-white",
  },
  {
    id: "barrier-core",
    code: "LAYER 02",
    name: "Metalised / High-Barrier Core",
    shortName: "Barrier Core",
    material: "12 µm MET-PET / Alu-Foil",
    metric: "99.9% OTR / WVTR Lock",
    detail:
      "Blocks oxygen, moisture vapour, UV light, and volatile aroma or chemical migration across long-haul climate swings.",
    shieldTarget: "Oxygen, Moisture & UV",
    icon: "barrier",
    planeStyle:
      "bg-gradient-to-br from-[#EA2427] via-[#C91D20] to-[#8F1214] border-[#FF6B6D]/45 text-white",
    glowColor: "rgba(234, 36, 39, 0.45)",
    badgeClass: "bg-trinity-red text-white",
  },
  {
    id: "lamination-bond",
    code: "LAYER 03",
    name: "Specialised Lamination Bond",
    shortName: "PU Bond",
    material: "Solvent / Solventless PU",
    metric: "Zero Delamination",
    detail:
      "High-strength polyurethane adhesive matrix engineered to resist aggressive surfactants, edible oils, essential fragrances, and heat.",
    shieldTarget: "Oils, Surfactants & Stress",
    icon: "bond",
    planeStyle:
      "bg-gradient-to-br from-[#F59121] via-[#E57C10] to-[#B85C05] border-[#FFC078]/50 text-[#1D1C1C]",
    glowColor: "rgba(245, 145, 33, 0.45)",
    badgeClass: "bg-trinity-orange text-trinity-charcoal",
  },
  {
    id: "inner-sealant",
    code: "LAYER 04",
    name: "Engineered Inner Sealant",
    shortName: "Inner Sealant",
    material: "40–120 µm mLLDPE",
    metric: "High-Speed FFS Weld",
    detail:
      "High-metallocene sealant tuned for hydraulic drop impact, sharp-grain puncture resistance, and leak-proof seals even through residue.",
    shieldTarget: "Drop, Burst & Seal Integrity",
    icon: "seal",
    planeStyle:
      "bg-gradient-to-br from-[#FFFFFF] via-[#F2F1EF] to-[#DFDDD9] border-trinity-charcoal/20 text-trinity-charcoal",
    glowColor: "rgba(245, 145, 33, 0.25)",
    badgeClass: "bg-trinity-surface text-trinity-charcoal border border-trinity-border",
  },
];

function LayerIcon({ icon, className = "h-4 w-4" }: { icon: LaminateLayerItem["icon"]; className?: string }) {
  switch (icon) {
    case "print":
      return <Sparkles className={className} strokeWidth={1.75} />;
    case "barrier":
      return <Shield className={className} strokeWidth={1.75} />;
    case "bond":
      return <Layers className={className} strokeWidth={1.75} />;
    case "seal":
      return <Flame className={className} strokeWidth={1.75} />;
  }
}

export function EngineeredFromWithin() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isExploded, setIsExploded] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const scrollSpread = useTransform(scrollYProgress, [0.1, 0.5], [0.88, 1.04]);

  useEffect(() => {
    if (isPaused || hoveredIdx !== null) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % LAMINATE_LAYERS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPaused, hoveredIdx]);

  const focusedIdx = hoveredIdx ?? activeIdx;
  const activeLayer = LAMINATE_LAYERS[focusedIdx];

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden border-b border-trinity-border bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Header + Interactive 4-Layer Architecture Selector */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-7 w-[2px] bg-trinity-orange" />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] tracking-tight">
                <span className="font-light text-trinity-charcoal">ENGINEERED </span>
                <span className="font-bold text-trinity-red">FROM WITHIN</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-trinity-charcoal/75">
              Every Trinity structure is purpose-built from outer print clarity to inner sealant
              toughness. Inspect each layer of our 4-ply engineering stack.
            </p>

            {/* Interactive Layer List */}
            <div className="mt-7 space-y-2.5">
              {LAMINATE_LAYERS.map((layer, idx) => {
                const isSelected = focusedIdx === idx;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => {
                      setActiveIdx(idx);
                      setHoveredIdx(idx);
                    }}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className={`group relative w-full overflow-hidden rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-trinity-charcoal/30 bg-trinity-surface shadow-[0_12px_28px_-14px_rgba(45,44,44,0.22)]"
                        : "border-trinity-border/80 bg-white hover:border-trinity-charcoal/25 hover:bg-trinity-surface/40"
                    }`}
                  >
                    {/* Animated active vertical indicator */}
                    {isSelected && (
                      <motion.span
                        layoutId="engineeredActiveBar"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-trinity-orange to-trinity-red"
                      />
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs transition-colors ${
                            isSelected
                              ? "bg-trinity-red text-white"
                              : "bg-trinity-surface text-trinity-charcoal/70 group-hover:text-trinity-red"
                          }`}
                        >
                          <LayerIcon icon={layer.icon} className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-stat text-[10px] font-bold uppercase tracking-widest text-trinity-red">
                              {layer.code}
                            </span>
                            <span className="text-[10px] font-medium text-trinity-charcoal/50">
                              · {layer.material}
                            </span>
                          </div>
                          <div className="font-display text-sm font-bold text-trinity-charcoal">
                            {layer.name}
                          </div>
                        </div>
                      </div>

                      <span className="hidden sm:inline-block rounded-full bg-white px-2.5 py-0.5 border border-trinity-border font-stat text-[10px] font-semibold text-trinity-charcoal/75 shrink-0">
                        {layer.metric}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="mt-2.5 pl-9 text-xs leading-relaxed text-trinity-charcoal/75">
                            {layer.detail}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: 3D Isometric Exploded Laminate Showcase Stage (Dribbble-inspired) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-trinity-charcoal/15 bg-[#1D1C1C] p-6 sm:p-8 text-white shadow-[0_28px_60px_-20px_rgba(29,28,28,0.45)] min-h-[470px] sm:min-h-[520px] flex flex-col justify-between">
              {/* Subtle Blueprint Grid + Ambient Trinity Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(245,145,33,0.16)_0%,rgba(234,36,39,0.09)_35%,transparent_72%)]"
              />

              {/* Stage Top Bar: Live Telemetry + Exploded/Bonded Toggle */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-2 w-2 rounded-full bg-trinity-orange animate-pulse" />
                  <span className="font-stat text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75">
                    4-Ply Laminate Cross-Section
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsExploded((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-stat text-[11px] font-medium text-white/85 backdrop-blur-sm transition-colors hover:border-trinity-orange hover:text-trinity-orange cursor-pointer"
                >
                  {isExploded ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5 text-trinity-orange" />
                      Bond Stack
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5 text-trinity-orange" />
                      Explode Layers
                    </>
                  )}
                </button>
              </div>

              {/* Center 3D Isometric Film Planes — Hovering package or left content expands the stack */}
              <motion.div
                style={{ scale: scrollSpread }}
                onMouseEnter={() => {
                  if (hoveredIdx === null) setHoveredIdx(activeIdx);
                }}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative z-10 my-6 flex h-[280px] sm:h-[310px] items-center justify-center"
              >
                <div
                  className="relative h-full w-full max-w-[400px] flex items-center justify-center"
                  style={{ perspective: "1200px" }}
                >
                  {LAMINATE_LAYERS.map((layer, idx) => {
                    const isFocused = focusedIdx === idx;
                    const isHovered = hoveredIdx === idx;
                    const isAnyHovered = hoveredIdx !== null;
                    const shouldExpand = isExploded || isAnyHovered;
                    const spreadX = shouldExpand ? (idx - 1.5) * 46 : (idx - 1.5) * 4;
                    const spreadY = shouldExpand ? (idx - 1.5) * -10 : (idx - 1.5) * 2;
                    const hoverLift = isHovered ? -14 : 0;

                    return (
                      <motion.button
                        key={layer.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        onMouseEnter={() => {
                          setHoveredIdx(idx);
                          setActiveIdx(idx);
                        }}
                        onMouseLeave={() => setHoveredIdx(null)}
                        aria-label={`Inspect ${layer.name}`}
                        animate={{
                          x: spreadX,
                          y: spreadY + hoverLift,
                          scale: isHovered ? 1.08 : isFocused ? 1.02 : isAnyHovered ? 0.94 : 0.98,
                          opacity: isHovered ? 1 : isAnyHovered ? 0.55 : isFocused ? 1 : isExploded ? 0.85 : 0.95,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 24,
                        }}
                        style={{
                          zIndex: isHovered ? 60 : isFocused ? 50 : 40 - idx * 5,
                          transformStyle: "preserve-3d",
                        }}
                        className="absolute h-60 w-40 sm:h-68 sm:w-48 cursor-pointer focus:outline-none"
                      >
                        <div
                          className={`relative h-full w-full overflow-hidden rounded-[3px] border p-4 sm:p-5 transition-all duration-300 ${
                            layer.planeStyle
                          } ${
                            isHovered
                              ? "ring-2 ring-trinity-orange ring-offset-2 ring-offset-[#1D1C1C]"
                              : isFocused
                                ? "ring-2 ring-trinity-orange/80 ring-offset-2 ring-offset-[#1D1C1C]"
                                : ""
                          }`}
                          style={{
                            clipPath:
                              "polygon(0% 0%, 100% 0%, 100% 14%, 96.5% 15.5%, 100% 17%, 100% 100%, 0% 100%, 0% 17%, 3.5% 15.5%, 0% 14%)",
                            transform: shouldExpand
                              ? "rotateY(-16deg) rotateX(4deg)"
                              : "rotateY(-4deg) rotateX(0deg)",
                            boxShadow: isHovered
                              ? `0 28px 50px -12px rgba(0,0,0,0.85), 0 0 36px 0px ${layer.glowColor}`
                              : isFocused
                                ? `0 20px 38px -12px rgba(0,0,0,0.75), 0 0 24px -4px ${layer.glowColor}`
                                : "0 14px 26px -14px rgba(0,0,0,0.7)",
                            transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease",
                          }}
                        >
                          {/* Realistic 4-side crimped heat-seal border */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 border-[6px] border-black/15"
                            style={{
                              backgroundImage:
                                "repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 2px, transparent 2px, transparent 4px)",
                              maskImage:
                                "linear-gradient(#fff 0 0), linear-gradient(#fff 0 0)",
                              maskClip: "border-box, content-box",
                              maskComposite: "exclude",
                              padding: "6px",
                            }}
                          />
                          {/* Soft pouch pillow highlight & bottom gusset shadow */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-2 rounded-[2px] bg-gradient-to-br from-white/15 via-transparent to-black/25"
                          />
                          {/* Specular film sheen on active/hovered layer */}
                          {isFocused && (
                            <motion.div
                              aria-hidden="true"
                              initial={{ x: "-100%" }}
                              animate={{ x: "180%" }}
                              transition={{
                                duration: 1.6,
                                repeat: Infinity,
                                repeatDelay: 1.8,
                                ease: "easeInOut",
                              }}
                              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                            />
                          )}

                          {/* Corner registration marks */}
                          <div className="flex items-start justify-between">
                            <span className="font-stat text-[10px] font-bold uppercase tracking-widest opacity-80">
                              {layer.code}
                            </span>
                            <span className="font-stat text-[10px] font-semibold uppercase tracking-wider opacity-75">
                              {layer.material}
                            </span>
                          </div>

                          <div className="mt-8 text-left">
                            <div className="font-display text-sm sm:text-base font-bold leading-tight">
                              {layer.shortName}
                            </div>
                            <div className="mt-0.5 font-stat text-[10px] opacity-75">
                              {layer.metric}
                            </div>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Stage Bottom HUD: Active / Hovered Layer Full Details */}
              <div className="relative z-20 rounded-2xl border border-white/10 bg-white/[0.05] p-4 sm:p-5 backdrop-blur-md">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLayer.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-2.5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                      <div>
                        <div className="font-stat text-[10px] font-bold uppercase tracking-widest text-trinity-orange">
                          {activeLayer.code} · {hoveredIdx !== null ? "Inspecting" : "Selected"}
                        </div>
                        <div className="mt-0.5 font-display text-sm font-bold text-white">
                          {activeLayer.name}
                        </div>
                      </div>

                      <div>
                        <div className="font-stat text-[10px] uppercase tracking-wider text-white/50">
                          Structure Gauge
                        </div>
                        <div className="mt-0.5 font-stat text-xs font-semibold text-white">
                          {activeLayer.material}
                        </div>
                      </div>

                      <div>
                        <div className="font-stat text-[10px] uppercase tracking-wider text-white/50">
                          Protection Target
                        </div>
                        <div className="mt-0.5 font-stat text-xs font-semibold text-trinity-orange">
                          {activeLayer.shieldTarget}
                        </div>
                      </div>
                    </div>

                    <p className="border-t border-white/10 pt-2.5 text-xs leading-relaxed text-white/75">
                      {activeLayer.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
