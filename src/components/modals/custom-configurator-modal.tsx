"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Check, ArrowRight, SlidersHorizontal } from "lucide-react";
import {
  CUSTOM_FORMATS,
  FUNCTIONAL_ADDONS,
  PACKAGING_CATEGORIES,
  PackagingCategory,
} from "@/data/packaging";
import { PremiumModal } from "@/components/ui/premium-modal";
import { FormatIcon } from "@/components/icons/trinity-icons";

interface CustomConfiguratorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialCategory?: PackagingCategory | null;
  onSubmitSpec: (spec: {
    categoryName: string;
    formatName: string;
    addOns: string[];
  }) => void;
}

export function CustomConfiguratorModal({
  open,
  onOpenChange,
  initialCategory,
  onSubmitSpec,
}: CustomConfiguratorModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory ? `${initialCategory.titleLight} ${initialCategory.titleBold}` : "FOOD PACKAGING"
  );
  const [selectedFormatId, setSelectedFormatId] = useState<string>(CUSTOM_FORMATS[2].id);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["tear-notches"]);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(`${initialCategory.titleLight} ${initialCategory.titleBold}`);
    }
  }, [initialCategory]);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeFormat = CUSTOM_FORMATS.find((f) => f.id === selectedFormatId) ?? CUSTOM_FORMATS[0];
  const activeAddOnNames = FUNCTIONAL_ADDONS.filter((a) => selectedAddOns.includes(a.id)).map(
    (a) => a.name
  );

  return (
    <PremiumModal
      open={open}
      onOpenChange={onOpenChange}
      size="lg"
      title="Custom Packaging Configurator"
      description="Build around your product, industry, and packaging needs"
    >
      {/* Header */}
      <div className="border-b border-trinity-border bg-trinity-charcoal px-6 py-5 pr-16 text-white">
        <div className="flex items-center gap-2 text-trinity-orange text-xs font-semibold uppercase tracking-widest mb-1">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          The Trinity Format Stack
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
          CUSTOM <span className="text-trinity-red">PACKAGING</span> CONFIGURATOR
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-white/75">
          Built around your product, industry, & packaging needs. Select a pouch architecture and functional add-ons.
        </p>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto trinity-scroll p-6 space-y-6 bg-white">
        {/* 1. Industry / Product Category */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-trinity-charcoal/70 mb-2.5">
            1. Target Product Category
          </label>
          <div className="flex flex-wrap gap-2">
            {PACKAGING_CATEGORIES.map((cat) => {
              const label = `${cat.titleLight} ${cat.titleBold}`;
              const isSelected = selectedCategory === label;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(label)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "border-trinity-charcoal bg-trinity-charcoal text-white"
                      : "border-trinity-border bg-trinity-surface text-trinity-charcoal hover:border-trinity-charcoal/40"
                  }`}
                >
                  {cat.titleLight} {cat.titleBold}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Format Selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-trinity-charcoal/70 mb-2.5">
            2. Select Pouch / Roll Format
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CUSTOM_FORMATS.map((fmt) => {
              const isSelected = fmt.id === selectedFormatId;
              return (
                <motion.button
                  key={fmt.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedFormatId(fmt.id)}
                  className={`relative flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-trinity-red bg-white ring-2 ring-trinity-red/15 shadow-sm"
                      : "border-trinity-border bg-trinity-surface/50 hover:border-trinity-charcoal/40"
                  }`}
                >
                  <div className="flex w-full items-center justify-between mb-2.5">
                    <FormatIcon id={fmt.id} className="h-8 w-8 text-trinity-charcoal" />
                    {isSelected && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-trinity-red text-white">
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                    )}
                  </div>
                  <div className="font-display text-sm font-bold text-trinity-charcoal">
                    {fmt.name}
                  </div>
                  <div className="text-[11px] font-semibold text-trinity-red mt-0.5">
                    {fmt.subtitle}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-trinity-charcoal/70">
                    {fmt.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* 3. Functional Add-Ons */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-trinity-charcoal/70 mb-2.5">
            3. Functional Add-Ons
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FUNCTIONAL_ADDONS.map((addon) => {
              const isChecked = selectedAddOns.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddOn(addon.id)}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    isChecked
                      ? "border-trinity-charcoal bg-trinity-surface"
                      : "border-trinity-border bg-white hover:border-trinity-charcoal/40"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      isChecked
                        ? "border-trinity-charcoal bg-trinity-charcoal text-white"
                        : "border-trinity-charcoal/30 bg-white"
                    }`}
                  >
                    {isChecked && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                  </span>
                  <div>
                    <div className="font-display text-xs font-bold text-trinity-charcoal">
                      {addon.name}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-trinity-charcoal/70">
                      {addon.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Spec Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-trinity-border bg-trinity-surface px-6 py-4">
        <div className="text-xs text-trinity-charcoal/80">
          <span className="font-bold text-trinity-charcoal">{selectedCategory}</span>
          {" · "}
          <span>{activeFormat.name}</span>
          {activeAddOnNames.length > 0 && (
            <span className="text-trinity-charcoal/60">
              {" · "}
              {activeAddOnNames.join(", ")}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() =>
            onSubmitSpec({
              categoryName: selectedCategory,
              formatName: activeFormat.name,
              addOns: activeAddOnNames,
            })
          }
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-trinity-red px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#d31f22] active:scale-[0.98] cursor-pointer shrink-0"
        >
          Send Spec to Engineering
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </PremiumModal>
  );
}
