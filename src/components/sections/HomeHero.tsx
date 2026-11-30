"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";
import { companyContent } from "@/content/company";

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { hero } = companyContent;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: LUXURY_EASE },
        };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-navy-onyx pb-24 pt-40 text-white-pure sm:pt-48 lg:min-h-[92vh] lg:pb-28"
    >
      {/* Full-Bleed Architectural Canvas */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: backgroundY }}
        initial={prefersReducedMotion ? undefined : { scale: 1.04, opacity: 0.85 }}
        animate={prefersReducedMotion ? undefined : { scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: LUXURY_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-onyx via-navy-onyx/88 to-navy-onyx/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-onyx via-transparent to-navy-onyx/40"
        />
      </motion.div>

      {/* Architectural Vertical Gold Hairline */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? undefined : { scaleY: 0 }}
        animate={prefersReducedMotion ? undefined : { scaleY: 1 }}
        transition={{ duration: 1.0, delay: 0.25, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-y-0 left-[58.333%] hidden w-px origin-top bg-gradient-to-b from-transparent via-gold-primary/30 to-transparent lg:block"
      />

      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 w-full"
      >
        <Container>
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left 7 Columns — Editorial Headline & CTAs */}
            <div className="lg:col-span-7">
              <motion.div
                {...fadeUp(0.06)}
                className="mb-7 flex items-center gap-3.5"
              >
                <span aria-hidden="true" className="h-px w-10 bg-gold-primary" />
                <span className="text-xs font-medium uppercase tracking-[0.24em] text-gold-champagne">
                  {hero.eyebrow}
                </span>
              </motion.div>

              <motion.h1
                {...fadeUp(0.16)}
                className="font-display-hero font-medium text-white-pure"
              >
                A More Considered
                <br />
                Perspective on{" "}
                <span className="text-gold-champagne">Wealth</span>
                <br />
                and Capital.
              </motion.h1>

              <motion.p
                {...fadeUp(0.28)}
                className="mt-8 max-w-xl text-base leading-relaxed text-gold-soft/90 sm:text-lg"
              >
                {hero.supportingText}
              </motion.p>

              <motion.div
                {...fadeUp(0.38)}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <PrimaryButton href={hero.primaryCta.href} theme="dark">
                  {hero.primaryCta.label}
                </PrimaryButton>
                <SecondaryButton href={hero.secondaryCta.href} theme="dark">
                  {hero.secondaryCta.label}
                </SecondaryButton>
              </motion.div>
            </div>

            {/* Right 5 Columns — Composed Architectural Frame */}
            <motion.div
              {...fadeUp(0.24)}
              className="hidden lg:col-span-5 lg:flex lg:justify-end"
            >
              <div className="w-full max-w-[360px] border border-gold-champagne/25 bg-navy-midnight/85 p-6 backdrop-blur-sm">
                <div className="border border-gold-primary/20 bg-white-pure p-7">
                  <Image
                    src={companyContent.logoPath}
                    alt={companyContent.name}
                    width={260}
                    height={260}
                    priority
                    className="mx-auto h-auto w-full max-w-[210px] object-contain"
                  />
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white-pure/10 pt-4 text-[11px] uppercase tracking-[0.22em] text-gold-champagne/85">
                  <span>Clarity</span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold-primary" />
                  <span>Confidence</span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold-primary" />
                  <span>Continuity</span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </motion.div>

      {/* Bottom Gold Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-gold-primary/50 via-gold-champagne/30 to-transparent"
      />
    </section>
  );
}
