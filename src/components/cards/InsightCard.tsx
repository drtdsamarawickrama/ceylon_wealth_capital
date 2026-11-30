import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { InsightArticle } from "@/types";

interface InsightCardProps {
  article: InsightArticle;
  featured?: boolean;
}

export function InsightCard({ article, featured = false }: InsightCardProps) {
  if (featured) {
    return (
      <article className="group grid overflow-hidden border border-grey-light bg-white-pure lg:grid-cols-12">
        <Link
          href={`/insights/${article.slug}`}
          className="relative aspect-[16/10] w-full overflow-hidden bg-navy-onyx lg:col-span-7 lg:aspect-auto lg:min-h-[380px]"
        >
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </Link>
        <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-5 lg:p-12">
          <div className="flex flex-wrap items-center gap-3 text-xs text-text-slate">
            <span className="font-medium uppercase tracking-[0.18em] text-gold-primary">
              {article.category}
            </span>
            <span aria-hidden="true">•</span>
            <time dateTime={article.publishedDate}>
              {formatDate(article.publishedDate)}
            </time>
          </div>
          <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-navy-primary sm:text-3xl">
            <Link
              href={`/insights/${article.slug}`}
              className="transition-colors hover:text-gold-primary"
            >
              {article.title}
            </Link>
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-text-slate sm:text-base">
            {article.excerpt}
          </p>
          <div className="mt-8">
            <Link
              href={`/insights/${article.slug}`}
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-navy-primary transition-colors group-hover:text-gold-primary"
            >
              <span>Read Article</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col border border-grey-light bg-white-pure transition-all duration-500 ease-out hover:-translate-y-1 hover:border-gold-primary/60 hover:shadow-xl hover:shadow-navy-onyx/5">
      <Link
        href={`/insights/${article.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-navy-onyx"
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-text-slate">
          <span className="font-medium uppercase tracking-[0.18em] text-gold-primary">
            {article.category}
          </span>
          <span aria-hidden="true">•</span>
          <time dateTime={article.publishedDate}>
            {formatDate(article.publishedDate)}
          </time>
        </div>
        <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-navy-primary sm:text-2xl">
          <Link
            href={`/insights/${article.slug}`}
            className="transition-colors hover:text-gold-primary"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-text-slate">
          {article.excerpt}
        </p>
        <div className="mt-6 border-t border-grey-light pt-5">
          <Link
            href={`/insights/${article.slug}`}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-navy-primary transition-colors group-hover:text-gold-primary"
          >
            <span>Read Article</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
