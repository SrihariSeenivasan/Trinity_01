"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flame, Layers, Maximize2, Minimize2, RotateCcw, Shield, Sparkles } from "lucide-react";

interface LaminateLayerItem {
  id: string;
  code: string;
  name: string;
  material: string;
  benefit: string;
  detail: string;
  shieldTarget: string;
  asset: string;
  icon: "print" | "barrier" | "bond" | "seal";
}

const LAMINATE_LAYERS: LaminateLayerItem[] = [
  {
    id: "outer-print",
    code: "LAYER 01",
    name: "Outer Print Film",
    material: "12 µm PET / BOPP",
    benefit: "Scuff & UV Shield.",
    detail:
      "Surface or reverse rotogravure print film engineered for razor-sharp shelf presence, scratch resistance, and matte/gloss tactile finishes.",
    shieldTarget: "Shelf Impact & Abrasion",
    asset: "/assets/layers/02_outer_print_film.png",
    icon: "print",
  },
  {
    id: "barrier-core",
    code: "LAYER 02",
    name: "High-Barrier Core",
    material: "12 µm MET-PET / Aluminium Foil",
    benefit: "99.9% OTR / WVTR Lock.",
    detail:
      "Reflective metallic barrier film that blocks oxygen, moisture vapour, UV light, and volatile aroma migration across long-haul climate swings.",
    shieldTarget: "Oxygen, Moisture & UV",
    asset: "/assets/layers/03_high_barrier_core.png",
    icon: "barrier",
  },
  {
    id: "lamination-bond",
    code: "LAYER 03",
    name: "Specialised Lamination Bond",
    material: "Solvent / Solventless PU",
    benefit: "Zero Delamination.",
    detail:
      "Translucent high-strength polyurethane adhesive matrix engineered to resist aggressive surfactants, edible oils, essential fragrances, and heat.",
    shieldTarget: "Oils, Surfactants & Stress",
    asset: "/assets/layers/04_lamination_bond.png",
    icon: "bond",
  },
  {
    id: "inner-sealant",
    code: "LAYER 04",
    name: "Engineered Inner Sealant",
    material: "40–120 µm mLLDPE",
    benefit: "High-Speed FFS Weld.",
    detail:
      "Smooth, milky-white high-metallocene sealant tuned for hydraulic drop impact, sharp-grain puncture resistance, and leak-proof seals.",
    shieldTarget: "Drop, Burst & Seal Integrity",
    asset: "/assets/layers/05_inner_sealant.png",
    icon: "seal",
  },
];

