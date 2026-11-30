import { BookOpen } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { InsightCard } from "@/components/cards/InsightCard";
import { getPublishedInsights } from "@/content/insights";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Insights",
  description:
    "Editorial perspectives, corporate updates, and approved publications from Ceylon Wealth Capital (Pvt) Ltd.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getPublishedInsights();
  const [featured, ...rest] = articles;

  return (
    <>
      <PageHero
        eyebrow="Editorial & Updates"
        title="Insights"
        description="Considered perspectives and official corporate communications from Ceylon Wealth Capital (Pvt) Ltd."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
      />

      <section className="bg-white-pure py-20 sm:py-28">
        <Container>
          {articles.length > 0 ? (
            <div className="space-y-12">
              {featured && <InsightCard article={featured} featured />}

              {rest.length > 0 && (
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((article) => (
                    <InsightCard key={article.id} article={article} />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <EmptyState
              eyebrow="Editorial Desk"
              title="Insights & Publications Coming Soon"
              description="No articles or corporate announcements have been published yet. Ceylon Wealth Capital (Pvt) Ltd. publishes only reviewed and approved commentary."
              icon={BookOpen}
              primaryCta={{ label: "About Our Company", href: "/about" }}
              secondaryCta={{ label: "Contact Us", href: "/contact" }}
            />
          )}
        </Container>
      </section>

      <CTASection />
    </>
  );
}
