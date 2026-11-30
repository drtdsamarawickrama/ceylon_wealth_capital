import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  theme?: "light" | "dark";
  className?: string;
}

export function Breadcrumb({
  items,
  theme = "dark",
  className,
}: BreadcrumbProps) {
  const isDark = theme === "dark";

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex flex-wrap items-center gap-2 text-xs", className)}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-2">
            {index > 0 && (
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5",
                  isDark ? "text-gold-champagne/50" : "text-text-slate/50"
                )}
                aria-hidden="true"
              />
            )}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className={cn(
                  "tracking-wide transition-colors",
                  isDark
                    ? "text-gold-soft/75 hover:text-gold-champagne"
                    : "text-text-slate hover:text-navy-primary"
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={isLast ? "page" : undefined}
                className={cn(
                  "font-medium tracking-wide",
                  isDark ? "text-gold-champagne" : "text-navy-primary"
                )}
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
