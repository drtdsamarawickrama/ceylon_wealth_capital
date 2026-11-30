"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { companyContent } from "@/content/company";
import type { NavItem } from "@/types";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
}

export function MobileNavigation({
  isOpen,
  onClose,
  navItems,
}: MobileNavigationProps) {
  const pathname = usePathname();
  const [expandedLabel, setExpandedLabel] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex flex-col bg-navy-onyx text-white-pure lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-white-pure/10 px-5 py-4 sm:px-8">
            <Link
              href="/"
              onClick={onClose}
              className="inline-flex items-center bg-white-pure px-2.5 py-1"
            >
              <Image
                src={companyContent.logoPath}
                alt={companyContent.name}
                width={130}
                height={42}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-gold-champagne/30 text-white-pure transition-colors hover:border-gold-champagne hover:text-gold-champagne"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile primary navigation"
            className="flex-1 overflow-y-auto px-5 py-8 sm:px-8"
          >
            <ul className="divide-y divide-white-pure/10">
              {navItems.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = expandedLabel === item.label;
                const isActive = pathname === item.href;

                if (!hasChildren) {
                  return (
                    <li key={item.label} className="py-1">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "flex min-h-[52px] items-center justify-between font-serif text-2xl transition-colors",
                          isActive
                            ? "text-gold-champagne"
                            : "text-white-pure hover:text-gold-champagne"
                        )}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.label} className="py-1">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedLabel(isExpanded ? null : item.label)
                      }
                      className="flex min-h-[52px] w-full items-center justify-between text-left font-serif text-2xl text-white-pure transition-colors hover:text-gold-champagne"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 text-gold-champagne transition-transform duration-200",
                          isExpanded && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && item.children && (
                        <motion.ul
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden border-l border-gold-primary/40 pl-4 pb-3"
                        >
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={onClose}
                                className={cn(
                                  "block py-2.5 text-base transition-colors",
                                  pathname === child.href
                                    ? "font-medium text-gold-champagne"
                                    : "text-gold-soft/80 hover:text-white-pure"
                                )}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 border-t border-white-pure/10 pt-8">
              <Link
                href="/contact"
                onClick={onClose}
                className="flex w-full items-center justify-center bg-gold-primary px-6 py-4 text-sm font-medium uppercase tracking-[0.16em] text-white-pure transition-colors hover:bg-gold-champagne hover:text-navy-onyx"
              >
                Get in Touch
              </Link>
              <p className="mt-6 text-center text-xs tracking-wide text-gold-soft/60">
                {companyContent.name}
              </p>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
