"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";
import { companyContent } from "@/content/company";

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { hero } = companyContent;
  const slides = hero.slides;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce || slides.length < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(id);
  }, [reduce, slides.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: LUXURY_EASE },
        };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[92vh] items-end overflow-hidden bg-paddy-deep pb-16 pt-44 text-white-pure sm:pb-24"
    >
      <motion.div
        style={reduce ? undefined : { y: imageY }}
        className="absolute inset-0 will-change-transform"
      >
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={i === active ? slide.alt : ""}
            aria-hidden={i === active ? undefined : true}
            fill
            priority={i === 0}
            sizes="100vw"
            style={{ objectPosition: slide.position }}
            className={`object-cover transition-opacity duration-[1600ms] ease-in-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-paddy-deep via-paddy-deep/55 to-paddy-deep/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-paddy-deep/85 via-paddy-deep/35 to-transparent"
      />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <motion.h1 {...rise(0.1)} className="font-sinhala-display text-white-pure">
            ගමෙන් ඉදිරියට
          </motion.h1>
          <motion.p
            {...rise(0.22)}
            className="mt-3 font-serif text-2xl text-gold-champagne sm:text-3xl"
          >
            Financial Solutions. Brighter Futures.
          </motion.p>
          <motion.p
            {...rise(0.34)}
            className="mt-7 max-w-xl text-base leading-relaxed text-white-pure/90 sm:text-lg"
          >
            {hero.supportingText}
          </motion.p>
          <motion.div {...rise(0.46)} className="mt-10 flex flex-wrap gap-4">
            <PrimaryButton href={hero.primaryCta.href} theme="dark">
              {hero.primaryCta.label}
            </PrimaryButton>
            <SecondaryButton href={hero.secondaryCta.href} theme="dark">
              {hero.secondaryCta.label}
            </SecondaryButton>
          </motion.div>
        </div>
        {slides.length > 1 && (
          <div className="mt-12 flex gap-2.5" role="group" aria-label="Hero images">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show image ${i + 1}`}
                aria-current={i === active}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-10 bg-gold-champagne" : "w-5 bg-white-pure/45 hover:bg-white-pure/70"
                }`}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
