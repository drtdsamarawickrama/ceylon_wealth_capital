"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

interface NavigationDropdownProps {
  item: NavItem;
  isScrolled: boolean;
}

export function NavigationDropdown({
  item,
  isScrolled,
}: NavigationDropdownProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const isActive =
    pathname === item.href ||
    (item.children?.some((child) => pathname === child.href) ?? false) ||
    (item.href !== "/" && pathname.startsWith(`${item.href}/`));

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpen(false);
    }, 120);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "group relative inline-flex items-center gap-1.5 py-2 text-sm font-medium tracking-wide transition-colors",
          isScrolled
            ? isActive
              ? "text-navy-primary"
              : "text-text-dark/80 hover:text-navy-primary"
            : isActive
              ? "text-gold-champagne"
              : "text-white-pure/90 hover:text-gold-champagne"
        )}
      >
        <span>{item.label}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 bottom-0 h-px origin-left transition-transform duration-300",
            isScrolled ? "bg-gold-primary" : "bg-gold-champagne",
            isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
          )}
        />
      </button>

      <AnimatePresence>
        {open && item.children && (
          <motion.div
            role="menu"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-0 top-full z-50 mt-2 w-60 border border-grey-light bg-white-pure py-2 shadow-xl shadow-navy-onyx/10"
          >
            <div
              aria-hidden="true"
              className="mx-4 mb-1.5 h-px bg-gradient-to-r from-gold-primary/60 to-transparent"
            />
            {item.children.map((child) => {
              const childActive = pathname === child.href;
              return (
                <Link
                  key={child.href}
                  href={child.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block px-5 py-2.5 text-sm transition-colors",
                    childActive
                      ? "bg-white-off font-medium text-navy-primary"
                      : "text-text-dark/85 hover:bg-white-off hover:text-navy-primary"
                  )}
                >
                  <span className="flex items-center justify-between">
                    <span>{child.label}</span>
                    {childActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-gold-primary"
                      />
                    )}
                  </span>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
