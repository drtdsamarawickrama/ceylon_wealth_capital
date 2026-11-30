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
      className={cn("group relative", className)}
    >
      {/* Offset Architectural Gold Border Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -right-3 inset-0 border border-gold-primary/30 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
      />

      <div className="relative overflow-hidden border border-gold-primary/20 bg-navy-onyx p-2 sm:p-2.5">
        <div className={cn("relative w-full overflow-hidden", aspectClasses)}>
          <motion.div
            style={prefersReducedMotion ? undefined : { y, scale: 1.06 }}
            className="relative h-full w-full"
          >
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 680px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-onyx/25 via-transparent to-transparent"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-10 w-10 border-b-2 border-r-2 border-gold-primary/50"
        />
      </div>

      {caption && (
        <figcaption className="mt-4 text-xs tracking-wide text-text-slate">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
