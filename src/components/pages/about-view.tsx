"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Cpu, Factory, FlaskConical, ShieldCheck } from "lucide-react";
import { BRAND_PROMISES } from "@/data/packaging";
import { TrinityWave } from "@/components/brand/trinity-wave";
import { useGlobalModals } from "@/components/modals/global-modals-provider";

gsap.registerPlugin(ScrollTrigger);

const SMART_FACTORY_PILLARS = [
  {
    icon: Cpu,
    title: "AI-Driven Planning",
    description:
      "Predictive production scheduling and material allocation for faster speed-to-market without compromising film or lamination cure times.",
  },
  {
    icon: ShieldCheck,
    title: "IoT Zero-Defect Batch Tracking",
    description:
      "Real-time sensor monitoring across printing, lamination, and slitting lines ensures consistent seal strength, colour accuracy, and traceability batch after batch.",
  },
  {
    icon: FlaskConical,
    title: "Drop, Burst & Seal Validation",
    description:
      "Every structure is tested for drop impact, burst resistance, moisture/oxygen barrier, and high-speed FFS seal integrity before full rollout.",
  },
  {
    icon: Factory,
    title: "Advanced Printing & Lamination",
    description:
      "High-definition rotogravure & surface/reverse printing paired with solvent and solventless lamination for chemical, oil, and climate resilience.",
  },
];

export function AboutView() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { openConsultationModal, openConfiguratorModal } = useGlobalModals();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-white text-trinity-charcoal">
      {/* Orange Hero */}
      <section className="relative overflow-hidden bg-[#F59121] text-white py-16 sm:py-24">
        <TrinityWave variant="footer" tone="onOrange" className="absolute inset-0 h-full w-full opacity-80" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F59121]/55 via-[#F59121]/18 to-transparent"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-white/85 mb-6">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white font-semibold">About Us</span>
          </nav>

          <h1 className="about-reveal font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            WE DON&apos;T JUST PRINT.{" "}
            <span className="text-[#EA2427]">WE ENGINEER.</span>
          </h1>
          <p className="about-reveal mt-4 max-w-2xl text-base sm:text-lg text-white/95 leading-relaxed">
            Trinity Plas Tech makes custom flexible packaging that is built to survive the journey,
            not only to look good on the shelf.
          </p>
        </div>
      </section>

      {/* Brand Story — Full Brochure Copy */}
      <section className="py-16 sm:py-20 border-b border-trinity-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-7 w-[2px] bg-trinity-orange" />
              <h2 className="font-display text-2xl sm:text-3xl tracking-tight">
                <span className="font-light">IF YOUR PACKAGING FAILS, </span>
                <span className="font-bold text-trinity-red">YOUR BRAND PAYS!</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-trinity-charcoal/85">
              Most packaging looks good in the factory. The real test happens after it leaves.
              Through transportation, storage, handling, and changing climate conditions, that&apos;s
              where failures begin to show. Leaks, stale products, broken seals. Even a 1% seal
              failure rate is not just a loss of product. It is lost shelf space and consumer trust.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-trinity-charcoal/85">
              At Trinity Plas Tech, we do not just supply packaging. We engineer performance systems.
              While others focus on how packaging looks on the shelf, we focus on how it survives
              the journey to get there.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-trinity-charcoal/85">
              Every structure is designed with purpose, ensuring it performs not just in
              production, but across real-world conditions. Our facility brings together advanced
              printing, smart production systems, and streamlined processes to deliver consistency
              at scale. The result is packaging that performs reliably, batch after batch.
            </p>
            <p className="text-sm sm:text-base font-semibold text-trinity-charcoal">
              Less risk. More reliability. Packaging you can count on!
            </p>
          </div>

          {/* Our Promise */}
          <div className="lg:col-span-5 rounded-2xl border border-[#F59121]/30 bg-[#FFF8F1] p-6 sm:p-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-trinity-red mb-5">
              Our Promise
            </h2>
            <div className="divide-y divide-trinity-border">
              {BRAND_PROMISES.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2 font-display text-base font-bold text-trinity-charcoal">
                    <CheckCircle2 className="h-4 w-4 text-trinity-red shrink-0" />
                    {item.title}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-trinity-charcoal/85">
                    {item.description}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-trinity-charcoal/70">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Smart Factory Grid */}
      <section className="py-16 sm:py-20 bg-[#FFF8F1]/60 border-b border-trinity-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl tracking-tight">
              <span className="font-light">THE </span>
              <span className="font-bold text-trinity-red">SMART FACTORY</span>
              <span className="font-light"> APPROACH</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-trinity-charcoal/75">
              Built on precision, combining AI-driven planning with IoT-enabled production for
              zero-defect batch tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SMART_FACTORY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-trinity-border bg-white p-6 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#EA2427]/20 bg-[#EA2427]/[0.07] text-[#EA2427] mb-4">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-base font-bold text-trinity-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-trinity-charcoal/75">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-5">
          <h2 className="font-display text-2xl font-bold text-trinity-charcoal">
            Ready to engineer packaging that survives the journey?
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => openConsultationModal(null)}
              className="inline-flex items-center gap-2 rounded-lg bg-trinity-red px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#d31f22] cursor-pointer"
            >
              Request Free Consultation
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => openConfiguratorModal(null)}
              className="rounded-lg border border-[#EA2427] px-5 py-3 text-xs sm:text-sm font-semibold text-[#EA2427] hover:bg-[#EA2427] hover:text-white transition-colors cursor-pointer"
            >
              Configure Custom Pouch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
