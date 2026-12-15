"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  BRAND_CONTACT,
  PACKAGING_CATEGORIES,
  type PackagingCategory,
} from "@/data/packaging";
import { TrinityWave } from "@/components/brand/trinity-wave";
import { useGlobalModals } from "@/components/modals/global-modals-provider";

gsap.registerPlugin(ScrollTrigger);

const SHORT_CATEGORY_LABELS: Record<string, string> = {
  "food-packaging": "Food",
  "liquid-packaging": "Liquid",
  "personal-care-packaging": "Personal Care",
  "general-repack": "General Repack",
  "industrial-packaging": "Industrial",
  "agro-chemical-packaging": "Agro-Chem",
  "agarbatti-incense-packaging": "Agarbatti",
};

// Per-product atmospheric lighting accents (aligned with Trinity's palette)
const PRODUCT_GLOWS: Record<string, { primary: string; secondary: string }> = {
  "food-packaging": {
    primary: "rgba(245, 145, 33, 0.24)",
    secondary: "rgba(234, 36, 39, 0.14)",
  },
  "liquid-packaging": {
    primary: "rgba(56, 189, 248, 0.20)",
    secondary: "rgba(245, 145, 33, 0.12)",
  },
  "personal-care-packaging": {
    primary: "rgba(244, 114, 182, 0.20)",
    secondary: "rgba(245, 145, 33, 0.12)",
  },
  "general-repack": {
    primary: "rgba(251, 146, 60, 0.22)",
    secondary: "rgba(234, 36, 39, 0.12)",
  },
  "industrial-packaging": {
    primary: "rgba(148, 163, 184, 0.22)",
    secondary: "rgba(245, 145, 33, 0.14)",
  },
  "agro-chemical-packaging": {
    primary: "rgba(74, 222, 128, 0.18)",
    secondary: "rgba(245, 145, 33, 0.12)",
  },
  "agarbatti-incense-packaging": {
    primary: "rgba(245, 145, 33, 0.26)",
    secondary: "rgba(234, 36, 39, 0.16)",
  },
};

