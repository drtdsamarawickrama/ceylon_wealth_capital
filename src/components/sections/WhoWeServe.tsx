"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteImages } from "@/content/images";

const people = [
  {
    id: "self-employed",
    en: "Self-employed people",
    si: "ස්වයං රැකියා ඇත්තන්",
    pos: "50% 40%",
    image: siteImages.serveSelfEmployed.src,
    alt: siteImages.serveSelfEmployed.alt,
    text: "Micro Loans are designed for individuals and self-employed people who need support for personal or business-related requirements.",
    service: { label: "Micro Loans", href: "/services/micro-loans" },
  },
  {
    id: "small-business",
    en: "Small business owners",
    si: "කුඩා ව්‍යාපාරිකයින්",
    pos: "82% 50%",
    image: siteImages.serveSmallBusiness.src,
    alt: siteImages.serveSmallBusiness.alt,
    text: "Whether it is a shop, a stall or a workshop, Micro Loans can support small business owners with business-related requirements.",
    service: { label: "Micro Loans", href: "/services/micro-loans" },
  },
  {
    id: "entrepreneurs",
    en: "Entrepreneurs",
    si: "ව්‍යවසායකයින්",
    pos: "40% 45%",
    image: siteImages.serveEntrepreneur.src,
    alt: siteImages.serveEntrepreneur.alt,
    text: "Entrepreneurs with short-term financial requirements can look at Daily Loans, subject to the company's lending terms and repayment conditions.",
    service: { label: "Daily Loans", href: "/services/daily-loans" },
  },
  {
    id: "vehicle",
    en: "Vehicle buyers",
    si: "වාහන මිලදී ගන්නන්",
    pos: "50% 40%",
    image: siteImages.serveVehicle.src,
    alt: siteImages.serveVehicle.alt,
    text: "Auto Loans are intended to help customers meet their vehicle financing requirements and take steps towards vehicle ownership.",
    service: { label: "Auto Loans", href: "/services/auto-loans" },
  },
];

export function WhoWeServe({ title, subtitle }: { title: string; subtitle: string }) {
  const [active, setActive] = useState(people[0].id);
  const current = people.find((p) => p.id === active) ?? people[0];

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Heading + road-sign style selector */}
      <div className="lg:col-span-5">
        <h2 className="font-display-section font-medium text-paddy-deep">{title}</h2>
        <p className="mb-8 mt-3 max-w-xl text-base leading-relaxed text-text-slate sm:text-lg">
          {subtitle}
        </p>
        <div className="rounded-2xl bg-sign p-2 shadow-lg shadow-paddy-deep/20">
          <div className="rounded-xl border-2 border-white-pure/90 p-3 sm:p-4">
            <p className="px-2 pb-3 pt-1 text-2xl font-bold text-white-pure sm:text-3xl">
              අපි සහාය වන්නේ
            </p>
            <div role="tablist" aria-label="Who we serve" className="flex flex-col gap-1.5">
              {people.map((p) => {
                const on = p.id === active;
                return (
                  <button
                    key={p.id}
                    role="tab"
                    id={`tab-${p.id}`}
                    aria-selected={on}
                    aria-controls="serve-panel"
                    onClick={() => setActive(p.id)}
                    className={cn(
                      "flex items-center justify-between gap-4 rounded-lg px-4 py-3 text-left transition-colors duration-200",
                      on
                        ? "bg-white-pure text-paddy-deep"
                        : "text-white-pure hover:bg-white-pure/12"
                    )}
                  >
                    <span>
                      <span className="block text-base font-medium sm:text-lg">{p.en}</span>
                      <span className={cn("block text-sm", on ? "text-paddy" : "text-white-pure/75")}>
                        {p.si}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className={cn("h-5 w-5 shrink-0 transition-transform", on ? "translate-x-0" : "-translate-x-1 opacity-60")}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Photo + explanation */}
      <div
        id="serve-panel"
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
        className="flex flex-col overflow-hidden rounded-2xl bg-white-pure shadow-md shadow-paddy-deep/10 lg:col-span-7"
      >
        <div className="relative aspect-[4/3] w-full bg-paddy-deep lg:aspect-auto lg:min-h-[320px] lg:flex-1">
          {people.map((p) => {
            const on = p.id === current.id;
            return (
              <div
                key={p.id}
                aria-hidden={on ? undefined : true}
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  on ? "scale-100 opacity-100" : "scale-[1.05] opacity-0"
                }`}
              >
                <Image
                  src={p.image}
                  alt={on ? p.alt : ""}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: p.pos }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <motion.p
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="max-w-xl text-base leading-relaxed text-text-dark sm:text-lg"
          >
            {current.text}
          </motion.p>
          <Link
            href={current.service.href}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-paddy px-5 py-2.5 text-sm font-medium text-white-pure transition-colors hover:bg-paddy-deep"
          >
            {current.service.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
