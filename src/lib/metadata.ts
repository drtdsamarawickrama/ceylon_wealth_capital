import type { Metadata } from "next";
import { companyContent } from "@/content/company";

export function getSiteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  return raw.replace(/\/+$/, "");
}

interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
  image = "/images/hero/hero-architecture.png",
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const canonicalUrl = siteUrl ? `${siteUrl}${path === "/" ? "" : path}` : undefined;
  const fullTitle =
    title === companyContent.seo.defaultTitle
      ? title
      : `${title} | ${companyContent.shortName}`;

  return {
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      siteName: companyContent.name,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: companyContent.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
