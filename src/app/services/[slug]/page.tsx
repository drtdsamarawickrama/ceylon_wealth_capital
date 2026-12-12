import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { ImageComposition } from "@/components/ui/ImageComposition";
import { PrimaryButton } from "@/components/ui/Buttons";
import { ServiceCard } from "@/components/cards/ServiceCard";
import {
  getPublishedServices,
  getRelatedServices,
  getServiceBySlug,
} from "@/content/services";
import { buildPageMetadata } from "@/lib/metadata";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedServices().map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: "The requested service page could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: service.seoTitle || service.title,
    description: service.seoDescription || service.shortDescription,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service.slug, 3);

  return (
    <>
      <PageHero
        overlap={Boolean(service.banner)}
        eyebrow={service.category}
        title={service.title}
        description={service.shortDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      {service.banner && (
        <div className="relative z-10 -mt-24 bg-[linear-gradient(to_bottom,transparent_6rem,#fff_6rem)] sm:-mt-28 sm:bg-[linear-gradient(to_bottom,transparent_7rem,#fff_7rem)] lg:-mt-36 lg:bg-[linear-gradient(to_bottom,transparent_9rem,#fff_9rem)]">
          <Container>
            <div className="relative aspect-[8/3] w-full overflow-hidden rounded-2xl border border-white-pure/20 bg-grey-light shadow-2xl shadow-navy-onyx/30">
              <Image
                src={service.banner}
                alt={`${service.title} — Ceylon Wealth Capital`}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover"
              />
            </div>
          </Container>
        </div>
      )}

      <section
        className={
          service.banner
            ? "bg-white-pure pb-12 pt-10 sm:pb-16 lg:pb-20"
            : "bg-white-pure py-12 sm:py-16 lg:py-20"
        }
      >
        <Container>
          <div className="mb-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-navy-primary transition-colors hover:text-gold-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Services</span>
            </Link>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="space-y-6 text-base leading-relaxed text-text-slate sm:text-lg">
                {service.fullDescription.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {service.highlights && service.highlights.length > 0 && (
                <div className="mt-10 border-t border-grey-light pt-8">
                  <h2 className="font-serif text-2xl font-medium text-navy-primary">
                    Key Focus Areas
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-base text-text-dark"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-gold-primary"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-10">
                <PrimaryButton href="/contact">
                  Enquire About This Service
                </PrimaryButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ImageComposition
                src={service.image}
                alt={service.title}
                aspect="landscape"
              />
            </div>
          </div>
        </Container>
      </section>

      {relatedServices.length > 0 && (
        <section className="border-t border-grey-light bg-white-off py-12 sm:py-16 lg:py-20">
          <Container>
            <h2 className="font-serif text-3xl font-medium text-navy-primary">
              Related Services
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((related) => (
                <ServiceCard key={related.id} service={related} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection />
    </>
  );
}
