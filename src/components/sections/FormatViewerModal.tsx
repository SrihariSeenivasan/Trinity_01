"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import {
  PouchTurntableCanvas,
  type AddOnId,
  type CalloutScreenPoint,
  type FormatId,
} from "./pouch-turntable-canvas";

const FORMATS: { id: FormatId; label: string; note: string }[] = [
  { id: "3-side-seal", label: "3-Side Seal", note: "Sealed on three sides" },
  { id: "centre-seal", label: "Centre Seal", note: "Pillow pouch, back seam" },
  { id: "stand-up-zipper", label: "Stand-Up + Zipper", note: "Gusset base, reclosable" },
  { id: "spouted-stand-up", label: "Spouted Stand-Up", note: "Fitment for liquids and pastes" },
  { id: "quad-seal", label: "Quad Seal", note: "Four corner seals" },
  { id: "automated-roll-stock", label: "Roll Stock", note: "Form-fill-seal film reel" },
];

const ADDONS: { id: AddOnId; label: string; hint: string }[] = [
  { id: "tear-notches", label: "Tear Notches", hint: "Tool-free opening" },
  { id: "euro-holes", label: "Euro Holes", hint: "Pegboard display" },
  { id: "d-cut-handles", label: "D-Cut Handles", hint: "2 to 10 kg loads" },
  { id: "degas-valves", label: "Degas Valves", hint: "Vents CO₂, blocks O₂" },
];

interface FormatViewerModalProps {
  open: boolean;
  onClose: () => void;
  initialFormat?: FormatId;
}

export function FormatViewerModal({
  open,
  onClose,
  initialFormat = "3-side-seal",
}: FormatViewerModalProps) {
  const [format, setFormat] = useState<FormatId>(initialFormat);
  const [hoveredFormat, setHoveredFormat] = useState<FormatId | null>(null);
  const [hoveredAddOn, setHoveredAddOn] = useState<AddOnId | null>(null);
  const [callouts, setCallouts] = useState<CalloutScreenPoint[]>([]);

  const reduce = !!useReducedMotion();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Reset to the requested format each time the modal opens
  useEffect(() => {
    if (open) setFormat(initialFormat);
  }, [open, initialFormat]);

  // Scroll lock, Escape to close, focus management
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus();
    };
  }, [open]);

  const current = FORMATS.find((f) => f.id === format);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
        >
          <button
            type="button"
            aria-label="Close viewer"
            onClick={() => onCloseRef.current()}
            className="absolute inset-0 bg-[#1F2023]/60 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-[#FAF9F6] shadow-2xl ring-1 ring-black/5"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-5 py-3 sm:px-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-red-600">
                  Format Stack · 3D
                </p>
                <h2 id={titleId} className="text-base font-semibold text-neutral-900 sm:text-lg">
                  {current?.label}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => onCloseRef.current()}
                aria-label="Close"
                className="rounded-full p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto md:flex-row">
              {/* Stage */}
              <div className="min-w-0 flex-1 p-4 sm:p-6">
                <div className="relative">
                  <PouchTurntableCanvas
                    activeFormat={format}
                    hoveredFormat={hoveredFormat}
                    reducedMotion={reduce}
                    onCalloutPointsUpdate={setCallouts}
                    className="h-[300px] sm:h-[420px]"
                  />

                  {/* Callout labels, pinned to the pouch */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    {ADDONS.map((a) => {
                      const p = callouts.find((c) => c.id === a.id);
                      if (!p || !p.visible) return null;
                      const active = hoveredAddOn === a.id;
                      return (
                        <div
                          key={a.id}
                          className="absolute flex -translate-y-1/2 items-center gap-2 transition-all duration-300"
                          style={{ left: `${p.x}%`, top: `${p.y}%` }}
                        >
                          <span
                            className={`block h-2.5 w-2.5 rounded-full ring-4 transition-transform duration-300 ${
                              active
                                ? "scale-125 bg-red-600 ring-red-600/25"
                                : "bg-red-600 ring-white/80"
                            }`}
                          />
                          <span
                            className={`whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[11px] shadow-sm transition-colors ${
                              active
                                ? "border-red-600 bg-red-600 text-white"
                                : "border-neutral-200 bg-white text-neutral-700"
                            }`}
                          >
                            {a.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                  Drag to rotate · Double-click to reset
                </p>
              </div>

              {/* Controls */}
              <aside className="border-t border-neutral-200 bg-white p-4 sm:p-6 md:w-[320px] md:border-l md:border-t-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                  Select format
                </p>
                <ul className="mt-3 space-y-1.5">
                  {FORMATS.map((f, i) => {
                    const active = f.id === format;
                    return (
                      <li key={f.id}>
                        <button
                          type="button"
                          aria-pressed={active}
                          onClick={() => setFormat(f.id)}
                          onMouseEnter={() => setHoveredFormat(f.id)}
                          onMouseLeave={() => setHoveredFormat(null)}
                          onFocus={() => setHoveredFormat(f.id)}
                          onBlur={() => setHoveredFormat(null)}
                          className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
                            active
                              ? "border-red-600 bg-[#FAF9F6] shadow-sm"
                              : "border-transparent hover:border-neutral-200 hover:bg-[#FAF9F6]"
                          }`}
                        >
                          <span
                            className={`font-mono text-xs ${
                              active ? "text-red-600" : "text-neutral-400"
                            }`}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold text-neutral-900">
                              {f.label}
                            </span>
                            <span className="block truncate text-xs text-neutral-500">{f.note}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                  Functional add-ons
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {ADDONS.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onMouseEnter={() => setHoveredAddOn(a.id)}
                      onMouseLeave={() => setHoveredAddOn(null)}
                      onFocus={() => setHoveredAddOn(a.id)}
                      onBlur={() => setHoveredAddOn(null)}
                      className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-left transition hover:border-red-500/60"
                    >
                      <span className="block text-xs font-semibold text-neutral-900">{a.label}</span>
                      <span className="block text-[11px] text-neutral-500">{a.hint}</span>
                    </button>
                  ))}
                </div>

                <a
                  href="/contact"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                  Configure this pouch
                </a>
              </aside>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}