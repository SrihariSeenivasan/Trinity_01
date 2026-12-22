"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Layers, Search } from "lucide-react";
import { PACKAGING_CATEGORIES } from "@/data/packaging";
import { TrinityWave } from "@/components/brand/trinity-wave";
import { CategoryIcon, TechStackIcon } from "@/components/icons/trinity-icons";
import { useGlobalModals } from "@/components/modals/global-modals-provider";

export function SolutionsView() {
  const [filterId, setFilterId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { openProductModal, openConsultationModal } = useGlobalModals();

  const filtered = PACKAGING_CATEGORIES.filter((cat) => {
    const matchesTab = filterId === "all" || cat.id === filterId;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      cat.titleLight.toLowerCase().includes(q) ||
      cat.titleBold.toLowerCase().includes(q) ||
      cat.subtitle.toLowerCase().includes(q) ||
      cat.techStack.some((t) => t.title.toLowerCase().includes(q));
    return matchesTab && matchesSearch;
  });

  return (
    <div className="bg-white text-trinity-charcoal">
      {/* Header */}
      <section className="relative overflow-hidden bg-[#F59121] text-white py-14 sm:py-20">
        <TrinityWave variant="footer" tone="onOrange" className="absolute inset-0 h-full w-full opacity-80" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F59121]/55 via-[#F59121]/18 to-transparent"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-white/85 mb-5">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white font-semibold">Packaging Solutions</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            INDUSTRY <span className="text-[#EA2427]">PACKAGING SOLUTIONS</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/95 leading-relaxed">
            Explore all 7 engineered packaging systems—complete with the challenge, engineering
            solution, and Trinity Tech Stack. Click any category to open its interactive modal.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <div className="sticky top-[65px] z-30 border-b border-trinity-border bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            <button
              type="button"
              onClick={() => setFilterId("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                filterId === "all"
                  ? "bg-[#EA2427] text-white"
                  : "bg-[#FFF8F1] text-trinity-charcoal hover:bg-[#F59121]/20"
              }`}
            >
              All 7 Industries
            </button>
            {PACKAGING_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilterId(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  filterId === cat.id
                    ? "bg-[#EA2427] text-white"
                    : "bg-[#FFF8F1] text-trinity-charcoal hover:bg-[#F59121]/20"
                }`}
              >
                {cat.titleLight}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-trinity-charcoal/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter specs, inks, ESD..."
              className="w-full rounded-lg border border-trinity-border bg-trinity-surface/60 pl-8 pr-3 py-1.5 text-xs text-trinity-charcoal focus:border-trinity-charcoal focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Full Crawlable Specifications List */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {filtered.map((category) => (
            <motion.article
              key={category.id}
              id={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-trinity-border bg-white shadow-sm overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Studio Card */}
                <div className="lg:col-span-4 flex flex-col justify-between bg-[#FFF8F1]/70 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#F59121]/20">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <CategoryIcon id={category.id} className="h-7 w-7 text-[#EA2427]" />
                      <span className="rounded bg-[#EA2427] px-2 py-0.5 font-display text-[11px] font-semibold text-white">
                        SPEC {category.code}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl leading-tight tracking-tight">
                      <span className="font-light text-trinity-charcoal block">
                        {category.titleLight}
                      </span>
                      <span className="font-bold text-trinity-red block">{category.titleBold}</span>
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-trinity-charcoal/75">
                      {category.subtitle}
                    </p>

                    <div className="my-6 flex h-52 items-center justify-center rounded-xl bg-white p-4 border border-trinity-border/70">
                      <img
                        src={category.image}
                        alt={category.imageAlt}
                        className="max-h-44 w-auto object-contain drop-shadow-[0_14px_18px_rgba(45,44,44,0.16)]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => openProductModal(category)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#EA2427] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#d31f22] cursor-pointer"
                    >
                      <Layers className="h-3.5 w-3.5 text-white" />
                      Open Interactive Layer Modal
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openConsultationModal({
                          categoryName: `${category.titleLight} ${category.titleBold}`,
                        })
                      }
                      className="w-full rounded-lg border border-trinity-border bg-white px-4 py-2 text-xs font-semibold text-trinity-charcoal hover:border-trinity-red hover:text-trinity-red transition-colors cursor-pointer"
                    >
                      Request Sample / Quote
                    </button>
                  </div>
                </div>

                {/* Right Crawlable Challenge, Solution & Tech Stack */}
                <div className="lg:col-span-8 p-6 sm:p-8 space-y-6">
                  <div className="space-y-2">
                    <p className="text-sm leading-relaxed text-trinity-charcoal/90">
                      <strong className="font-bold text-trinity-red">The Challenge: </strong>
                      {category.challenge[0]}
                    </p>
                    {category.challenge.slice(1).map((p, i) => (
                      <p key={i} className="text-sm leading-relaxed text-trinity-charcoal/80">
                        {p}
                      </p>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm leading-relaxed text-trinity-charcoal/90">
                      <strong className="font-bold text-trinity-red">
                        The Engineering Solution:{" "}
                      </strong>
                      {category.solution[0]}
                    </p>
                    {category.solution.slice(1).map((p, i) => (
                      <p key={i} className="text-sm leading-relaxed text-trinity-charcoal/80">
                        {p}
                      </p>
                    ))}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-trinity-red mb-3">
                      The Trinity Tech Stack:
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {category.techStack.map((tech) => (
                        <div
                          key={tech.title}
                          className="rounded-xl border border-trinity-border bg-trinity-surface/40 p-4"
                        >
                          <TechStackIcon
                            name={tech.iconName}
                            className="h-6 w-6 text-[#EA2427] mb-2.5"
                          />
                          <h4 className="font-display text-xs font-bold text-trinity-charcoal">
                            {tech.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-trinity-charcoal/75">
                            {tech.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
