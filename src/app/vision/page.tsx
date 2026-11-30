import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageComposition } from "@/components/ui/ImageComposition";
import { TextLinkButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { companyContent } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Our Vision",
  description:
    "Explore the forward-looking vision and long-term corporate perspective of Ceylon Wealth Capital (Pvt) Ltd.",
  path: "/vision",
});

export default function VisionPage() {
  const { vision } = companyContent;

  return (
    <>
      <PageHero
        eyebrow={vision.eyebrow}
        title={vision.heading}
        description={vision.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Vision" },
        ]}
        note={vision.statementLabel}
      />

      {/* Spacious Typographic Vision Canvas */}
      <section className="bg-white-pure py-24 sm:py-36">
        <Container size="narrow">
          <Reveal className="border-y border-gold-primary/40 py-14 text-center sm:py-20">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold-primary">
              Proposed Vision Statement
            </p>
            <blockquote className="mt-7 font-serif text-2xl font-medium italic leading-[1.38] text-navy-primary sm:text-4xl lg:text-[2.6rem]">
              &ldquo;{vision.statement}&rdquo;
            </blockquote>
            <p className="mt-8 text-xs tracking-wide text-text-slate">
              {vision.statementLabel}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Architectural Visual & Supporting Narrative */}
      <section className="bg-ivory py-24 sm:py-32">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <ImageComposition
                src={vision.image}
                alt={vision.imageAlt}
                aspect="wide"
              />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <SectionHeading
                eyebrow="Long-Term Outlook"
                title={vision.supportingTitle}
              />
              <div className="mt-7 space-y-5 text-base leading-relaxed text-text-slate sm:text-[1.0625rem]">
                {vision.supportingParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-8">
                <TextLinkButton href="/mission">Read Our Mission</TextLinkButton>
                <TextLinkButton href="/our-values">Our Values</TextLinkButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
