"use client";

import React, { useState, useEffect } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { PACKAGING_CATEGORIES, PackagingCategory } from "@/data/packaging";
import { PremiumModal } from "@/components/ui/premium-modal";
import { TechStackIcon } from "@/components/icons/trinity-icons";

interface ProductEngineeringModalProps {
  category: PackagingCategory | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectCategory: (category: PackagingCategory) => void;
  onRequestConsultation: (category: PackagingCategory) => void;
  onOpenConfigurator: (category: PackagingCategory) => void;
}

export function ProductEngineeringModal({
  category,
  open,
  onOpenChange,
  onSelectCategory,
  onRequestConsultation,
  onOpenConfigurator,
}: ProductEngineeringModalProps) {
  const [activeTab, setActiveTab] = useState<"engineering" | "laminate">("engineering");
  const [activeLayerIdx, setActiveLayerIdx] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  useEffect(() => {
    setActiveLayerIdx(0);
  }, [category?.id]);

  if (!category) return null;

  const currentIndex = PACKAGING_CATEGORIES.findIndex((c) => c.id === category.id);
  const prevCategory =
    PACKAGING_CATEGORIES[(currentIndex - 1 + PACKAGING_CATEGORIES.length) % PACKAGING_CATEGORIES.length];
  const nextCategory = PACKAGING_CATEGORIES[(currentIndex + 1) % PACKAGING_CATEGORIES.length];

  const handleNavigate = (target: PackagingCategory, dir: number) => {
    setDirection(dir);
    onSelectCategory(target);
  };

  return (
    <PremiumModal
      open={open}
      onOpenChange={onOpenChange}
      size="xl"
      title={`${category.titleLight} ${category.titleBold}`}
      description={category.subtitle}
    >
      {/* Top Category Strip */}
      <div className="flex items-center justify-between border-b border-[#F59121]/25 bg-[#FFF8F1] px-5 py-3 pr-16">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
          <span className="inline-flex h-6 items-center rounded bg-[#EA2427] px-2 font-display text-[11px] font-semibold tracking-wider text-white">
            SPEC {category.code}
          </span>
          <span className="text-xs font-medium uppercase tracking-widest text-trinity-charcoal/65">
            Trinity Engineering Dossier
          </span>
        </div>

        <div className="hidden md:flex items-center gap-1.5">
          {PACKAGING_CATEGORIES.map((item) => {
            const isActive = item.id === category.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  handleNavigate(
                    item,
                    PACKAGING_CATEGORIES.findIndex((c) => c.id === item.id) > currentIndex ? 1 : -1
                  )
                }
                className={`relative rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-trinity-charcoal/65 hover:text-[#EA2427]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="modalCategoryPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#EA2427]"
                  />
                )}
                <span className="relative z-10">{item.code}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Content */}
      <div className="flex-1 overflow-y-auto lg:overflow-hidden lg:h-[min(620px,calc(92vh-120px))] trinity-scroll">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={category.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 lg:h-full"
          >
            {/* Left Stage: Product Photography + Quick Specs */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-white p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-trinity-border lg:h-full lg:overflow-y-auto trinity-scroll">
              <div>
                <div className="flex items-start gap-3">
                  <div className="h-12 w-[2px] bg-trinity-orange/80 mt-1 shrink-0" />
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl leading-tight tracking-tight text-trinity-charcoal">
                      <span className="font-light block">{category.titleLight}</span>
                      <span className="font-bold text-trinity-red block">{category.titleBold}</span>
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-trinity-charcoal/80">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Cut-out Product Studio Stage with Soft Floor Shadow */}
                <div className="relative my-6 flex items-center justify-center rounded-2xl bg-gradient-to-b from-white via-[#FAF9F8] to-[#F3F2F0] p-6 border border-trinity-border/60">
                  <motion.img
                    src={category.image}
                    alt={category.imageAlt}
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.06 }}
                    className="max-h-60 w-auto object-contain drop-shadow-[0_18px_22px_rgba(45,44,44,0.18)]"
                  />
                </div>
              </div>

              {/* Key Engineering Metric & Recommended Formats */}
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl bg-[#F59121] px-4 py-3 text-white">
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/95">
                    {category.keyMetric.label}
                  </span>
                  <span className="font-display text-sm font-bold text-white">
                    {category.keyMetric.value}
                  </span>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-trinity-charcoal/55 mb-2">
                    Compatible Pouch Formats
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {category.recommendedFormats.map((fmt) => (
                      <span
                        key={fmt}
                        className="inline-flex items-center gap-1 rounded-md border border-trinity-border bg-trinity-surface px-2.5 py-1 text-xs font-medium text-trinity-charcoal"
                      >
                        <CheckCircle2 className="h-3 w-3 text-trinity-red" strokeWidth={1.75} />
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Stage: Tabs for Engineering Breakdown & Interactive Laminate Layers */}
            <div className="lg:col-span-7 p-6 sm:p-8 bg-white lg:h-full lg:overflow-y-auto trinity-scroll">
              <TabsPrimitive.Root
                value={activeTab}
                onValueChange={(v) => setActiveTab(v as "engineering" | "laminate")}
              >
                <TabsPrimitive.List className="inline-flex rounded-xl bg-[#FFF8F1] p-1 border border-[#F59121]/25 mb-6">
                  <TabsPrimitive.Trigger
                    value="engineering"
                    className="relative rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer data-[state=active]:text-white data-[state=inactive]:text-trinity-charcoal/70"
                  >
                    {activeTab === "engineering" && (
                      <motion.span
                        layoutId="modalTabIndicator"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#EA2427]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Challenge & Tech Stack
                    </span>
                  </TabsPrimitive.Trigger>

                  <TabsPrimitive.Trigger
                    value="laminate"
                    className="relative rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer data-[state=active]:text-white data-[state=inactive]:text-trinity-charcoal/70"
                  >
                    {activeTab === "laminate" && (
                      <motion.span
                        layoutId="modalTabIndicator"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#EA2427]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Laminate Architecture
                    </span>
                  </TabsPrimitive.Trigger>
                </TabsPrimitive.List>

                <TabsPrimitive.Content value="engineering" className="focus:outline-none">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-6"
                  >
                    {/* The Challenge */}
                    <div className="space-y-2">
                      <p className="text-sm leading-relaxed text-trinity-charcoal/90">
                        <strong className="font-bold text-trinity-red">The Challenge: </strong>
                        {category.challenge[0]}
                      </p>
                      {category.challenge.slice(1).map((p, idx) => (
                        <p key={idx} className="text-sm leading-relaxed text-trinity-charcoal/80">
                          {p}
                        </p>
                      ))}
                    </div>

                    {/* The Engineering Solution */}
                    <div className="space-y-2">
                      <p className="text-sm leading-relaxed text-trinity-charcoal/90">
                        <strong className="font-bold text-trinity-red">The Engineering Solution: </strong>
                        {category.solution[0]}
                      </p>
                      {category.solution.slice(1).map((p, idx) => (
                        <p key={idx} className="text-sm leading-relaxed text-trinity-charcoal/80">
                          {p}
                        </p>
                      ))}
                    </div>

                    {/* The Trinity Tech Stack */}
                    <div className="pt-2">
                      <h3 className="text-sm font-bold text-trinity-red mb-4">
                        The Trinity Tech Stack:
                      </h3>
                      <div className="divide-y divide-trinity-border rounded-xl border border-trinity-border bg-trinity-surface/40">
                        {category.techStack.map((item, idx) => (
                          <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.06 * idx, duration: 0.25 }}
                            className="flex items-start gap-4 p-4"
                          >
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-trinity-border bg-white">
                              <TechStackIcon name={item.iconName} className="h-6 w-6 text-trinity-charcoal" />
                            </div>
                            <div>
                              <h4 className="font-display text-sm font-bold text-trinity-charcoal">
                                {item.title}
                              </h4>
                              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-trinity-charcoal/75">
                                {item.description}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </TabsPrimitive.Content>

                <TabsPrimitive.Content value="laminate" className="focus:outline-none">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <p className="text-sm text-trinity-charcoal/80 leading-relaxed">
                      Click any layer below to inspect how Trinity engineers barrier protection, bond
                      strength, and seal integrity from outer print surface to inner sealant.
                    </p>

                    <div className="space-y-3">
                      {category.layers.map((layer, idx) => {
                        const isSelected = activeLayerIdx === idx;
                        return (
                          <motion.button
                            key={layer.name}
                            type="button"
                            onClick={() => setActiveLayerIdx(idx)}
                            whileHover={{ y: -1 }}
                            className={`w-full text-left rounded-xl border p-4 transition-all cursor-pointer ${
                              isSelected
                                ? "border-[#F59121] bg-[#F59121] text-white shadow-md"
                                : "border-trinity-border bg-[#FFF8F1]/60 text-trinity-charcoal hover:border-[#EA2427]/40"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <span
                                  className={`flex h-7 w-7 items-center justify-center rounded-md font-display text-xs font-bold ${
                                    isSelected
                                      ? "bg-[#EA2427] text-white"
                                      : "bg-white border border-trinity-border text-[#EA2427]"
                                  }`}
                                >
                                  L{idx + 1}
                                </span>
                                <div>
                                  <div className="font-display text-sm font-bold">{layer.name}</div>
                                  <div
                                    className={`text-xs ${
                                      isSelected ? "text-white/90" : "text-trinity-charcoal/60"
                                    }`}
                                  >
                                    {layer.thickness}
                                  </div>
                                </div>
                              </div>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                  isSelected
                                    ? "bg-white/15 text-white"
                                    : "bg-white border border-trinity-border text-trinity-charcoal/80"
                                }`}
                              >
                                {layer.highlight}
                              </span>
                            </div>

                            <AnimatePresence initial={false}>
                              {isSelected && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.22 }}
                                  className="overflow-hidden"
                                >
                                  <p className="mt-3 border-t border-white/15 pt-3 text-xs sm:text-sm leading-relaxed text-white/85">
                                    {layer.role}
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                </TabsPrimitive.Content>
              </TabsPrimitive.Root>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modal Footer Navigation & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F59121]/25 bg-[#FFF8F1] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNavigate(prevCategory, -1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-trinity-border bg-white px-3 py-2 text-xs font-semibold text-trinity-charcoal transition-colors hover:border-trinity-charcoal cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{prevCategory.titleLight}</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigate(nextCategory, 1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-trinity-border bg-white px-3 py-2 text-xs font-semibold text-trinity-charcoal transition-colors hover:border-trinity-charcoal cursor-pointer"
          >
            <span className="hidden sm:inline">{nextCategory.titleLight}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenConfigurator(category)}
            className="rounded-lg border border-[#EA2427] bg-white px-4 py-2 text-xs font-semibold text-[#EA2427] transition-colors hover:bg-[#EA2427] hover:text-white cursor-pointer"
          >
            Configure Format
          </button>
          <button
            type="button"
            onClick={() => onRequestConsultation(category)}
            className="rounded-lg bg-trinity-red px-4 py-2 text-xs font-semibold text-white shadow-sm transition-transform hover:bg-[#d31f22] active:scale-[0.98] cursor-pointer"
          >
            Request Free Consultation
          </button>
        </div>
      </div>
    </PremiumModal>
  );
}
