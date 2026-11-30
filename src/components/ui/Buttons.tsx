import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  theme?: "light" | "dark";
  showArrow?: boolean;
}

export function PrimaryButton({
  href,
  children,
  className,
  theme = "light",
  showArrow = true,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-3 px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300",
        theme === "dark"
          ? "bg-gold-primary text-white-pure hover:bg-gold-champagne hover:text-navy-onyx"
          : "bg-navy-primary text-white-pure hover:bg-navy-onyx",
        className
      )}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

export function GoldButton({
  href,
  children,
  className,
  showArrow = true,
}: Omit<ButtonLinkProps, "theme">) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-3 bg-gold-primary px-7 py-3.5 text-sm font-medium tracking-wide text-white-pure transition-colors duration-300 hover:bg-gold-champagne hover:text-navy-onyx",
        className
      )}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

export function SecondaryButton({
  href,
  children,
  className,
  theme = "light",
  showArrow = false,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-3 border px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300",
        theme === "dark"
          ? "border-gold-champagne/40 text-white-pure hover:border-gold-champagne hover:bg-white-pure/5"
          : "border-navy-primary/25 text-navy-primary hover:border-navy-primary hover:bg-navy-primary/5",
        className
      )}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

export function TextLinkButton({
  href,
  children,
  className,
  theme = "light",
  showArrow = true,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 border-b pb-1 text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-300",
        theme === "dark"
          ? "border-gold-champagne/40 text-gold-champagne hover:border-gold-champagne hover:text-white-pure"
          : "border-navy-primary/25 text-navy-primary hover:border-gold-primary hover:text-gold-primary",
        className
      )}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
