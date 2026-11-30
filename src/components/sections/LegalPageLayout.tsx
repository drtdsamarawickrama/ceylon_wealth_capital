import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import type { LegalDocument } from "@/types";

interface LegalPageLayoutProps {
  document: LegalDocument;
}

export function LegalPageLayout({ document }: LegalPageLayoutProps) {
  return (
    <>
      <PageHero
        eyebrow="Legal & Governance"
        title={document.title}
        description={document.subtitle}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: document.title }]}
        note={`Last Updated: ${document.lastUpdated}`}
        compact
      />

      <section className="bg-white-pure py-16 sm:py-24">
        <Container size="narrow">
          <div className="mb-12 border-l-2 border-gold-primary bg-ivory px-6 py-4 text-sm leading-relaxed text-text-slate">
            {document.reviewNotice}
          </div>

          <div className="divide-y divide-grey-light border-y border-grey-light">
            {document.sections.map((section) => (
              <section key={section.number} className="py-9 sm:py-11">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-lg text-gold-primary">
                    {section.number}
                  </span>
                  <h2 className="font-serif text-2xl font-medium text-navy-primary">
                    {section.title}
                  </h2>
                </div>
                <div className="mt-4 space-y-4 pl-0 text-base leading-[1.75] text-text-slate sm:pl-9">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
