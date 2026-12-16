"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { Award, Leaf } from "lucide-react";

interface TestimonialProof {
  quote: string;
  specLine: string;
  name: string;
  role: string;
  initials: string;
}

const TESTIMONIALS: TestimonialProof[] = [
  {
    quote:
      "Switching to Trinity's 4-ply metallocene laminate cut our transit pouch leaks to near zero across monsoon shipments.",
    specLine: "Run: 12,000 pouches · Film: 4-ply metallocene",
    name: "R. Subramanian",
    role: "Head of Operations, Southern Agro Foods",
    initials: "RS",
  },
  {
    quote:
      "Their high-speed FFS roll stock runs at 120 packs/min on our vertical lines with consistent hot-tack seal strength.",
    specLine: "Run: 48,000 packs · Line: 120 packs/min FFS",
    name: "Meenakshi Sundaram",
    role: "Procurement Lead, Kaveri Dairy & Beverages",
    initials: "MS",
  },
  {
    quote:
      "Rotogravure color consistency and solventless lamination quality matched our export audit requirements on the first run.",
    specLine: "Run: 25,000 pouches · Process: 8-color rotogravure",
    name: "Arvind Krishnan",
    role: "Quality Director, Deccan Personal Care",
    initials: "AK",
  },
];

const ROTATION_INTERVAL_MS = 5000;

function RegistrationTarget({
  inView,
  shouldReduceMotion,
  offsetX = 0,
  offsetY = 0,
}: {
  inView: boolean;
  shouldReduceMotion: boolean | null;
  offsetX?: number;
  offsetY?: number;
}) {
  return (
    <motion.svg
      width="16"
      height="16"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      initial={
        shouldReduceMotion
          ? { x: 0, y: 0, opacity: 1 }
          : { x: offsetX, y: offsetY, opacity: 0.4 }
      }
      animate={inView ? { x: 0, y: 0, opacity: 1 } : undefined}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="text-[#1F2023]/60 shrink-0"
    >
      <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1" />
      <line x1="9" y1="0" x2="9" y2="18" stroke="currentColor" strokeWidth="1" />
      <line x1="0" y1="9" x2="18" y2="9" stroke="currentColor" strokeWidth="1" />
    </motion.svg>
  );
}

function CmykColorBar({
  inView,
  shouldReduceMotion,
}: {
  inView: boolean;
  shouldReduceMotion: boolean | null;
}) {
  const swatches = [
    { color: "#00AEEF", label: "Cyan" },
    { color: "#EC008C", label: "Magenta" },
    { color: "#FFC20E", label: "Yellow" },
    { color: "#1F2023", label: "Black" },
    { color: "#E11D2E", label: "Trinity Red" },
  ];

  return null;
}

