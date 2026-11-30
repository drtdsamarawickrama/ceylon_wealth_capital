import { BookOpen, Briefcase } from "lucide-react";
import { HomeHero } from "@/components/sections/HomeHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";
import {
  GoldButton,
  SecondaryButton,
  TextLinkButton,
} from "@/components/ui/Buttons";
import { ImageComposition } from "@/components/ui/ImageComposition";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { InsightCard } from "@/components/cards/InsightCard";
import { companyContent } from "@/content/company";
import { getPublishedServices } from "@/content/services";
import { getPublishedInsights } from "@/content/insights";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: companyContent.seo.defaultTitle,
  description: companyContent.seo.defaultDescription,
  path: "/",
});

export default function HomePage() {
  const publishedServices = getPublishedServices().slice(0, 3);
  const publishedInsights = getPublishedInsights().slice(0, 3);

  return (
    <>
      {/* Section A — Hero */}
      <HomeHero />

      {/* Section B — Company Introduction (Warm Ivory Editorial Split) */}
      <section className="bg-ivory py-24 sm:py-32">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow={companyContent.homeIntro.eyebrow}
                title={companyContent.homeIntro.heading}
              />
              <div className="mt-7 space-y-5 text-base leading-relaxed text-text-slate sm:text-[1.0625rem]">
                {companyContent.homeIntro.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-10">
                <TextLinkButton href={companyContent.homeIntro.ctaHref}>
                  {companyContent.homeIntro.ctaLabel}
                </TextLinkButton>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <ImageComposition
                src={companyContent.homeIntro.image}
                alt={companyContent.homeIntro.imageAlt}
                aspect="landscape"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <Container>
        <SectionDivider variant="gold" />
      </Container>

      {/* Section C — Brand Philosophy (Pure White Numbered Editorial Rows) */}
      <section className="bg-white-pure py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <SectionHeading
                  eyebrow={companyContent.brandPhilosophy.eyebrow}
                  title={companyContent.brandPhilosophy.heading}
                  description={companyContent.brandPhilosophy.intro}
                />
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <p className="text-xs tracking-wide text-text-slate">
                  {companyContent.brandPhilosophy.draftNote}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-16 divide-y divide-grey-light border-y border-grey-light">
            {companyContent.brandPhilosophy.pillars.map((pillar, index) => (
              <Reveal key={pillar.id} delay={index * 0.06}>
                <div className="grid gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:items-baseline lg:gap-10">
                  <div className="flex items-baseline gap-6 lg:col-span-4">
                    <span className="font-serif text-2xl text-gold-primary">
                      {pillar.number}
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-navy-primary sm:text-3xl">
                      {pillar.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-3">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-navy-primary">
                      {pillar.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="max-w-xl text-base leading-relaxed text-text-slate">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Section D — Our Approach (Midnight Navy Architectural Split) */}
      <section className="bg-navy-midnight py-24 text-white-pure sm:py-32">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="order-2 lg:order-1 lg:col-span-7">
              <ImageComposition
                src={companyContent.approachPreview.image}
                alt={companyContent.approachPreview.imageAlt}
                aspect="wide"
              />
            </Reveal>

            <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-5">
              <SectionHeading
                eyebrow={companyContent.approachPreview.eyebrow}
                title={companyContent.approachPreview.heading}
                description={companyContent.approachPreview.description}
                theme="dark"
              />
              <div className="mt-10">
                <GoldButton href={companyContent.approachPreview.ctaHref}>
                  {companyContent.approachPreview.ctaLabel}
                </GoldButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Section E — Our Services (Warm Ivory Portfolio Overview) */}
      <section className="bg-ivory py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Our Services"
                title="Structured Capabilities, Published Only Upon Verification."
                description="Official service mandates are published exclusively once formally confirmed and approved by Ceylon Wealth Capital (Pvt) Ltd."
              />
              <SecondaryButton href="/services" showArrow>
                Explore Our Services
              </SecondaryButton>
            </div>
          </Reveal>

          <div className="mt-14">
            {publishedServices.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {publishedServices.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            ) : (
              <EmptyState
                eyebrow="Services Registry"
                title="Official Service Offerings Are Currently Being Finalised"
                description="Ceylon Wealth Capital (Pvt) Ltd. publishes service mandates only after formal verification and corporate approval. For corporate enquiries in the interim, please connect with our team."
                icon={Briefcase}
                primaryCta={{ label: "Explore Services Page", href: "/services" }}
                secondaryCta={{ label: "Contact Us", href: "/contact" }}
              />
            )}
          </div>
        </Container>
      </section>

      {/* Section F — Vision & Mission (Contrasting Light & Dark Split) */}
      <section className="border-y border-grey-light bg-white-pure py-24 sm:py-32">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <Reveal className="flex flex-col justify-between border border-grey-light bg-ivory p-9 sm:p-14">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-gold-primary" />
                  <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold-primary">
                    {companyContent.vision.eyebrow}
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-medium text-navy-primary sm:text-[2.15rem]">
                  A Forward-Looking Horizon
                </h2>
                <p className="mt-6 font-serif text-lg italic leading-relaxed text-navy-dark sm:text-xl">
                  &ldquo;{companyContent.vision.statement}&rdquo;
                </p>
                <p className="mt-5 text-xs tracking-wide text-text-slate">
                  {companyContent.vision.statementLabel}
                </p>
              </div>
              <div className="mt-10 border-t border-grey-light pt-6">
                <TextLinkButton href="/vision">Read Our Vision</TextLinkButton>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="flex flex-col justify-between border border-gold-primary/25 bg-navy-onyx p-9 text-white-pure sm:p-14"
            >
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-gold-primary" />
                  <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold-champagne">
                    {companyContent.mission.eyebrow}
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-medium text-white-pure sm:text-[2.15rem]">
                  Principled Purpose
                </h2>
                <p className="mt-6 font-serif text-lg italic leading-relaxed text-gold-soft sm:text-xl">
                  &ldquo;{companyContent.mission.statement}&rdquo;
                </p>
                <p className="mt-5 text-xs tracking-wide text-gold-champagne/75">
                  {companyContent.mission.statementLabel}
                </p>
              </div>
              <div className="mt-10 border-t border-white-pure/10 pt-6">
                <TextLinkButton href="/mission" theme="dark">
                  Read Our Mission
                </TextLinkButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Section G — Why Ceylon Wealth Capital (Borderless Typographic Grid) */}
      <section className="bg-white-pure py-24 sm:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow={companyContent.whyCwc.eyebrow}
                title={companyContent.whyCwc.heading}
                description={companyContent.whyCwc.intro}
              />
              <div className="mt-9">
                <TextLinkButton href="/our-values">
                  Explore Our Values
                </TextLinkButton>
              </div>
            </Reveal>

            <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7">
              {companyContent.whyCwc.points.map((point, index) => (
                <Reveal
                  key={point.title}
                  delay={index * 0.06}
                  className="border-t border-gold-primary/45 pt-6"
                >
                  <span className="font-serif text-xs tracking-[0.22em] text-gold-primary">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-medium text-navy-primary sm:text-2xl">
                    {point.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-slate sm:text-base">
                    {point.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <SectionDivider />
      </Container>

      {/* Section H — Insights (Editorial Publication Preview) */}
      <section className="bg-ivory py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Insights"
                title="Perspectives & Corporate Updates"
                description="Editorial perspectives and official announcements from Ceylon Wealth Capital (Pvt) Ltd."
              />
              <SecondaryButton href="/insights" showArrow>
                Explore Insights
              </SecondaryButton>
            </div>
          </Reveal>

          <div className="mt-14">
            {publishedInsights.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {publishedInsights.map((article) => (
                  <InsightCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <EmptyState
                eyebrow="Editorial Desk"
                title="No Published Insights Yet"
                description="Ceylon Wealth Capital (Pvt) Ltd. publishes editorial perspectives and corporate updates only after formal review and approval. Please check back as our publication schedule begins."
                icon={BookOpen}
                primaryCta={{ label: "Visit Insights", href: "/insights" }}
                secondaryCta={{ label: "About Us", href: "/about" }}
              />
            )}
          </div>
        </Container>
      </section>

      {/* Section I — Contact CTA */}
      <CTASection />
    </>
  );
}
