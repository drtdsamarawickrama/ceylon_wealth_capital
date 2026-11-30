import type { LucideIcon } from "lucide-react";
import { Compass } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "./Buttons";

interface EmptyStateProps {
  eyebrow?: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
}

export function EmptyState({
  eyebrow = "Currently In Preparation",
  title,
  description,
  icon: Icon = Compass,
  primaryCta,
  secondaryCta,
}: EmptyStateProps) {
  return (
    <div className="border border-grey-light bg-white-pure px-6 py-14 sm:px-12 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center border border-gold-primary/35 bg-ivory text-gold-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold-primary">
          {eyebrow}
        </p>
        <h3 className="mt-3 font-serif text-2xl font-medium text-navy-primary sm:text-3xl">
          {title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-text-slate">
          {description}
        </p>
        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {primaryCta && (
              <PrimaryButton href={primaryCta.href}>
                {primaryCta.label}
              </PrimaryButton>
            )}
            {secondaryCta && (
              <SecondaryButton href={secondaryCta.href}>
                {secondaryCta.label}
              </SecondaryButton>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
