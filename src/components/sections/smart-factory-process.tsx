"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProcessStep {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "unwinding",
    label: "Unwinding",
    title: "Precision unwinding",
    description:
      "Multi-layer laminated film rolls are tension-controlled and aligned for zero-wrinkle feeding.",
    image: "/assets/packingAbout/Step-by-Step-Manufacturing1.webp",
  },
  {
    id: "forming",
    label: "Forming",
    title: "Gusset & web forming",
    description:
      "Film webs are folded and registered with micron-level accuracy to form the pouch geometry.",
    image: "/assets/packingAbout/Step-by-Step-Manufacturing2.webp",
  },
  {
    id: "production",
    label: "Production",
    title: "High-speed FFS production",
    description:
      "AI-planned line parameters maintain consistent speed, registration, and batch traceability.",
    image: "/assets/packingAbout/Step-by-Step-Manufacturing3.webp",
  },
  {
    id: "sealing",
    label: "Sealing",
    title: "Thermal & ultrasonic sealing",
    description:
      "High-metallocene sealant layers are welded under calibrated pressure for leak-proof integrity.",
    image: "/assets/packingAbout/Step-by-Step-Manufacturing4.webp",
  },
  {
    id: "shaping",
    label: "Shaping",
    title: "Pouch shaping",
    description:
      "Pouches are shaped into their final stand-up form.",
    image: "/assets/packingAbout/Step-by-Step-Manufacturing5.webp",
  },
  {
    id: "packing",
    label: "Packing",
    title: "IoT-verified packing",
    description:
      "Finished pouches undergo automated inspection and IoT batch tagging before dispatch.",
    image: "/assets/packingAbout/Step-by-Step-Manufacturing6.webp",
  },
];

export function SmartFactoryProcess() {
  const [activeStep, setActiveStep] = useState(4); // Default to Step 5 (Shaping) or 0
  const current = PROCESS_STEPS[activeStep];
  const progressPct = ((activeStep + 1) / PROCESS_STEPS.length) * 100;

  const handlePrev = () =>
    setActiveStep((prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  const handleNext = () =>
    setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);

  return (
    <section className="border-b border-trinity-border bg-white pb-16 sm:pb-24 pt-4">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top 6-Step Timeline Stepper */}
        <div className="relative mb-8 sm:mb-10">
          {/* Background Track */}
          <div
            aria-hidden="true"
            className="absolute left-[8%] right-[8%] top-2.5 h-[2px] bg-trinity-border"
          />
          {/* Active Red Progress Track */}
          <div
            aria-hidden="true"
            className="absolute left-[8%] top-2.5 h-[2px] bg-trinity-red transition-all duration-300"
            style={{
              width: `${(activeStep / (PROCESS_STEPS.length - 1)) * 84}%`,
            }}
          />

          <div className="relative z-10 grid grid-cols-6 gap-1">
            {PROCESS_STEPS.map((step, idx) => {
              const isCompleted = idx < activeStep;
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? "border-trinity-red bg-white ring-4 ring-trinity-red/15 scale-110"
                        : isCompleted
                          ? "border-trinity-red bg-trinity-red"
                          : "border-trinity-border bg-white group-hover:border-trinity-charcoal/40"
                    }`}
                  />
                  <span
                    className={`mt-2.5 text-[10px] sm:text-xs font-medium transition-colors ${
                      isActive
                        ? "font-bold text-trinity-charcoal"
                        : "text-trinity-charcoal/55 group-hover:text-trinity-charcoal"
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Split Card */}
        <div className="overflow-hidden rounded-2xl border border-trinity-border bg-white shadow-[0_20px_50px_-24px_rgba(45,44,44,0.14)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left: Manufacturing Image */}
            <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[340px] bg-trinity-surface overflow-hidden">
              <img
                key={current.id}
                src={current.image}
                alt={current.title}
                className="h-full w-full object-cover transition-opacity duration-300"
              />
            </div>

            {/* Right: Step Details & Controls */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-10">
              <div>
                <div className="font-stat text-xs font-bold uppercase tracking-wider text-trinity-red">
                  Step {activeStep + 1} of {PROCESS_STEPS.length}
                </div>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-trinity-charcoal tracking-tight">
                  {current.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-trinity-charcoal/70">
                  {current.description}
                </p>
              </div>

              <div className="mt-8">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Previous step"
                    onClick={handlePrev}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-trinity-border bg-white text-trinity-charcoal transition-colors hover:border-trinity-charcoal cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next step"
                    onClick={handleNext}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-trinity-red text-white shadow-sm transition-colors hover:bg-[#d31f22] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-trinity-border/70">
                  <div
                    className="h-full rounded-full bg-trinity-orange transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Traceability Note & CTA */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-trinity-charcoal/70 max-w-md">
            Every batch is traceable, so any issue can be traced back to its source.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-lg bg-trinity-red px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#d31f22] shrink-0"
          >
            Read the Smart Factory story
          </Link>
        </div>
      </div>
    </section>
  );
}
