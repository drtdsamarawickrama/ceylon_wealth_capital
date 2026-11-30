import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}

export function Container({
  children,
  className,
  size = "default",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16",
        size === "narrow" && "max-w-4xl",
        size === "default" && "max-w-[1400px]",
        size === "wide" && "max-w-[1480px]",
        className
      )}
    >
      {children}
    </div>
  );
}
