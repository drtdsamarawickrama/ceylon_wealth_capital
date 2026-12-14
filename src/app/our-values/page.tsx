import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { companyContent } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Our Values",
  description:
    "The core values of Ceylon Wealth Capital: trust, transparency, accessibility, responsibility and commitment.",
  path: "/our-values",
});

export default function OurValuesPage() {
  const { values } = companyContent;

  return (
    <>
      <PageHero
        eyebrow={values.eyebrow}
        title={values.heading}
        description={values.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Values" },
        ]}
        note={values.draftNote}
        backgroundImage="/images/company/approach-sculpture.png"
      />

      {/* Editorial Numbered Values Ledger */}
      <section className="bg-white-pure py-12 sm:py-14 lg:py-16">
        <Container>
          <div className="divide-y divide-grey-light border-y border-grey-light">
            {values.items.map((value, index) => (
              <Reveal key={value.id} delay={index * 0.05}>
                <div className="grid gap-4 py-7 sm:py-9 lg:grid-cols-12 lg:items-baseline lg:gap-8">
                  <div className="flex items-baseline gap-6 lg:col-span-4">
                    <span className="font-serif text-2xl text-gold-primary sm:text-3xl">
                      {value.number}
                    </span>
                    <h2 className="font-serif text-2xl font-medium text-navy-primary sm:text-3xl">
                      {value.title}
                    </h2>
                  </div>

                  <div className="lg:col-span-3">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-primary">
                      {value.subtitle}
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="max-w-xl text-base leading-relaxed text-text-slate sm:text-[1.0625rem]">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-grey-light bg-ivory p-7 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h3 className="font-serif text-2xl font-medium text-navy-primary">
                Continue Exploring
              </h3>
              <p className="mt-2 text-sm text-text-slate sm:text-base">
                See how these values shape the services we offer.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <PrimaryButton href="/services">Our Services</PrimaryButton>
              <SecondaryButton href="/contact">Contact Us</SecondaryButton>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
