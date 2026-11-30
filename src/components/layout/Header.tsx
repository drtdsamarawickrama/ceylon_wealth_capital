"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Facebook, Instagram, Mail, Menu, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { NavigationDropdown } from "@/components/navigation/NavigationDropdown";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import { LUXURY_EASE } from "@/components/ui/MotionPrimitives";
import { companyContent } from "@/content/company";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

interface HeaderProps {
  navItems: NavItem[];
}

export function Header({ navItems }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const { email, phone, socialLinks } = companyContent.contactDetails;
  const facebookUrl = socialLinks.find((s) => s.platform === "Facebook")?.url;
  const instagramUrl = socialLinks.find((s) => s.platform === "Instagram")?.url;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCloseMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-out",
          isScrolled
            ? "border-b border-grey-light bg-white-pure/95 shadow-sm shadow-navy-onyx/5 backdrop-blur-md"
            : "border-b border-white-pure/10 bg-navy-onyx/80 backdrop-blur-sm"
        )}
      >
        {/* Top Utility Bar */}
        <div
          className={cn(
            "overflow-hidden border-b transition-all duration-300",
            isScrolled
              ? "max-h-0 border-transparent opacity-0"
              : "max-h-12 border-white-pure/10 bg-navy-onyx/95 opacity-100"
          )}
        >
          <Container className="flex h-9 items-center justify-between gap-4 text-[11px] tracking-wide text-gold-soft/85 sm:text-xs">
            <div className="flex items-center gap-4 sm:gap-6">
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-champagne"
                >
                  <Mail className="h-3.5 w-3.5 text-gold-primary" aria-hidden="true" />
                  <span className="truncate">{email}</span>
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-champagne"
                >
                  <Mail className="h-3.5 w-3.5 text-gold-primary" aria-hidden="true" />
                  <span>Email Us</span>
                </Link>
              )}

              <span aria-hidden="true" className="hidden h-3 w-px bg-white-pure/15 sm:inline-block" />

              {phone ? (
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="hidden items-center gap-1.5 transition-colors hover:text-gold-champagne sm:inline-flex"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-primary" aria-hidden="true" />
                  <span>{phone}</span>
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="hidden items-center gap-1.5 transition-colors hover:text-gold-champagne sm:inline-flex"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-primary" aria-hidden="true" />
                  <span>Contact</span>
                </Link>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-[10px] uppercase tracking-[0.18em] text-gold-soft/55 md:inline">
                Follow
              </span>

              {facebookUrl ? (
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ceylon Wealth Capital on Facebook"
                  className="inline-flex h-6 w-6 items-center justify-center text-gold-soft/80 transition-colors hover:text-gold-champagne"
                >
                  <Facebook className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/contact"
                  aria-label="Facebook — Contact Ceylon Wealth Capital"
                  title="Official Facebook link pending verification"
                  className="inline-flex h-6 w-6 items-center justify-center text-gold-soft/65 transition-colors hover:text-gold-champagne"
                >
                  <Facebook className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}

              {instagramUrl ? (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ceylon Wealth Capital on Instagram"
                  className="inline-flex h-6 w-6 items-center justify-center text-gold-soft/80 transition-colors hover:text-gold-champagne"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/contact"
                  aria-label="Instagram — Contact Ceylon Wealth Capital"
                  title="Official Instagram link pending verification"
                  className="inline-flex h-6 w-6 items-center justify-center text-gold-soft/65 transition-colors hover:text-gold-champagne"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </Container>
        </div>

        {/* Main Navigation Bar */}
        <Container
          className={cn(
            "flex items-center justify-between gap-6 transition-all duration-300",
            isScrolled ? "py-3" : "py-3.5"
          )}
        >
          <Link
            href="/"
            aria-label={`${companyContent.name} — Home`}
            className={cn(
              "inline-flex shrink-0 items-center bg-white-pure transition-all duration-300",
              isScrolled
                ? "px-1 py-0.5"
                : "border border-gold-primary/25 px-3 py-1.5 shadow-sm"
            )}
          >
            <Image
              src={companyContent.logoPath}
              alt={companyContent.name}
              width={160}
              height={52}
              priority
              className="h-10 w-auto object-contain sm:h-11"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {navItems.map((item) => {
              if (item.children?.length) {
                return (
                  <NavigationDropdown
                    key={item.label}
                    item={item}
                    isScrolled={isScrolled}
                  />
                );
              }

              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "group relative py-2 text-sm font-medium tracking-wide transition-colors",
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
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-px",
                        isScrolled ? "bg-gold-primary" : "bg-gold-champagne"
                      )}
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100",
                        isScrolled ? "bg-gold-primary" : "bg-gold-champagne"
                      )}
                    />
                  )}
                </Link>
              );
            })}

            <Link
              href="/contact"
              className={cn(
                "ml-2 border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] transition-all duration-300 active:scale-[0.98]",
                isScrolled
                  ? "border-navy-primary bg-navy-primary text-white-pure hover:bg-navy-onyx"
                  : "border-gold-champagne/60 bg-gold-primary/15 text-gold-champagne hover:border-gold-champagne hover:bg-gold-primary hover:text-white-pure"
              )}
            >
              Get in Touch
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden",
              isScrolled
                ? "border-navy-primary/20 text-navy-primary hover:border-navy-primary"
                : "border-gold-champagne/35 text-white-pure hover:border-gold-champagne"
            )}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </Container>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={handleCloseMobile}
        navItems={navItems}
      />
    </>
  );
}