export function TrinityCinematicHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const { openProductModal, openConfiguratorModal } = useGlobalModals();

  const total = PACKAGING_CATEGORIES.length;
  const activeCategory: PackagingCategory = PACKAGING_CATEGORIES[activeIdx];
  const isLongTitle = activeCategory.titleLight.length > 13;
  const glow = PRODUCT_GLOWS[activeCategory.id] ?? PRODUCT_GLOWS["food-packaging"];

  // Position all orbital product cards around a 3D perspective arc based on continuous progress [0..total-1]
  const updateOrbitPositions = useCallback(
    (progress: number) => {
      const clamped = Math.max(0, Math.min(total - 1, progress));
      const nearest = Math.round(clamped);
      if (nearest !== activeIdxRef.current) {
        activeIdxRef.current = nearest;
        setActiveIdx(nearest);
      }

      const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
      const isTablet =
        typeof window !== "undefined" &&
        window.innerWidth >= 640 &&
        window.innerWidth < 1024;

      const radiusX = isMobile ? 165 : isTablet ? 270 : 380;
      const radiusY = isMobile ? 22 : 34;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const offset = idx - clamped; // 0 = center focal product
        const absOffset = Math.abs(offset);
        const angle = offset * 0.62; // radians along the arc

        const x = Math.sin(angle) * radiusX;
        const y = (1 - Math.cos(angle)) * radiusY + absOffset * 8;
        const scale = Math.max(0.42, 1 - absOffset * 0.24);
        const rotateY = offset * -18;
        const rotateZ = offset * 3.5;
        const opacity = absOffset > 2.35 ? 0 : Math.max(0, 1 - absOffset * 0.42);
        const zIndex = Math.round(30 - absOffset * 10);

        gsap.set(el, {
          x,
          y,
          scale,
          rotationY: rotateY,
          rotationZ: rotateZ,
          opacity,
          zIndex,
          force3D: true,
        });
      });
    },
    [total]
  );

  // Jump to a specific product index (via pills, arrows, or swipe)
  const goToIndex = useCallback(
    (targetIdx: number) => {
      const wrapped = ((targetIdx % total) + total) % total;
      const st = scrollTriggerRef.current;
      if (st) {
        const targetScroll =
          st.start + (st.end - st.start) * (wrapped / (total - 1));
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      } else {
        updateOrbitPositions(wrapped);
      }
    },
    [total, updateOrbitPositions]
  );

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Initial orbit layout
    updateOrbitPositions(0);

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    // Initialize Lenis smooth scrolling synced with GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Entrance reveal for headline
      if (headlineRef.current) {
        gsap.from(headlineRef.current.querySelectorAll(".hero-reveal-line"), {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      // Pinned, scrubbed ScrollTrigger driving the orbital carousel
      const proxy = { progress: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${(total - 1) * 520}`,
          pin: true,
          scrub: 1.1,
          anticipatePin: 1,
          snap: {
            snapTo: 1 / (total - 1),
            duration: { min: 0.25, max: 0.55 },
            delay: 0.08,
            ease: "power2.inOut",
          },
          onUpdate: (self) => {
            updateOrbitPositions(self.progress * (total - 1));
          },
        },
      });

      tl.to(proxy, {
        progress: total - 1,
        ease: "none",
        duration: 1,
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;
    }, sectionRef);

    const handleResize = () => {
      updateOrbitPositions(activeIdxRef.current);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      scrollTriggerRef.current = null;
      ctx.revert();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
    };
  }, [total, updateOrbitPositions]);

  // Touch swipe handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 42) {
      goToIndex(diff > 0 ? activeIdx + 1 : activeIdx - 1);
    }
    touchStartX.current = null;
  };

  return (
    <section
      ref={sectionRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-[100svh] min-h-[640px] max-h-[980px] w-full overflow-hidden bg-trinity-charcoal-deep text-white flex flex-col justify-between select-none"
    >
      {/* Dynamic Atmospheric Spotlight & Lighting */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 50% 44%, ${glow.primary} 0%, ${glow.secondary} 34%, rgba(34,33,33,0.97) 74%)`,
        }}
      />

      {/* Signature Wave Lines */}
      <TrinityWave
        variant="hero"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full -translate-y-4 opacity-55"
      />

      {/* Subtle Orbital Ring Guide */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] sm:h-[580px] sm:w-[580px] lg:h-[720px] lg:w-[720px] rounded-full border border-white/[0.06] z-[1]"
      />

      {/* TOP BAR: Brand Badge + Minimal Navigation + Category Switcher */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-trinity-orange backdrop-blur-sm">
            <Sparkles className="h-3 w-3" />
            Smart Factory · Chennai
          </span>
          <nav
            aria-label="Hero quick navigation"
            className="hidden md:flex items-center gap-4 text-xs font-medium text-white/70"
          >
            <a href="#solutions" className="hover:text-white transition-colors">
              Solutions
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#formats" className="hover:text-white transition-colors">
              Formats
            </a>
          </nav>
        </div>

        {/* Category Switcher Pills */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous product"
            onClick={() => goToIndex(activeIdx - 1)}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white hover:border-trinity-orange hover:text-trinity-orange cursor-pointer transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <div className="hidden xl:flex items-center gap-1">
            {PACKAGING_CATEGORIES.map((cat, idx) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => goToIndex(idx)}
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
          <div className="flex xl:hidden items-center px-2 font-stat text-[11px] font-medium tracking-wide text-white/85">
            {SHORT_CATEGORY_LABELS[activeCategory.id] ?? activeCategory.titleLight}
          </div>
          <button
            type="button"
            aria-label="Next product"
            onClick={() => goToIndex(activeIdx + 1)}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white hover:border-trinity-orange hover:text-trinity-orange cursor-pointer transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* CENTER STAGE: Giant Editorial Watermark + 3D Orbital Product Carousel */}
      <div
        ref={stageRef}
        className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        {/* Background Giant Product Name Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center leading-[0.88] tracking-[0.04em] uppercase font-stat font-extrabold px-2 z-0 transition-opacity duration-500"
        >
          <span
            className={`block whitespace-nowrap bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-transparent bg-clip-text text-transparent ${
              isLongTitle
                ? "text-[clamp(2rem,6vw,5.25rem)]"
                : "text-[clamp(2.6rem,8.2vw,7rem)]"
            }`}
          >
            {activeCategory.titleLight}
          </span>
          <span className="block whitespace-nowrap text-[clamp(2.8rem,8.8vw,7.5rem)] bg-gradient-to-b from-trinity-orange/[0.16] via-trinity-red/[0.06] to-transparent bg-clip-text text-transparent">
            {activeCategory.titleBold}
          </span>
        </div>

        {/* Orbital Product Items */}
        <div className="relative z-10 h-[280px] sm:h-[360px] lg:h-[430px] w-full flex items-center justify-center">
          {PACKAGING_CATEGORIES.map((cat, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={cat.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                onClick={() =>
                  isActive ? openProductModal(cat) : goToIndex(idx)
                }
                role="button"
                tabIndex={isActive ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isActive) openProductModal(cat);
                    else goToIndex(idx);
                  }
                }}
                aria-label={
                  isActive
                    ? `Inspect ${cat.titleLight} ${cat.titleBold}`
                    : `Select ${cat.titleLight} ${cat.titleBold}`
                }
                className="absolute flex items-center justify-center cursor-pointer will-change-transform"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Ground shadow under active product */}
                {isActive && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 h-6 w-[65%] rounded-full bg-black/75 blur-xl"
                  />
                )}
                <img
                  src={cat.image}
                  alt={cat.imageAlt}
                  className="h-[230px] sm:h-[310px] lg:h-[390px] w-auto max-w-[260px] sm:max-w-[360px] lg:max-w-[440px] object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.82)] transition-[filter] duration-300"
                  style={{
                    filter: isActive ? "brightness(1.04)" : "brightness(0.65)",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* BOTTOM BAR: Headline + Dynamic Product Info + CTAs | Key Metric + Scroll Indicator */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-5 sm:pb-7 flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6">
        <div className="max-w-xl">
          <div className="mb-1.5 inline-flex items-center gap-2 font-stat text-[11px] font-semibold uppercase tracking-[0.16em] text-trinity-orange">
            <span>{activeCategory.code}</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span className="text-white/85">
              {activeCategory.titleLight} {activeCategory.titleBold}
            </span>
          </div>

          <h1
            ref={headlineRef}
            className="font-display text-2xl sm:text-3xl lg:text-[clamp(1.75rem,3.6svh,2.5rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-white"
          >
            <span className="hero-reveal-line block">
              WE DON&apos;T JUST PRINT.
            </span>
            <span className="hero-reveal-line block">WE ENGINEER.</span>
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed line-clamp-2">
            {activeCategory.subtitle || BRAND_CONTACT.tagline}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => openProductModal(activeCategory)}
              className="inline-flex items-center gap-2 rounded-lg bg-trinity-red px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-black/30 hover:bg-[#d31f22] active:scale-[0.98] transition-all cursor-pointer"
            >
              Inspect {SHORT_CATEGORY_LABELS[activeCategory.id] ?? activeCategory.titleLight}
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => openConfiguratorModal(activeCategory)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 active:scale-[0.98] transition-all cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4 text-trinity-orange" />
              Configure Pouch
            </button>
          </div>
        </div>

        {/* Bottom-Right: Dynamic Product Metric + Scroll Indicator */}
        <div className="flex items-end justify-between lg:flex-col lg:items-end gap-3 shrink-0">
          <div className="lg:text-right">
            <div className="font-stat text-4xl sm:text-5xl lg:text-[clamp(3rem,7svh,4.5rem)] font-bold leading-none tracking-tight bg-gradient-to-br from-white via-trinity-orange to-trinity-red bg-clip-text text-transparent">
              {activeCategory.keyMetric.value}
            </div>
            <div className="mt-1 inline-flex items-center gap-2 font-stat text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-white/80">
              <span className="h-[2px] w-4 rounded-full bg-trinity-orange" />
              {activeCategory.keyMetric.label}
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
            <span>Scroll to explore</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-trinity-orange" />
          </div>
        </div>
      </div>
    </section>
  );
}
