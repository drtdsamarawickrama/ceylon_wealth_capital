"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";

interface ImageCompositionProps {
  src: string;
  alt: string;
  aspect?: "landscape" | "portrait" | "square" | "wide";
  priority?: boolean;
  caption?: string;
  className?: string;
}

export function ImageComposition({
  src,
  alt,
  aspect = "landscape",
  priority = false,
  caption,
  className,
}: ImageCompositionProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);

  const aspectClasses = {
    landscape: "aspect-[4/3]",
    portrait: "aspect-[4/5]",
    square: "aspect-square",
    wide: "aspect-[16/10]",
  }[aspect];

  return (
    <motion.figure
      ref={ref}
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: LUXURY_EASE }}
      className={cn("group relative pb-3 pr-3", className)}
    >
      <div className="relative">
        {/* Subtle Layered Architectural Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-br from-gold-champagne/20 via-transparent to-navy-primary/10 opacity-75 blur-xl transition-opacity duration-700 group-hover:opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 -right-3 inset-0 rounded-2xl border border-gold-primary/35 transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1"
        />

        <div className="relative overflow-hidden rounded-2xl bg-navy-onyx/5 shadow-[0_24px_60px_-15px_rgba(9,41,74,0.22)] ring-1 ring-navy-primary/10">
          <div className={cn("relative w-full overflow-hidden", aspectClasses)}>
            <motion.div
              style={prefersReducedMotion ? undefined : { y, scale: 1.04 }}
              className="relative h-full w-full"
            >
              <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                quality={95}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 960px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-navy-onyx/25 via-transparent to-white-pure/5 ring-1 ring-inset ring-white-pure/20"
            />
          </div>
        </div>
      </div>

      {caption && (
        <figcaption className="mt-4 text-xs tracking-wide text-text-slate">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
