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
import { CertifiedQuality } from "@/components/sections/certified-quality";
import { FormatTurntable } from "@/components/sections/format-turntable";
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
      <div className="overflow-hidden border-y border-white/25 bg-[#EA2427] py-3.5 text-white">
        <div className="animate-trinity-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 font-display text-xs font-semibold tracking-[0.18em] text-white whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59121]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. ABOUT US & SMART FACTORY PREVIEW */}
      <section id="about" className="bg-white section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Editorial Story & Smart Factory Capabilities */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-7 w-[2px] bg-trinity-red" />
                <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
                  <span className="font-semibold text-trinity-charcoal">About </span>
                  <span className="font-bold text-trinity-red">Us</span>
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
                <div className="flex items-center gap-3 rounded-xl border border-[#EA2427]/15 bg-white p-3.5 transition-colors hover:border-[#EA2427]/40">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EA2427]/[0.07] border border-[#EA2427]/20 text-trinity-red shadow-xs">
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
                <div className="flex items-center gap-3 rounded-xl border border-[#EA2427]/15 bg-white p-3.5 transition-colors hover:border-[#EA2427]/40">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EA2427]/[0.07] border border-[#EA2427]/20 text-trinity-red shadow-xs">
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
                  className="inline-flex items-center gap-2 rounded-lg bg-[#EA2427] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#d31f22]"
                >
                  Read Full Smart Factory Story
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right: Orange Industrial "Our Promise" Card */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#F59121]/40 bg-[#F59121] p-6 sm:p-8 text-white shadow-[0_24px_60px_-24px_rgba(245,145,33,0.4)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/[0.22] blur-3xl"
                />
                <div className="relative z-10 flex items-center justify-between mb-6">
                  <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 font-stat text-[11px] font-bold uppercase tracking-[0.16em] text-[#EA2427]">
                    Our Promise
                  </span>
                  <span className="font-stat text-[11px] font-semibold text-white">
                    3-Pillar Standard
                  </span>
                </div>

                <div className="relative z-10 space-y-4">
                  {BRAND_PROMISES.map((promise, idx) => (
                    <div
                      key={promise.id}
                      className="promise-item rounded-2xl border border-white/60 bg-white p-4 sm:p-5 shadow-sm transition-colors hover:border-[#EA2427]/50"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="font-stat text-sm font-bold text-[#EA2427] pt-0.5">
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="font-display text-base font-bold text-[#1F2023]">
                            {promise.title}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm font-medium text-[#2D2C2C]/80">
                            {promise.description}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#5B5F66]">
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
      <section id="solutions" className="bg-[#FFF8F1]/60 section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="flex items-center gap-3">
              <span className="h-8 w-[2px] bg-trinity-red" />
              <div>
                <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
                  <span className="font-semibold text-trinity-charcoal">What </span>
                  <span className="font-bold text-trinity-red">We Offer</span>
                </h2>
                <p className="mt-1 text-base text-trinity-charcoal/75">
                  Select any category to inspect its laminate engineering and barrier specs.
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
                className="reveal-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#F59121]/20 bg-white p-5 shadow-[0_6px_24px_-12px_rgba(45,44,44,0.08)] transition-shadow hover:border-[#EA2427]/45 hover:shadow-[0_20px_40px_-16px_rgba(234,36,39,0.16)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <CategoryIcon id={category.id} className="h-7 w-7 text-trinity-red" />
                  </div>

                  <div className="my-3 flex h-48 items-center justify-center rounded-xl bg-[#FFF6EC]/70 p-5 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                      className="h-36 w-full object-contain drop-shadow-[0_12px_14px_rgba(45,44,44,0.16)] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="mt-3 min-h-[2.75rem] font-display text-base leading-snug tracking-tight">
                    <span className="font-semibold text-trinity-charcoal block">
                      {category.titleLight}
                    </span>
                    <span className="font-bold text-trinity-red block">{category.titleBold}</span>
                  </h3>
                  <p className="mt-1.5 min-h-[2.5rem] text-sm text-trinity-charcoal/75 line-clamp-2">
                    {category.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-trinity-border/80 pt-3 text-xs font-semibold text-trinity-charcoal group-hover:text-trinity-red transition-colors">
                  <span>Inspect Engineering</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.article>
            ))}

            {/* Custom Packaging Feature Card */}
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={() => openConfiguratorModal(null)}
              className="reveal-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EA2427] bg-[#EA2427] p-5 text-white shadow-[0_18px_40px_-18px_rgba(234,36,39,0.55)] cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <CategoryIcon id="custom" className="h-7 w-7 text-white" />
                </div>

                <div className="my-3 flex h-48 items-center justify-center rounded-xl bg-white/12 p-5 overflow-hidden">
                  <img
                    src="/assets/layers/06_exploded_layers_reference.png"
                    alt="Custom multi-layer laminate structure"
                    className="max-h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-3 min-h-[2.75rem] font-display text-base leading-snug tracking-tight">
                  <span className="font-semibold text-white/95 block">Custom</span>
                  <span className="font-bold text-white block">Packaging</span>
                </h3>
                <p className="mt-1.5 min-h-[2.5rem] text-sm text-white/90 line-clamp-2">
                  Built around your product, industry, and packaging needs
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/30 pt-3 text-xs font-semibold text-white group-hover:text-[#FFF3E3] transition-colors">
                <span>Configure Your Pouch</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 6. CUSTOM FORMATS & ADD-ONS */}
      <FormatTurntable onConfigure={() => openConfiguratorModal(null)} />

      {/* 7. TRUST & CREDIBILITY */}
      <CertifiedQuality />

      {/* 8. PRE-FOOTER CALLOUT */}
      <section className="border-t border-trinity-border bg-white section-padding">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-trinity-charcoal">
            You&apos;ve spent years perfecting your product.
          </h2>
          <p className="mt-3 text-base text-trinity-charcoal/80 leading-[1.6]">
            We make sure it stays that way. From factory to shelf, your packaging shouldn&apos;t fail.
          </p>
          <div className="mt-6 flex items-center justify-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openConsultationModal(null)}
              className="inline-flex items-center gap-2 rounded-lg bg-trinity-red px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#d31f22] cursor-pointer"
            >
              Schedule a Consultation
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
}
