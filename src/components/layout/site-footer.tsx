import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Globe } from "lucide-react";
import { BRAND_CONTACT } from "@/data/packaging";
import { TrinityWave } from "@/components/brand/trinity-wave";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-trinity-charcoal text-white">
      <TrinityWave variant="footer" className="absolute inset-0 h-full w-full opacity-55" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#222121]/90 via-trinity-charcoal/80 to-trinity-charcoal/95"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column — Charcoal-ground logo: white lettering with orange dots & red square */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="inline-block" aria-label="Trinity Plas Tech Home">
              <img
                src="/assets/logo-charcoal.png"
                alt="Trinity Plas Tech"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm font-medium text-trinity-orange">{BRAND_CONTACT.tagline}</p>
            <p className="text-xs leading-relaxed text-white/70 max-w-xs">
              Advanced printing, solvent & solventless lamination, AI-driven planning, and
              IoT-enabled zero-defect batch tracking from Chennai to global supply chains.
            </p>
          </div>

          {/* Internal Navigation Links (SEO & Crawlability) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs">
            <div>
              <h3 className="font-display font-bold uppercase tracking-wider text-white/50 mb-3">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-white/85">
                <li>
                  <Link href="/" className="hover:text-trinity-orange transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-trinity-orange transition-colors">
                    About Us & Smart Factory
                  </Link>
                </li>
                <li>
                  <Link href="/solutions" className="hover:text-trinity-orange transition-colors">
                    Packaging Solutions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/custom-packaging"
                    className="hover:text-trinity-orange transition-colors"
                  >
                    Custom Packaging Formats
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-trinity-orange transition-colors">
                    Contact & Consultation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold uppercase tracking-wider text-white/50 mb-3">
                Industries
              </h3>
              <ul className="space-y-2.5 text-white/85">
                <li>
                  <Link
                    href="/solutions#food-packaging"
                    className="hover:text-trinity-orange transition-colors"
                  >
                    Food Packaging
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions#liquid-packaging"
                    className="hover:text-trinity-orange transition-colors"
                  >
                    Liquid Packaging
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions#personal-care-packaging"
                    className="hover:text-trinity-orange transition-colors"
                  >
                    Personal Care
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions#industrial-packaging"
                    className="hover:text-trinity-orange transition-colors"
                  >
                    Industrial & ESD
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions#agro-chemical-packaging"
                    className="hover:text-trinity-orange transition-colors"
                  >
                    Agro-Chemical
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-3 text-xs sm:text-sm text-white/85">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white/50">
              Chennai Manufacturing Facility
            </h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-trinity-orange shrink-0 mt-0.5" />
              <span className="leading-relaxed">{BRAND_CONTACT.address}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Phone className="h-3.5 w-3.5 text-trinity-orange shrink-0" />
              <a
                href="tel:+919884825555"
                className="hover:text-trinity-orange transition-colors"
              >
                {BRAND_CONTACT.phones[0]}
              </a>
              <span className="text-white/30">·</span>
              <a
                href="tel:+919094799999"
                className="hover:text-trinity-orange transition-colors"
              >
                {BRAND_CONTACT.phones[1]}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-3.5 w-3.5 text-trinity-orange shrink-0" />
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="hover:text-trinity-orange transition-colors"
              >
                {BRAND_CONTACT.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-trinity-orange">
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <span>{BRAND_CONTACT.website}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/50">
          <span>© {new Date().getFullYear()} Trinity Plas Tech, Chennai. All rights reserved.</span>
          <span>Thought through · Tested · Built to perform</span>
        </div>
      </div>
    </footer>
  );
}
