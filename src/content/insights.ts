import type { InsightArticle } from "@/types";

/**
 * Central approved insights & editorial articles registry for Ceylon Wealth Capital (Pvt) Ltd.
 *
 * IMPORTANT:
 * Only add real, approved articles here and set `published: true`.
 * Never fabricate company announcements, market reports, or investment recommendations.
 */
export const insightsData: InsightArticle[] = [];

export function getPublishedInsights(): InsightArticle[] {
  return insightsData
    .filter((article) => article.published)
    .sort(
      (a, b) =>
        new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
    );
}

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightsData.find(
    (article) => article.slug === slug && article.published
  );
}

export function getRelatedInsights(
  currentSlug: string,
  limit = 3
): InsightArticle[] {
  return getPublishedInsights()
    .filter((article) => article.slug !== currentSlug)
    .slice(0, limit);
}
