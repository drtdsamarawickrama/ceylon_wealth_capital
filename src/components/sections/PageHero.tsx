"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  note?: string;
  compact?: boolean;
  /** Leaves room at the bottom so a banner can overlap the hero edge. */
  overlap?: boolean;
  backgroundImage?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  note,
  compact = false,
  overlap = false,
  backgroundImage,
}: PageHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: LUXURY_EASE },
        };

  return (
    <section
      className={
        overlap
          ? "relative overflow-hidden bg-navy-onyx pb-28 pt-32 text-white-pure sm:pb-32 sm:pt-36 lg:pb-44 lg:pt-40"
          : compact
          ? "relative overflow-hidden bg-navy-onyx pb-12 pt-32 text-white-pure sm:pb-14 sm:pt-36"
          : "relative overflow-hidden bg-navy-onyx pb-12 pt-32 text-white-pure sm:pb-14 sm:pt-36 lg:pb-16 lg:pt-40"
      }
    >
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="pointer-events-none object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-onyx via-navy-onyx/85 to-navy-onyx/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-onyx via-transparent to-navy-onyx/60"
          />
        </>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(181,139,67,0.14),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-primary/45 to-transparent"
      />

      <Container className="relative">
        <motion.div {...reveal(0)}>
          <Breadcrumb items={breadcrumbs} theme="dark" />
        </motion.div>

        <div className="mt-8 max-w-3xl">
          <motion.div
            {...reveal(0.06)}
            className="mb-4 flex items-center gap-3"
          >
            <span aria-hidden="true" className="h-px w-8 bg-gold-primary" />
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold-champagne">
              {eyebrow}
            </span>
          </motion.div>

          <motion.h1
            {...reveal(0.12)}
            className="font-display-page font-medium text-white-pure"
          >
            {title}
          </motion.h1>

          {description && (
            <motion.p
              {...reveal(0.18)}
              className="mt-6 max-w-2xl text-base leading-relaxed text-gold-soft/85 sm:text-lg"
            >
              {description}
            </motion.p>
          )}

          {note && (
            <motion.p
              {...reveal(0.24)}
              className="mt-6 inline-block border border-gold-champagne/25 bg-navy-midnight/80 px-3.5 py-1.5 text-xs tracking-wide text-gold-champagne"
            >
              {note}
            </motion.p>
          )}
        </div>
      </Container>
    </section>
  );
}
