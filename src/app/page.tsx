"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import {
  BRAND_PROMISES,
  CUSTOM_FORMATS,
  FUNCTIONAL_ADDONS,
  PACKAGING_CATEGORIES,
} from "@/data/packaging";
import { TrinityRadialHero } from "@/components/hero/trinity-radial-hero";
// import { TrinityCinematicHero } from "@/components/hero/trinity-cinematic-hero";
import { EngineeredFromWithin } from "@/components/sections/engineered-from-within";
import { SmartFactoryProcess } from "@/components/sections/smart-factory-process";
import { CategoryIcon, FormatIcon } from "@/components/icons/trinity-icons";
import { useGlobalModals } from "@/components/modals/global-modals-provider";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  "AI-DRIVEN PRODUCTION PLANNING",
  "IOT ZERO-DEFECT BATCH TRACKING",
  "3 / 5 / 7-LAYER CO-EXTRUSION",
  "HIGH-METALLOCENE SEALANTS",
  "ARSR CHEMICAL-RESISTANT INKS",
  "ESD ELECTRONIC SHIELDING",
  "HIGH-SPEED FFS LINE TUNED",
];

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement | null>(null);

  const { openProductModal, openConfiguratorModal, openConsultationModal } =
    useGlobalModals();

  // GSAP Entrance & ScrollTrigger Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal-card", {
        scrollTrigger: {
          trigger: "#solutions",
          start: "top 82%",
          once: true,
        },
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power2.out",
      });

      gsap.from(".promise-item", {
        scrollTrigger: {
          trigger: "#about",
          start: "top 80%",
          once: true,
        },
        x: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="bg-white text-trinity-charcoal">
      {/* 1. HERO SECTION — Design 1: Radial HUD Centerpiece (Active) */}
      <TrinityRadialHero />

      {/* 1. HERO SECTION — Design 2: Cinematic Scroll-Scrubbed Orbital Showcase (Commented) */}
      {/* <TrinityCinematicHero /> */}

      {/* 2. INFINITE ENGINEERING MARQUEE */}
      <div className="overflow-hidden border-y border-white/10 bg-[#222121] py-3.5 text-white">
        <div className="animate-trinity-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 font-display text-xs font-semibold tracking-[0.18em] text-white/80 whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-trinity-orange" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. ABOUT US & SMART FACTORY PREVIEW */}
      <section id="about" className="bg-white pt-16 sm:pt-24 pb-10 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Editorial Story & Smart Factory Capabilities */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-7 w-[2px] bg-trinity-orange" />
                <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
                  <span className="font-light text-trinity-charcoal">ABOUT </span>
                  <span className="font-bold text-trinity-red">US</span>
                </h2>
              </div>

              <blockquote className="border-l-2 border-trinity-red pl-4 text-lg sm:text-xl font-bold text-trinity-charcoal leading-snug">
                If your packaging fails, your brand pays!
              </blockquote>

              <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-trinity-charcoal/80">
                <p>
                  Most packaging looks good in the factory. The real test happens after it leaves.
                  Through transportation, storage, handling, and changing climate conditions,
                  that&apos;s where failures begin to show. Leaks, stale products, broken seals.
                  Even a 1% seal failure rate is not just a loss of product. It is lost shelf space
                  and consumer trust.
                </p>
                <p>
                  Built on precision, our <strong className="text-trinity-charcoal">Smart Factory</strong>{" "}
                  approach combines AI-driven planning for faster speed-to-market and IoT-enabled
                  production for zero-defect batch tracking.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 rounded-xl border border-trinity-border bg-trinity-surface/70 p-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-trinity-border text-trinity-red shadow-xs">
                    <Cpu className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <div className="font-display text-xs font-bold text-trinity-charcoal">
                      AI-Driven Planning
                    </div>
                    <div className="text-[11px] text-trinity-charcoal/65">
                      Faster speed-to-market
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-trinity-border bg-trinity-surface/70 p-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-trinity-border text-trinity-red shadow-xs">
                    <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <div className="font-display text-xs font-bold text-trinity-charcoal">
                      IoT Batch Tracking
                    </div>
                    <div className="text-[11px] text-trinity-charcoal/65">
                      Zero-defect traceability
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-trinity-charcoal px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-trinity-red"
                >
                  Read Full Smart Factory Story
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right: Dark Industrial "Our Promise" Card */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-trinity-charcoal p-6 sm:p-8 text-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/[0.05] blur-3xl"
                />
                <div className="relative z-10 flex items-center justify-between mb-6">
                  <span className="font-stat text-xs font-bold uppercase tracking-[0.18em] text-trinity-orange">
                    Our Promise
                  </span>
                  <span className="font-stat text-[11px] font-medium text-white/50">
                    3-Pillar Standard
                  </span>
                </div>

                <div className="relative z-10 space-y-4">
                  {BRAND_PROMISES.map((promise, idx) => (
                    <div
                      key={promise.id}
                      className="promise-item rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 transition-colors hover:border-trinity-orange/40"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="font-stat text-sm font-bold text-trinity-red pt-0.5">
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="font-display text-base font-bold text-white">
                            {promise.title}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm font-medium text-white/85">
                            {promise.description}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-white/60">
                            {promise.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3B. SMART FACTORY 6-STEP MANUFACTURING PROCESS */}
      <SmartFactoryProcess />

      {/* 4. 3D ISOMETRIC LAMINATE ARCHITECTURE EXPLORER */}
      <EngineeredFromWithin />

      {/* 5. WHAT WE OFFER — ALL 7 CATEGORIES + CUSTOM PACKAGING MODAL TRIGGERS */}
      <section id="solutions" className="bg-trinity-surface/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="flex items-center gap-3">
              <span className="h-8 w-[2px] bg-trinity-orange" />
              <div>
                <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
                  <span className="font-light text-trinity-charcoal">WHAT </span>
                  <span className="font-bold text-trinity-red">WE OFFER</span>
                </h2>
                <p className="mt-1 text-sm text-trinity-charcoal/70">
                  Click any category to open its interactive engineering modal, or view all full specs.
                </p>
              </div>
            </div>

            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-trinity-red hover:underline"
            >
              View All 7 Full Specifications
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PACKAGING_CATEGORIES.map((category) => (
              <motion.article
                key={category.id}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                onClick={() => openProductModal(category)}
                className="reveal-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-trinity-border bg-white p-5 shadow-[0_6px_24px_-12px_rgba(45,44,44,0.1)] transition-shadow hover:border-trinity-charcoal/40 hover:shadow-[0_20px_40px_-16px_rgba(45,44,44,0.18)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <CategoryIcon id={category.id} className="h-7 w-7 text-trinity-charcoal" />
                    <span className="rounded bg-trinity-surface px-2 py-0.5 font-display text-[11px] font-semibold text-trinity-charcoal/65">
                      {category.code}
                    </span>
                  </div>

                  <div className="my-3 flex h-44 items-center justify-center rounded-xl bg-gradient-to-b from-white to-[#F7F7F6] p-3">
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                      className="max-h-36 w-auto object-contain drop-shadow-[0_12px_14px_rgba(45,44,44,0.16)] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="mt-3 font-display text-base leading-tight tracking-tight">
                    <span className="font-light text-trinity-charcoal block">
                      {category.titleLight}
                    </span>
                    <span className="font-bold text-trinity-red block">{category.titleBold}</span>
                  </h3>
                  <p className="mt-1 text-xs font-medium text-trinity-charcoal/70">
                    {category.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-trinity-border/80 pt-3 text-xs font-semibold text-trinity-charcoal group-hover:text-trinity-red transition-colors">
                  <span>Inspect Engineering</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.article>
            ))}

            {/* Custom Packaging Card */}
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={() => openConfiguratorModal(null)}
              className="reveal-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-trinity-charcoal bg-trinity-charcoal p-5 text-white shadow-lg cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <CategoryIcon id="custom" className="h-7 w-7 text-trinity-orange" />
                  <span className="rounded bg-white/10 px-2 py-0.5 font-display text-[11px] font-semibold text-trinity-orange">
                    11
                  </span>
                </div>

                <div className="my-3 flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/5 p-5 text-center">
                  <Layers className="h-10 w-10 text-trinity-orange mb-3" strokeWidth={1.3} />
                  <span className="font-display text-xs font-semibold uppercase tracking-wider text-white/85">
                    6 Formats · 4 Add-Ons
                  </span>
                  <span className="mt-1 text-[11px] text-white/60">Interactive Pouch Builder</span>
                </div>

                <h3 className="mt-3 font-display text-base leading-tight tracking-tight">
                  <span className="font-light text-white block">CUSTOM</span>
                  <span className="font-bold text-trinity-orange block">PACKAGING</span>
                </h3>
                <p className="mt-1 text-xs text-white/75">
                  Built around your product, industry, and packaging needs
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3 text-xs font-semibold text-trinity-orange">
                <span>Launch Configurator</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 6. CUSTOM FORMATS & ADD-ONS */}
      <section className="border-t border-trinity-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl tracking-tight">
                <span className="font-light text-trinity-charcoal">THE TRINITY </span>
                <span className="font-bold text-trinity-red">FORMAT STACK</span>
              </h2>
              <p className="mt-1 text-sm font-semibold text-trinity-charcoal/80">
                Built around your product, industry, & packaging needs
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/custom-packaging"
                className="text-xs font-bold text-trinity-red hover:underline"
              >
                Explore All Formats & Add-Ons →
              </Link>
              <button
                type="button"
                onClick={() => openConfiguratorModal(null)}
                className="inline-flex items-center gap-2 rounded-lg bg-trinity-charcoal px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-black cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-trinity-orange" />
                Open Interactive Configurator
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CUSTOM_FORMATS.map((fmt) => (
              <motion.button
                key={fmt.id}
                type="button"
                whileHover={{ y: -3 }}
                onClick={() => openConfiguratorModal(null)}
                className="flex flex-col items-center rounded-xl border border-trinity-border bg-trinity-surface/40 p-4 text-center transition-colors hover:border-trinity-charcoal hover:bg-white cursor-pointer"
              >
                <FormatIcon id={fmt.id} className="h-9 w-9 text-trinity-charcoal mb-3" />
                <span className="font-display text-xs font-bold text-trinity-charcoal leading-snug">
                  {fmt.name}
                </span>
              </motion.button>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-trinity-border bg-trinity-surface/50 p-5 sm:p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-trinity-red mb-4">
              Functional Add-Ons
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FUNCTIONAL_ADDONS.map((addon) => (
                <div key={addon.id} className="rounded-xl bg-white p-4 border border-trinity-border">
                  <div className="font-display text-xs font-bold text-trinity-charcoal">
                    {addon.name}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-trinity-charcoal/70">
                    {addon.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRE-FOOTER CALLOUT */}
      <section className="border-t border-trinity-border bg-trinity-surface/40 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-trinity-charcoal">
            You&apos;ve spent years perfecting your product.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-trinity-charcoal/75">
            We make sure it stays that way. From factory to shelf, your packaging shouldn&apos;t fail.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openConsultationModal(null)}
              className="inline-flex items-center gap-2 rounded-lg bg-trinity-red px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#d31f22] cursor-pointer"
            >
              Reach Out Now for a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </motion.button>
            <Link
              href="/contact"
              className="rounded-lg border border-trinity-border bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-trinity-charcoal hover:border-trinity-charcoal"
            >
              Visit Contact Page
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
