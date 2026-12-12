"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";

export type BannerSlide = { src: string; alt: string; href: string };

export function BannerCarousel({ slides }: { slides: BannerSlide[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = useCallback((i: number) => setActive((i + count) % count), [count]);

  useEffect(() => {
    if (reduce || paused || count < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % count), 5500);
    return () => clearInterval(id);
  }, [reduce, paused, count]);

  return (
    <div
      className="group relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Loan offers"
    >
      <div className="relative aspect-[8/3] w-full overflow-hidden rounded-2xl bg-grey-light shadow-xl shadow-paddy-deep/15">
        {slides.map((s, i) => (
          <Link
            key={s.src}
            href={s.href}
            tabIndex={i === active ? 0 : -1}
            aria-hidden={i === active ? undefined : true}
            aria-label={s.alt}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              i === active ? "z-10 translate-x-0 opacity-100" : "pointer-events-none z-0 translate-x-6 opacity-0"
            }`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          </Link>
        ))}

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous offer"
              className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white-pure/90 text-paddy-deep shadow-md transition hover:bg-white-pure sm:flex sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next offer"
              className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white-pure/90 text-paddy-deep shadow-md transition hover:bg-white-pure sm:flex sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-4 flex justify-center gap-2.5" role="group" aria-label="Choose offer">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show offer ${i + 1}`}
              aria-current={i === active}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-10 bg-paddy" : "w-5 bg-paddy/30 hover:bg-paddy/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
