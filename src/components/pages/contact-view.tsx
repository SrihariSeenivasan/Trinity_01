"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { CheckCircle2, ExternalLink, Globe, Mail, MapPin, Phone, Send } from "lucide-react";
import { BRAND_CONTACT, PACKAGING_CATEGORIES } from "@/data/packaging";
import { TrinityWave } from "@/components/brand/trinity-wave";

export interface ContactFaqItem {
  question: string;
  answer: string;
}

export function ContactView({ faqs }: { faqs: ContactFaqItem[] }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [category, setCategory] = useState("FOOD PACKAGING");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
            <span className="text-white font-semibold">Contact</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            YOU&apos;VE SPENT YEARS PERFECTING{" "}
            <span className="text-[#EA2427]">YOUR PRODUCT.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/95 leading-relaxed">
            We make sure it stays that way. From factory to shelf, your packaging shouldn&apos;t
            fail. Reach out now for a free engineering consultation.
          </p>
        </div>
      </section>

      {/* Contact Grid + Embedded Form */}
      <section className="py-14 sm:py-20 border-b border-trinity-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-trinity-charcoal">
                Chennai Engineering Desk
              </h2>
              <p className="mt-2 text-sm text-trinity-charcoal/75 leading-relaxed">
                Speak directly with our packaging engineers for laminate recommendations, drop/burst
                validation, and custom print runs.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#F59121]/30 bg-[#FFF8F1] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-trinity-red shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-trinity-charcoal/60">
                    Factory Address
                  </div>
                  <div className="mt-1 text-sm font-medium text-trinity-charcoal">
                    {BRAND_CONTACT.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-trinity-red shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-trinity-charcoal/60">
                    Direct Phone
                  </div>
                  <div className="mt-1 flex flex-col gap-1 text-sm font-semibold">
                    <a href="tel:+919884825555" className="hover:text-trinity-red">
                      +91 98848 25555
                    </a>
                    <a href="tel:+919094799999" className="hover:text-trinity-red">
                      +91 90947 99999
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-trinity-red shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-trinity-charcoal/60">
                    Sales & Engineering Email
                  </div>
                  <a
                    href={`mailto:${BRAND_CONTACT.email}`}
                    className="mt-1 block text-sm font-semibold hover:text-trinity-red"
                  >
                    {BRAND_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="h-5 w-5 text-trinity-red shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-trinity-charcoal/60">
                    Web Portal
                  </div>
                  <div className="mt-1 text-sm font-medium text-trinity-charcoal">
                    {BRAND_CONTACT.website}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Consultation Form */}
          <div className="lg:col-span-7 rounded-2xl border border-trinity-border bg-white p-6 sm:p-8 shadow-sm">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-xl font-bold text-trinity-charcoal">
                  Request a Free Consultation
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Your Name *</label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-lg border border-trinity-border bg-trinity-surface/50 px-3 py-2.5 text-sm focus:border-trinity-charcoal focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Company / Brand *</label>
                    <input
                      required
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name"
                      className="w-full rounded-lg border border-trinity-border bg-trinity-surface/50 px-3 py-2.5 text-sm focus:border-trinity-charcoal focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Phone or Email *</label>
                    <input
                      required
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 98XXX XXXXX or email"
                      className="w-full rounded-lg border border-trinity-border bg-trinity-surface/50 px-3 py-2.5 text-sm focus:border-trinity-charcoal focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-lg border border-trinity-border bg-trinity-surface/50 px-3 py-2.5 text-sm focus:border-trinity-charcoal focus:bg-white focus:outline-none"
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
                  <label className="block text-xs font-semibold mb-1">
                    Product & Packaging Requirements
                  </label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about your product, pack weight, filling line, or transit challenges..."
                    className="w-full rounded-lg border border-trinity-border bg-trinity-surface/50 px-3 py-2.5 text-sm focus:border-trinity-charcoal focus:bg-white focus:outline-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-trinity-red px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#d31f22] cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Submit Engineering Inquiry
                </motion.button>
              </form>
            ) : (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-12 w-12 text-trinity-red" />
                <h2 className="font-display text-xl font-bold">Inquiry Logged</h2>
                <p className="text-sm text-trinity-charcoal/75 max-w-md mx-auto">
                  Thank you, {name}. Our engineering team will review your {category} brief and
                  contact you via {contact}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-lg border border-[#EA2427] px-4 py-2 text-xs font-semibold text-[#EA2427] hover:bg-[#EA2427] hover:text-white transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Embedded Google Map */}
      <section className="py-12 sm:py-16 border-b border-trinity-border bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="h-5 w-[2px] bg-trinity-orange" />
                <span className="font-display text-xs font-bold uppercase tracking-widest text-trinity-red">
                  Visit Our Facility
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-trinity-charcoal">
                Find Us in Chennai
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-trinity-charcoal/70">
                {BRAND_CONTACT.address}
              </p>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `Trinity Plas Tech, ${BRAND_CONTACT.address}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg border border-trinity-border bg-trinity-surface px-4 py-2.5 text-xs font-semibold text-trinity-charcoal transition-colors hover:border-trinity-charcoal hover:bg-white"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5 text-trinity-red" />
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-trinity-border bg-trinity-surface shadow-sm">
            <iframe
              title="Trinity Plas Tech Chennai Manufacturing Facility Location"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                `Trinity Plas Tech, ${BRAND_CONTACT.address}`
              )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="h-[340px] sm:h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Crawlable FAQs */}
      <section className="py-14 sm:py-16 bg-[#FFF8F1]/60">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-trinity-charcoal mb-6">
            Engineering & Ordering FAQs
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-trinity-border bg-white p-5"
              >
                <h3 className="font-display text-sm font-bold text-trinity-charcoal">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-trinity-charcoal/75">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
