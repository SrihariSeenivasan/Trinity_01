"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, SlidersHorizontal, X } from "lucide-react";
import { useGlobalModals } from "@/components/modals/global-modals-provider";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/solutions", label: "Solutions" },
  { href: "/custom-packaging", label: "Custom Packaging" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openConfiguratorModal, openConsultationModal } = useGlobalModals();

  return (
    <header className="sticky top-0 z-40 border-b border-trinity-border bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5">
        {/* Light-ground logo: dark charcoal lettering with orange dots & red square */}
        <Link
          href="/"
          className="flex items-center py-1 shrink-0"
          aria-label="Trinity Plas Tech Home"
        >
          <img
            src="/assets/logo-light.png"
            alt="Trinity Plas Tech — Custom Flexible Packaging"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 transition-colors ${
                  isActive
                    ? "text-trinity-red"
                    : "text-trinity-charcoal/75 hover:text-trinity-charcoal"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-trinity-red"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openConfiguratorModal(null)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-trinity-border bg-trinity-surface px-3.5 py-2 text-xs font-semibold text-trinity-charcoal transition-colors hover:border-trinity-charcoal cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-trinity-red" />
            Configure Pouch
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openConsultationModal(null)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-trinity-red px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#d31f22] cursor-pointer"
          >
            Free Consultation
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-trinity-border text-trinity-charcoal cursor-pointer"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-trinity-border bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-semibold ${
                      isActive
                        ? "bg-trinity-surface text-trinity-red"
                        : "text-trinity-charcoal hover:bg-trinity-surface/60"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="grid grid-cols-2 gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openConfiguratorModal(null);
                  }}
                  className="rounded-lg border border-trinity-border bg-trinity-surface px-3 py-2.5 text-xs font-semibold text-trinity-charcoal cursor-pointer"
                >
                  Configure Pouch
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openConsultationModal(null);
                  }}
                  className="rounded-lg bg-trinity-red px-3 py-2.5 text-xs font-semibold text-white cursor-pointer"
                >
                  Free Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
