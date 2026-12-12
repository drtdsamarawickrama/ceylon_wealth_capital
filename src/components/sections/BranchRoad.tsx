"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

type Branch = { name: string; si: string };

function TukTuk() {
  return (
    <svg viewBox="0 0 64 40" className="h-9 w-14 drop-shadow-md" aria-hidden="true">
      <path d="M9 22 15 8h26l6 14z" fill="#C8372D" />
      <rect x="6" y="20" width="44" height="12" rx="3" fill="#C8372D" />
      <path d="M16 10h22l5 11H14z" fill="#F4D9A0" opacity=".9" />
      <path d="M47 20l11 4v8H47z" fill="#E04B3F" />
      <circle cx="16" cy="34" r="5" fill="#1b1b1b" />
      <circle cx="16" cy="34" r="2" fill="#bbb" />
      <circle cx="52" cy="34" r="5" fill="#1b1b1b" />
      <circle cx="52" cy="34" r="2" fill="#bbb" />
    </svg>
  );
}

export function BranchRoad({ branches }: { branches: Branch[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const DURATION = 5.5;
  const last = branches.length - 1;

  return (
    <div ref={ref} className="relative mt-10 lg:mt-14">
      {/* road + tuk-tuk (desktop) */}
      <div className="absolute left-0 right-0 top-[10px] hidden lg:block" aria-hidden="true">
        <div className="border-t-2 border-dashed border-gold-champagne/70" />
        <motion.div
          className="absolute -top-[34px] left-0"
          initial={{ left: reduce ? "calc(100% - 56px)" : "0%" }}
          animate={inView ? { left: "calc(100% - 56px)" } : undefined}
          transition={{ duration: reduce ? 0 : DURATION, ease: "linear" }}
        >
          <motion.div
            animate={reduce || !inView ? undefined : { y: [0, -2, 0] }}
            transition={{ duration: 0.45, repeat: 12, ease: "easeInOut" }}
          >
            <TukTuk />
          </motion.div>
        </motion.div>
      </div>

      <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-8">
        {branches.map((b, i) => (
          <li key={b.name}>
            <motion.span
              className="relative z-10 block h-5 w-5 rounded-full border-4 border-gold-champagne"
              initial={{ backgroundColor: "#123D27", scale: 1 }}
              animate={
                inView
                  ? { backgroundColor: "#D5BC8C", scale: [1, 1.5, 1] }
                  : undefined
              }
              transition={{
                duration: 0.5,
                delay: reduce ? 0 : (i / last) * DURATION * 0.9,
              }}
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: reduce ? 0 : (i / last) * DURATION * 0.9 }}
            >
              <h3 className="mt-4 font-serif text-2xl sm:text-3xl">{b.name}</h3>
              <p className="mt-1 text-lg text-gold-champagne">{b.si}</p>
            </motion.div>
          </li>
        ))}
      </ul>
    </div>
  );
}
