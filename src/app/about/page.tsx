import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ImageComposition } from "@/components/ui/ImageComposition";
import { GoldButton, TextLinkButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { companyContent } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Ceylon Wealth Capital (Pvt) Ltd., our corporate philosophy, commitment to transparency, and brand identity.",
  path: "/about",
});

export default function AboutPage() {
  const { about } = companyContent;

  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.heading}
        description={about.intro}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        backgroundImage="/images/about/corporate-interior.png"
      />

      {/* Who We Are — Asymmetric 12-Column Editorial Profile */}
      <section className="bg-white-pure py-12 sm:py-14 lg:py-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Who we are"
                title={about.whoWeAreTitle}
              />
              <div className="mt-7 space-y-5 text-base leading-relaxed text-text-slate sm:text-[1.0625rem]">
                {about.whoWeAreParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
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

      {/* Philosophy & Commitment — Asymmetric 5/7 Editorial Split on Warm Ivory */}
      <section className="bg-ivory py-12 sm:py-14 lg:py-16">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Branches"
                title={about.philosophyTitle}
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-text-slate">
                {about.philosophyParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="border-t border-gold-primary/40 pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
            >
              <SectionHeading
                eyebrow="Commitment"
                title={about.commitmentTitle}
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-text-slate sm:text-lg">
                {about.commitmentParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-8 pt-1">
                <TextLinkButton href="/vision">Our Vision</TextLinkButton>
                <TextLinkButton href="/mission">Our Mission</TextLinkButton>
                <TextLinkButton href="/our-values">Our Values</TextLinkButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Brand Identity Showcase — Midnight Navy Plinth */}
      <section className="bg-navy-onyx py-12 text-white-pure sm:py-14 lg:py-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="flex justify-center lg:col-span-5 lg:justify-start">
              <div className="rounded-2xl border border-gold-champagne/25 bg-navy-midnight/90 p-8 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] sm:p-10">
                <Image
                  src={companyContent.logoStackedPath}
                  alt={companyContent.name}
                  width={260}
                  height={182}
                  className="h-auto w-56 object-contain sm:w-64"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <SectionHeading
                eyebrow="Our promise"
                title="Your Financial Partner. Your Growth. Our Commitment."
                description="Financial Solutions. Brighter Futures."
                theme="dark"
              />
              <div className="mt-10">
                <GoldButton href="/services">
                  Explore Our Services
                </GoldButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

    </>
  );
}
