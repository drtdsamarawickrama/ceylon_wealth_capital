import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { InsightCard } from "@/components/cards/InsightCard";
import {
  getInsightBySlug,
  getPublishedInsights,
  getRelatedInsights,
} from "@/content/insights";
import { buildPageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";

interface InsightArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedInsights().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: InsightArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested insight article could not be found.",
      path: `/insights/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    path: `/insights/${article.slug}`,
    image: article.image,
  });
}

export default async function InsightArticlePage({
  params,
}: InsightArticlePageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedInsights(article.slug, 3);

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: article.title },
        ]}
      />

      <article className="bg-white-pure py-16 sm:py-24">
        <Container size="narrow">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-grey-light pb-6 text-xs text-text-slate">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 font-medium uppercase tracking-[0.18em] text-navy-primary transition-colors hover:text-gold-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Insights</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span>By {article.author}</span>
              <span aria-hidden="true">•</span>
              <time dateTime={article.publishedDate}>
                {formatDate(article.publishedDate)}
              </time>
              {article.readTime && (
                <>
                  <span aria-hidden="true">•</span>
                  <span>{article.readTime}</span>
                </>
              )}
            </div>
          </div>

          <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden border border-grey-light bg-navy-onyx">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="space-y-6 text-base leading-[1.8] text-text-dark sm:text-lg">
            {article.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </article>

      {relatedArticles.length > 0 && (
        <section className="border-t border-grey-light bg-white-off py-20 sm:py-24">
          <Container>
            <h2 className="font-serif text-3xl font-medium text-navy-primary">
              Further Reading
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((related) => (
                <InsightCard key={related.id} article={related} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection />
    </>
  );
}
