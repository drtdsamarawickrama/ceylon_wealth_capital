import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLinkButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { companyContent } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Our Mission",
  description:
    "Discover the corporate mission and guiding purpose of Ceylon Wealth Capital (Pvt) Ltd.",
  path: "/mission",
});

export default function MissionPage() {
  const { mission } = companyContent;

  return (
    <>
      <PageHero
        eyebrow={mission.eyebrow}
        title={mission.heading}
        description={mission.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Mission" },
        ]}
        note={mission.statementLabel}
      />

      {/* Structured 12-Column Editorial Mission Split */}
      <section className="bg-white-pure py-24 sm:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="flex flex-col justify-between border border-gold-primary/30 bg-navy-onyx p-9 text-white-pure sm:p-14 lg:col-span-5">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-gold-primary" />
                  <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold-champagne">
                    Proposed Mission Statement
                  </span>
                </div>
                <blockquote className="mt-6 font-serif text-2xl font-medium leading-[1.4] text-white-pure sm:text-3xl">
                  &ldquo;{mission.statement}&rdquo;
                </blockquote>
              </div>
              <p className="mt-10 border-t border-white-pure/10 pt-5 text-xs tracking-wide text-gold-champagne/80">
                {mission.statementLabel}
              </p>
            </Reveal>

            <Reveal
              delay={0.1}
              className="flex flex-col justify-center lg:col-span-7"
            >
              <SectionHeading
                eyebrow="Corporate Purpose"
                title={mission.purposeTitle}
              />
              <div className="mt-7 space-y-5 text-base leading-relaxed text-text-slate sm:text-[1.0625rem]">
                {mission.purposeParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-12 grid gap-6 border-t border-grey-light pt-8 sm:grid-cols-3">
                <div>
                  <span className="font-serif text-sm text-gold-primary">01</span>
                  <h3 className="mt-2 font-serif text-lg font-medium text-navy-primary">
                    Integrity
                  </h3>
                  <p className="mt-1.5 text-sm text-text-slate">
                    Principled conduct across every interaction.
                  </p>
                </div>
                <div>
                  <span className="font-serif text-sm text-gold-primary">02</span>
                  <h3 className="mt-2 font-serif text-lg font-medium text-navy-primary">
                    Discipline
                  </h3>
                  <p className="mt-1.5 text-sm text-text-slate">
                    Measured evaluation over short-term noise.
                  </p>
                </div>
                <div>
                  <span className="font-serif text-sm text-gold-primary">03</span>
                  <h3 className="mt-2 font-serif text-lg font-medium text-navy-primary">
                    Transparency
                  </h3>
                  <p className="mt-1.5 text-sm text-text-slate">
                    Honest, verified corporate communication.
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-8">
                <TextLinkButton href="/our-values">
                  Explore Our Values
                </TextLinkButton>
                <TextLinkButton href="/our-approach">
                  Discover Our Approach
                </TextLinkButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