export function CertifiedQuality() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, ROTATION_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [shouldReduceMotion, isPaused]);

  const current = TESTIMONIALS[activeIdx];
  const proofNum = `0${activeIdx + 1}`;

  const densitySegments = [
    { color: "#00AEEF", width: "25%", delay: 0.1 },
    { color: "#EC008C", width: "25%", delay: 0.2 },
    { color: "#FFC20E", width: "25%", delay: 0.3 },
    { color: "#1F2023", width: "24.94%", delay: 0.4 },
  ];

  return (
    <section
      ref={sectionRef}
      className="border-t border-[#E6E4DF] bg-white py-10 md:py-14 lg:py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Top CMYK Color Bar */}
        <CmykColorBar inView={inView} shouldReduceMotion={shouldReduceMotion} />

        {/* Proof Sheet Frame (Paper #FAF9F6 inside white section) */}
        <div className="my-3 rounded-2xl border border-dashed border-[#E6E4DF] bg-[#FAF9F6] p-4 sm:p-6 lg:p-8">
          {/* One-Row Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 md:mb-7 lg:mb-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="inline-block rounded border border-[#E6E4DF] bg-white px-2.5 py-0.5 font-mono text-xs font-medium uppercase tracking-wider text-[#1F2023]">
                  JOB 2026-0412 · QC PASSED
                </span>
                <span className="font-mono text-xs text-[#5B5F66]">
                  Registration aligned
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="h-7 w-[2px] bg-[#E11D2E]" />
                <h2 className="font-display text-[32px] md:text-[38px] lg:text-[44px] leading-[1.1] tracking-tight text-[#1F2023] flex items-center gap-3">
                  <span>
                    <span className="font-normal">Certified </span>
                    <span className="font-bold text-[#E11D2E]">Quality</span>
                  </span>
                  <RegistrationTarget
                    inView={inView}
                    shouldReduceMotion={shouldReduceMotion}
                    offsetX={-6}
                    offsetY={6}
                  />
                </h2>
              </div>
            </div>

            <p className="font-body text-sm sm:text-base text-[#5B5F66] leading-[1.55] max-w-md">
              Every batch is produced under audited food-contact and industrial
              quality systems in our Chennai facility.
            </p>
          </div>

          {/* 12-Column Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 md:gap-4 items-stretch">
            {/* LEFT STACK (Cols 1-7): ISO on top, FSSAI + Pass-Rate side by side */}
            <div className="lg:col-span-7 flex flex-col gap-3 md:gap-4">
              {/* ISO 9001:2015 Card */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.4 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[14px] md:rounded-2xl border border-[#E6E4DF] bg-white p-4 md:p-5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#E11D2E]/30 bg-[#FAF9F6] text-[#E11D2E]">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-[#1F2023]">
                      ISO 9001:2015
                    </div>
                    <p className="font-body text-sm text-[#5B5F66]">
                      Certified Quality Management System for rotogravure &amp; lamination
                    </p>
                  </div>
                </div>
                <span className="self-start sm:self-center shrink-0 font-mono text-[11px] uppercase tracking-wider text-[#5B5F66] border border-[#E6E4DF] rounded px-2 py-0.5 bg-[#FAF9F6]">
                  SEAL INTEGRITY: PASSED
                </span>
              </motion.div>

              {/* Bottom Sub-Grid: FSSAI + Pass-Rate */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 flex-1">
                {/* FSSAI Card */}
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="flex flex-col justify-between rounded-[14px] md:rounded-2xl border border-[#E6E4DF] border-t-2 border-t-dashed border-t-[#1F2023]/30 bg-white p-4 md:p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="font-display text-base font-bold text-[#1F2023]">
                        FSSAI Food-Contact
                      </div>
                      <Leaf className="h-4 w-4 text-[#E11D2E] shrink-0" />
                    </div>
                    <p className="font-body text-sm text-[#5B5F66]">
                      Compliant virgin-grade mLLDPE &amp; solventless adhesive systems
                    </p>
                  </div>
                  <div className="mt-4 font-mono text-xs text-[#5B5F66]">
                    Food-grade certified
                  </div>
                </motion.div>

                {/* Pass-Rate Card */}
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="flex flex-col justify-between rounded-[14px] md:rounded-2xl border border-[#E6E4DF] bg-white p-4 md:p-5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="font-display text-base font-bold text-[#1F2023]">
                      Batch Pass Rate
                    </div>
                    <span className="font-display text-lg font-bold text-[#E11D2E] tabular-nums">
                      99.94%
                    </span>
                  </div>

                  <div className="my-3">
                    <div className="h-2.5 w-full rounded-sm bg-[#FAF9F6] border border-[#E6E4DF] overflow-hidden flex">
                      {densitySegments.map((seg, i) => (
                        <motion.div
                          key={i}
                          initial={{ width: shouldReduceMotion ? seg.width : "0%" }}
                          animate={inView ? { width: seg.width } : undefined}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.45,
                            delay: shouldReduceMotion ? 0 : seg.delay,
                            ease: "easeOut",
                          }}
                          className="h-full"
                          style={{ backgroundColor: seg.color }}
                        />
                      ))}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-[#5B5F66]">
                      <span>C 25%</span>
                      <span>M 25%</span>
                      <span>Y 25%</span>
                      <span>K 24.94%</span>
                    </div>
                  </div>

                  <div className="font-mono text-xs text-[#5B5F66]">
                    IoT-verified pass rate
                  </div>
                </motion.div>
              </div>
            </div>

            {/* RIGHT STACK (Cols 8-12): Proof Card stretching full height */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-[14px] md:rounded-2xl border border-[#E6E4DF] bg-white"
            >
              {/* Thin Charcoal Header Strip */}
              <div className="bg-[#1F2023] px-5 py-2.5 flex items-center justify-between text-white">
                <span className="font-mono text-xs font-medium uppercase tracking-wider">
                  PROOF {proofNum} / 0{TESTIMONIALS.length} · CLIENT SIGN-OFF
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 md:p-6 lg:p-7">
                <div aria-live="polite" className="mt-0">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIdx}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -8 }
                      }
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <blockquote className="font-body text-[18px] md:text-[20px] lg:text-[22px] text-[#1F2023] leading-[1.45]">
                        &ldquo;{current.quote}&rdquo;
                      </blockquote>

                      <div className="mt-3 font-mono text-xs text-[#5B5F66]">
                        {current.specLine}
                      </div>

                      {/* Signature Row */}
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-dashed border-[#E6E4DF] pt-4">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF9F6] border border-[#E6E4DF] font-mono text-xs font-bold text-[#1F2023]">
                            {current.initials}
                          </span>
                          <div>
                            <div className="font-display text-sm font-bold text-[#1F2023]">
                              {current.name}
                            </div>
                            <div className="font-body text-xs text-[#5B5F66]">
                              {current.role}
                            </div>
                          </div>
                        </div>

                        {/* Rotated Red APPROVED Stamp (8% red fill, -4deg) */}
                        <motion.div
                          key={`stamp-${activeIdx}`}
                          initial={
                            shouldReduceMotion ? { scale: 1 } : { scale: 1.15 }
                          }
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.12, ease: "easeOut" }}
                          className="shrink-0 -rotate-4 scale-80 sm:scale-100 rounded border-2 border-[#E11D2E] bg-[#E11D2E]/[0.08] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[#E11D2E]"
                        >
                          APPROVED
                        </motion.div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Footer Row: Proof Tabs + Batch Line */}
                <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#E6E4DF]">
                  <div className="flex items-center gap-1.5">
                    {TESTIMONIALS.map((t, idx) => {
                      const isActive = idx === activeIdx;
                      return (
                        <button
                          key={t.name}
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          aria-label={`View proof 0${idx + 1} from ${t.name}`}
                          className={`rounded border px-2.5 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                            isActive
                              ? "border-[#E11D2E] bg-[#E11D2E] text-white"
                              : "border-[#E6E4DF] bg-white text-[#5B5F66] hover:border-[#1F2023]/40 hover:text-[#1F2023]"
                          }`}
                        >
                          0{idx + 1}
                        </button>
                      );
                    })}
                  </div>

                  <span className="font-mono text-xs text-[#5B5F66]">
                    Batch 2026-0412 · Released
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CMYK Color Bar */}
        <CmykColorBar inView={inView} shouldReduceMotion={shouldReduceMotion} />
      </div>
    </section>
  );
}
