"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PremiumModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  size?: "md" | "lg" | "xl";
  className?: string;
  hideCloseButton?: boolean;
}

const sizeClasses: Record<NonNullable<PremiumModalProps["size"]>, string> = {
  md: "max-w-xl",
  lg: "max-w-4xl",
  xl: "max-w-6xl",
};

export function PremiumModal({
  open,
  onOpenChange,
  title,
  description,
  children,
  size = "xl",
  className,
  hideCloseButton = false,
}: PremiumModalProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open ? (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-50 bg-[#1B1A1A]/75 backdrop-blur-md"
              />
            </DialogPrimitive.Overlay>

            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 pointer-events-none">
              <DialogPrimitive.Content
                asChild
                forceMount
                onOpenAutoFocus={(e) => e.preventDefault()}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.955, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.965, y: 14 }}
                  transition={{
                    type: "spring",
                    stiffness: 340,
                    damping: 30,
                    mass: 0.85,
                  }}
                  className={cn(
                    "pointer-events-auto relative w-full overflow-hidden rounded-2xl bg-white text-trinity-charcoal shadow-[0_32px_90px_-16px_rgba(0,0,0,0.45)] ring-1 ring-black/10 focus:outline-none",
                    "max-h-[92vh] flex flex-col",
                    sizeClasses[size],
                    className
                  )}
                >
                  {/* Accessible hidden or visible title/description for Radix */}
                  <DialogPrimitive.Title className="sr-only">
                    {title ?? "Trinity Plas Tech Modal"}
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Description className="sr-only">
                    {description ?? "Engineering specifications and interactive options"}
                  </DialogPrimitive.Description>

                  {!hideCloseButton && (
                    <DialogPrimitive.Close asChild>
                      <motion.button
                        whileHover={{ scale: 1.08, rotate: 90 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ type: "spring", stiffness: 400, damping: 24 }}
                        aria-label="Close modal"
                        className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-trinity-border bg-white/90 text-trinity-charcoal shadow-sm backdrop-blur-sm transition-colors hover:border-trinity-charcoal hover:bg-trinity-charcoal hover:text-white cursor-pointer"
                      >
                        <X className="h-4 w-4" strokeWidth={1.75} />
                      </motion.button>
                    </DialogPrimitive.Close>
                  )}

                  {children}
                </motion.div>
              </DialogPrimitive.Content>
            </div>
          </DialogPrimitive.Portal>
        ) : null}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
