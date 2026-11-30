"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";

interface SectionDividerProps {
  className?: string;
  variant?: "gold" | "subtle";
}

export function SectionDivider({
  className,
  variant = "subtle",
}: SectionDividerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (variant === "gold" && !prefersReducedMotion) {
    return (
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.4 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, ease: LUXURY_EASE }}
        className={cn(
          "h-px w-full origin-left bg-gradient-to-r from-gold-primary/70 via-gold-champagne/50 to-transparent",
          className
        )}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-px w-full",
        variant === "gold"
          ? "bg-gradient-to-r from-gold-primary/60 via-gold-champagne/40 to-transparent"
          : "bg-grey-light",
        className
      )}
    />
  );
}