function LayerIcon({
  icon,
  className = "h-4 w-4",
}: {
  icon: LaminateLayerItem["icon"];
  className?: string;
}) {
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
  const [activeIdx, setActiveIdx] = useState<number | null>(0);
  const [isExpanded, setIsExpanded] = useState(true);
  const completePouchRef = useRef<HTMLImageElement | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const animateLayers = useCallback((selected: number | null, expanded: boolean) => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
    const spreadScale = isMobile ? 0.58 : 1;

    if (selected === null && !expanded) {
      // Kill any pending delayed tweens so no layer glitches after mouse leave
      if (completePouchRef.current) {
        gsap.killTweensOf(completePouchRef.current);
        gsap.to(completePouchRef.current, {
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
        });
      }

      layerRefs.current.forEach((el) => {
        if (!el) return;
        gsap.killTweensOf(el);
        gsap.to(el, {
          x: 0,
          y: 0,
          z: 0,
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          opacity: 0,
          duration: 0.4,
          ease: "power3.out",
        });
      });
      return;
    }

    // Fade out complete pouch to reveal individual physical layers
    if (completePouchRef.current) {
      gsap.killTweensOf(completePouchRef.current);
      gsap.to(completePouchRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    }

    // Animate each of the 4 layers independently with realistic 3D peel/separation
    layerRefs.current.forEach((el, idx) => {
      if (!el) return;
      const isSelected = idx === selected;
      const delta = selected !== null ? idx - selected : 0;

      // Base fan positions so all 4 layers remain visible in their true stacking order
      let x = (idx - 1.5) * 26 * spreadScale;
      let y = (idx - 1.5) * 6 * spreadScale;
      let z = (3 - idx) * 14;
      let rotateY = -12;
      let rotateX = 3;
      let scale = 0.96;
      let opacity = 0.72;

      if (isSelected) {
        // Selected layer peels/separates farther outward with pronounced 3D perspective
        x = (idx === 0 ? -56 : idx === 1 ? -22 : idx === 2 ? 18 : 54) * spreadScale;
        y = (idx === 0 ? -14 : idx === 1 ? -6 : idx === 2 ? 4 : 12) * spreadScale;
        z = idx === 0 ? 78 : idx === 1 ? 56 : idx === 2 ? 42 : 52;
        rotateY = idx === 0 ? -20 : idx === 1 ? -16 : idx === 2 ? -13 : -10;
        rotateX = idx === 0 ? 6 : 4;
        scale = 1.04;
        opacity = 1;
      } else if (delta < 0) {
        // Layers in front of selected peel slightly aside so selected is clearly visible
        x -= 16 * spreadScale;
        z += 12;
        opacity = 0.48;
      } else {
        // Layers behind selected stay visible in stack
        x += 12 * spreadScale;
        opacity = 0.82;
      }

      gsap.to(el, {
        x,
        y,
        z,
        rotateY,
        rotateX,
        scale,
        opacity,
        duration: 0.55,
        delay: Math.abs(delta) * 0.03,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  }, []);

  useEffect(() => {
    animateLayers(activeIdx, isExpanded);
  }, [activeIdx, isExpanded, animateLayers]);

  const activeLayer = activeIdx !== null ? LAMINATE_LAYERS[activeIdx] : null;

  return (
    <section className="relative overflow-hidden border-b border-trinity-border bg-white section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Title, Instruction & 4 Interactive Layer Cards */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-7 w-[2px] bg-trinity-red" />
              <h2 className="font-display text-2xl sm:text-3xl tracking-tight text-trinity-charcoal">
                <span className="font-semibold">Engineered </span>
                <span className="font-bold text-trinity-red">From Within</span>
              </h2>
            </div>

            <p className="text-base sm:text-[17px] text-trinity-charcoal/80 leading-[1.6]">
              Explore the 4-ply laminate structure. Hover any layer to inspect its role in the exploded cross-section.
            </p>

            {/* Interactive Layer List */}
            <div
              className="mt-6 space-y-3"
              onMouseLeave={() => {
                // Only auto-reset on desktop hover-out
                if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                  setActiveIdx(null);
                }
              }}
            >
              {LAMINATE_LAYERS.map((layer, idx) => {
                const isSelected = activeIdx === idx;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() =>
                      setActiveIdx((prev) => (prev === idx ? null : idx))
                    }
                    className={`group relative w-full min-h-[82px] overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "border-trinity-red/45 bg-trinity-surface shadow-[0_14px_30px_-14px_rgba(234,36,39,0.22)]"
                        : "border-trinity-border bg-white hover:border-trinity-charcoal/30 hover:bg-trinity-surface/50"
                    }`}
                  >
                    {/* Red Accent Bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-1 bg-trinity-red transition-transform duration-300 origin-top ${
                        isSelected ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                            isSelected
                              ? "bg-trinity-red text-white"
                              : "bg-trinity-surface text-trinity-charcoal/70 group-hover:text-trinity-red"
                          }`}
                        >
                          <LayerIcon icon={layer.icon} className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-xs font-bold uppercase tracking-widest text-trinity-red">
                              {layer.code}
                            </span>
                            <span className="text-sm font-medium text-trinity-charcoal">
                              · {layer.material}
                            </span>
                          </div>
                          <div className="font-display text-sm sm:text-base font-bold text-trinity-charcoal">
                            {layer.name}
                          </div>
                        </div>
                      </div>

                      <span className="hidden sm:inline-block rounded-full border border-trinity-border bg-white px-2.5 py-0.5 font-display text-xs font-semibold text-trinity-charcoal/85 shrink-0">
                        {layer.benefit}
                      </span>
                    </div>

                    {/* Expanded Technical Details */}
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isSelected
                          ? "grid-rows-[1fr] opacity-100 mt-3"
                          : "grid-rows-[0fr] opacity-0 mt-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pl-11 space-y-1.5">
                          <p className="text-xs leading-relaxed text-trinity-charcoal/75">
                            {layer.detail}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-semibold text-trinity-charcoal/85">
                            <span>Benefit: {layer.benefit}</span>
                            <span className="text-trinity-red">
                              Target: {layer.shieldTarget}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mobile / Explicit Reset to Assembled View */}
            {activeIdx !== null && (
              <div className="mt-4 flex items-center justify-between lg:hidden">
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-trinity-border bg-white px-3 py-1.5 text-xs font-semibold text-trinity-charcoal hover:border-trinity-red hover:text-trinity-red cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Return to Assembled Pouch
                </button>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Clean White 3D Pouch & Independent Layer Visualization */}
          <div className="lg:col-span-6">
            <div
              ref={stageRef}
              className="relative flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-trinity-charcoal p-5 sm:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] overflow-hidden text-white"
            >
              {/* Subtle Blueprint Grid + Clean Neutral Spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.08)_0%,transparent_68%)]"
              />

              {/* Top-Right Expand / Assemble Button */}
              <div className="relative z-20 flex w-full justify-end mb-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsExpanded((prev) => !prev);
                    setActiveIdx(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-display text-xs font-medium text-white/85 backdrop-blur-sm transition-colors hover:border-white/40 hover:text-white cursor-pointer"
                >
                  {isExpanded ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5 text-trinity-red" />
                      Assemble Pouch
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5 text-trinity-red" />
                      Expand Layers
                    </>
                  )}
                </button>
              </div>

              {/* 3D Aligned Pouch Stage */}
              <div
                className="relative w-full max-w-[320px] sm:max-w-[400px] h-[280px] sm:h-[350px] flex items-center justify-center"
                style={{ perspective: "1400px" }}
              >
                {/* Soft realistic ground shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 h-6 w-[54%] rounded-full bg-black/20 blur-xl"
                />

                {/* Default State: Complete Assembled Pouch */}
                <div className="pointer-events-none absolute inset-0 scale-[2.35]">
                  <img
                    ref={completePouchRef}
                    src="/assets/layers/01_complete_pouch.png"
                    alt="Trinity Plas Tech Complete Assembled Pouch"
                    className="h-full w-full object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.22)]"
                  />
                </div>

                {/* 4 Independent Layer PNGs aligned to the exact same coordinate space */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {LAMINATE_LAYERS.map((layer, idx) => {
                    const isSelected = activeIdx === idx;
                    return (
                      <div
                        key={layer.id}
                        ref={(el) => {
                          layerRefs.current[idx] = el;
                        }}
                        style={{
                          zIndex: 40 - idx * 5,
                          transformStyle: "preserve-3d",
                          opacity: 0,
                        }}
                        className="absolute inset-0 will-change-transform"
                      >
                        <img
                          src={layer.asset}
                          alt={layer.name}
                          className={`h-full w-full object-contain scale-[1.85] transition-[filter] duration-300 ${
                            isSelected
                              ? "drop-shadow-[0_24px_32px_rgba(234,36,39,0.26)]"
                              : "drop-shadow-[0_14px_20px_rgba(0,0,0,0.16)]"
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Connecting Indicator & Live Layer Info Strip */}
              <div className="relative z-10 mt-6 w-full border-t border-white/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-colors ${
                      activeLayer ? "bg-trinity-red animate-pulse" : "bg-trinity-orange/70"
                    }`}
                  />
                  <span className="font-stat text-xs font-bold uppercase tracking-wider text-white">
                    {activeLayer
                      ? `${activeLayer.code} · ${activeLayer.name}`
                      : "Assembled 4-Ply Pouch"}
                  </span>
                </div>
                <span className="text-xs font-medium text-white/65">
                  {activeLayer
                    ? `${activeLayer.material} — ${activeLayer.benefit}`
                    : "Hover or tap any layer on the left to inspect"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
