"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check, SlidersHorizontal } from "lucide-react";
import { CUSTOM_FORMATS, FUNCTIONAL_ADDONS, PACKAGING_CATEGORIES } from "@/data/packaging";
import { TrinityWave } from "@/components/brand/trinity-wave";
import { FormatIcon } from "@/components/icons/trinity-icons";
import { useGlobalModals } from "@/components/modals/global-modals-provider";

export function CustomPackagingView() {
  const [selectedCategory, setSelectedCategory] = useState("FOOD PACKAGING");
  const [selectedFormatId, setSelectedFormatId] = useState(CUSTOM_FORMATS[2].id);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["tear-notches"]);

  const { openConsultationModal, openConfiguratorModal } = useGlobalModals();

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const activeFormat = CUSTOM_FORMATS.find((f) => f.id === selectedFormatId) ?? CUSTOM_FORMATS[0];
  const activeAddOnNames = FUNCTIONAL_ADDONS.filter((a) => selectedAddOns.includes(a.id)).map(
    (a) => a.name
  );

  return (
    <div className="bg-white text-trinity-charcoal">
      {/* Header */}
      <section className="relative overflow-hidden bg-trinity-charcoal text-white py-14 sm:py-20">
        <TrinityWave variant="footer" className="absolute inset-0 h-full w-full opacity-50" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 mb-5">
            <Link href="/" className="hover:text-trinity-orange">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Custom Packaging</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            CUSTOM <span className="text-trinity-orange">PACKAGING</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/80 leading-relaxed">
            Built around your product, industry, & packaging needs. Select from The Trinity Format
            Stack and Functional Add-Ons below, or open the floating configurator modal.
          </p>
        </div>
      </section>

      {/* The Trinity Format Stack (All 6 Formats) */}
      <section className="py-14 sm:py-18 border-b border-trinity-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-trinity-red">
                The Trinity Format Stack
              </h2>
              <p className="mt-1 text-sm text-trinity-charcoal/75">
                Choose a pouch or roll-stock architecture engineered for your filling line and shelf
                goals.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openConfiguratorModal(null)}
              className="inline-flex items-center gap-2 rounded-lg border border-trinity-charcoal px-4 py-2 text-xs font-semibold text-trinity-charcoal hover:bg-trinity-charcoal hover:text-white transition-colors cursor-pointer self-start"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Open Modal Configurator
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CUSTOM_FORMATS.map((fmt) => {
              const isSelected = fmt.id === selectedFormatId;
              return (
                <motion.button
                  key={fmt.id}
                  type="button"
                  whileHover={{ y: -3 }}
                  onClick={() => setSelectedFormatId(fmt.id)}
                  className={`flex flex-col items-start rounded-2xl border p-6 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-trinity-red bg-white ring-2 ring-trinity-red/15 shadow-md"
                      : "border-trinity-border bg-trinity-surface/40 hover:border-trinity-charcoal/40"
                  }`}
                >
                  <div className="flex w-full items-center justify-between mb-4">
                    <FormatIcon id={fmt.id} className="h-10 w-10 text-trinity-charcoal" />
                    {isSelected && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-trinity-red text-white">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-base font-bold text-trinity-charcoal">
                    {fmt.name}
                  </h3>
                  <div className="text-xs font-semibold text-trinity-red mt-0.5">{fmt.subtitle}</div>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-trinity-charcoal/75">
                    {fmt.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-trinity-border/70 w-full text-[11px] font-semibold text-trinity-charcoal/60">
                    Ideal for: {fmt.applications}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Functional Add-Ons & Live Spec Summary */}
      <section className="py-14 sm:py-18 bg-trinity-surface/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-trinity-red">
              Functional Add-Ons
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FUNCTIONAL_ADDONS.map((addon) => {
                const isChecked = selectedAddOns.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddOn(addon.id)}
                    className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      isChecked
                        ? "border-trinity-charcoal bg-white shadow-sm"
                        : "border-trinity-border bg-white/70 hover:border-trinity-charcoal/40"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        isChecked
                          ? "border-trinity-charcoal bg-trinity-charcoal text-white"
                          : "border-trinity-charcoal/30 bg-white"
                      }`}
                    >
                      {isChecked && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-trinity-charcoal">
                        {addon.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-trinity-charcoal/75">
                        {addon.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Engineering Spec Card */}
          <div className="lg:col-span-5 rounded-2xl bg-trinity-charcoal p-6 sm:p-8 text-white shadow-xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-trinity-orange">
              Your Custom Specification
            </div>
            <h3 className="mt-2 font-display text-xl font-bold">
              {activeFormat.name}
            </h3>

            <div className="mt-4">
              <label className="block text-[11px] uppercase tracking-wider text-white/60 mb-1.5">
                Target Industry
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white focus:outline-none"
              >
                {PACKAGING_CATEGORIES.map((c) => {
                  const label = `${c.titleLight} ${c.titleBold}`;
                  return (
                    <option key={c.id} value={label} className="text-trinity-charcoal">
                      {label}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="mt-4 border-t border-white/15 pt-4 text-xs space-y-1.5 text-white/80">
              <div>
                <strong className="text-white">Format:</strong> {activeFormat.name}
              </div>
              <div>
                <strong className="text-white">Add-Ons:</strong>{" "}
                {activeAddOnNames.length > 0 ? activeAddOnNames.join(", ") : "None selected"}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openConsultationModal({
                  categoryName: selectedCategory,
                  formatName: activeFormat.name,
                  addOns: activeAddOnNames,
                })
              }
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-trinity-red px-5 py-3 text-xs font-semibold text-white hover:bg-[#d31f22] cursor-pointer"
            >
              Send Spec to Engineering Desk
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
