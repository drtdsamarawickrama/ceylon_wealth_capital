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
        backgroundImage="/images/company/vision-horizon.png"
      />

      {/* Spacious Typographic Vision Canvas */}
      <section className="bg-white-pure py-10 sm:py-12 lg:py-14">
        <Container size="narrow">
          <Reveal className="border-y border-gold-primary/40 py-8 text-center sm:py-10">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold-primary">
              Our Vision
            </p>
            <blockquote className="mt-5 font-serif text-2xl font-medium italic leading-[1.38] text-navy-primary sm:text-4xl lg:text-[2.5rem]">
              &ldquo;{vision.statement}&rdquo;
            </blockquote>
            <p className="mt-6 text-xs tracking-wide text-text-slate">
              {vision.statementLabel}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Architectural Visual & Supporting Narrative */}
      <section className="bg-ivory py-12 sm:py-14 lg:py-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <ImageComposition
                src={vision.image}
                alt={vision.imageAlt}
                aspect="wide"
              />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <SectionHeading
                eyebrow="Looking ahead"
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
