"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { BRAND_CONTACT, PACKAGING_CATEGORIES } from "@/data/packaging";
import { PremiumModal } from "@/components/ui/premium-modal";

export interface ConsultationPrefill {
  categoryName?: string;
  formatName?: string;
  addOns?: string[];
}

interface ConsultationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prefill?: ConsultationPrefill | null;
}

export function ConsultationModal({ open, onOpenChange, prefill }: ConsultationModalProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [category, setCategory] = useState(prefill?.categoryName ?? "FOOD PACKAGING");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefill?.categoryName) {
      setCategory(prefill.categoryName);
    }
    if (prefill?.formatName) {
      const addOnText =
        prefill.addOns && prefill.addOns.length > 0
          ? ` with ${prefill.addOns.join(", ")}`
          : "";
      setNotes(`Interested in ${prefill.formatName}${addOnText}.`);
    }
  }, [prefill]);

  useEffect(() => {
    if (!open) {
      const timer = setTimeout(() => setSubmitted(false), 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PremiumModal
      open={open}
      onOpenChange={onOpenChange}
      size="md"
      title="Free Engineering Consultation"
      description="Reach out to Trinity Plas Tech for custom flexible packaging"
    >
      <div className="bg-[#F59121] px-6 py-5 pr-16 text-white">
        <span className="inline-flex items-center rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest text-[#EA2427]">
          Engineering Desk · Chennai
        </span>
        <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-white">
          REQUEST A FREE <span className="text-[#EA2427]">CONSULTATION</span>
        </h2>
        <p className="mt-1 text-xs text-white/95">
          Tell us your product, shelf-life target, and line speed. We engineer the structure around it.
        </p>
      </div>

      <div className="p-6 bg-white overflow-y-auto trinity-scroll">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-trinity-charcoal mb-1">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik Sundaram"
                    className="w-full rounded-lg border border-trinity-border bg-trinity-surface/50 px-3 py-2 text-sm text-trinity-charcoal focus:border-trinity-charcoal focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-trinity-charcoal mb-1">
                    Company / Brand *
                  </label>
                  <input
                    required
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Nature's Harvest"
                    className="w-full rounded-lg border border-trinity-border bg-trinity-surface/50 px-3 py-2 text-sm text-trinity-charcoal focus:border-trinity-charcoal focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-trinity-charcoal mb-1">
                    Phone or Work Email *
                  </label>
                  <input
                    required
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98XXX XXXXX or email"
                    className="w-full rounded-lg border border-trinity-border bg-trinity-surface/50 px-3 py-2 text-sm text-trinity-charcoal focus:border-trinity-charcoal focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-trinity-charcoal mb-1">
                    Packaging Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-lg border border-trinity-border bg-trinity-surface/50 px-3 py-2 text-sm text-trinity-charcoal focus:border-trinity-charcoal focus:bg-white focus:outline-none"
                  >
                    {PACKAGING_CATEGORIES.map((c) => {
                      const val = `${c.titleLight} ${c.titleBold}`;
                      return (
                        <option key={c.id} value={val}>
                          {val}
                        </option>
                      );
                    })}
                    <option value="CUSTOM PACKAGING">CUSTOM PACKAGING</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-trinity-charcoal mb-1">
                  Product & Performance Requirements
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share pack weight, filling temperature, barrier needs, or transit challenges..."
                  className="w-full rounded-lg border border-trinity-border bg-trinity-surface/50 px-3 py-2 text-sm text-trinity-charcoal focus:border-trinity-charcoal focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-trinity-charcoal/70">
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3 w-3 text-trinity-red" />
                    {BRAND_CONTACT.phones[0]}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3 w-3 text-trinity-red" />
                    {BRAND_CONTACT.email}
                  </span>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-trinity-red px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#d31f22] active:scale-[0.98] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  Submit Engineering Brief
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="py-6 text-center space-y-3"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-trinity-surface border border-trinity-border text-trinity-red">
                <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
              </div>
              <h3 className="font-display text-lg font-bold text-trinity-charcoal">
                Engineering Brief Logged
              </h3>
              <p className="mx-auto max-w-sm text-sm text-trinity-charcoal/75 leading-relaxed">
                Thank you, <span className="font-semibold text-trinity-charcoal">{name || "Partner"}</span>.
                Our packaging engineers will review your <span className="font-semibold">{category}</span>{" "}
                requirements and reach out via {contact || BRAND_CONTACT.email}.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="rounded-lg bg-[#EA2427] px-5 py-2 text-xs font-semibold text-white hover:bg-[#d31f22] cursor-pointer"
                >
                  Return to Showcase
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PremiumModal>
  );
}
