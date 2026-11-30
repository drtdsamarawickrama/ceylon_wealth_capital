import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/metadata";
import { getPublishedServices } from "@/content/services";
import { getPublishedInsights } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl() || "http://localhost:3000";
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/vision",
    "/mission",
    "/our-values",
    "/our-approach",
    "/services",
    "/insights",
    "/contact",
    "/privacy-policy",
    "/disclaimer",
    "/terms-and-conditions",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = getPublishedServices().map(
    (service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const insightEntries: MetadataRoute.Sitemap = getPublishedInsights().map(
    (article) => ({
      url: `${baseUrl}/insights/${article.slug}`,
      lastModified: new Date(article.publishedDate),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [...staticEntries, ...serviceEntries, ...insightEntries];
}
