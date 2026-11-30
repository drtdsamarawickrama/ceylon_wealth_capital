import { Briefcase } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { getPublishedServices } from "@/content/services";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Our Services",
  description:
    "Explore approved corporate services from Ceylon Wealth Capital (Pvt) Ltd., published upon formal verification.",
  path: "/services",
});

export default function ServicesPage() {
  const services = getPublishedServices();
  const categories = Array.from(new Set(services.map((s) => s.category)));

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Structured Capabilities, Published With Integrity."
        description="Ceylon Wealth Capital (Pvt) Ltd. publishes service offerings exclusively once they are formally confirmed and approved."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-white-pure py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Services Overview"
            title="Approved Offerings"
            description="Each service mandate listed here undergoes formal internal review prior to publication."
          />

          {categories.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {categories.map((category) => (
                <span
                  key={category}
                  className="border border-gold-primary/35 bg-white-off px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-navy-primary"
                >
                  {category}
                </span>
              ))}
            </div>
          )}

          <div className="mt-12">
            {services.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            ) : (
              <EmptyState
                eyebrow="Services Registry"
                title="Official Service Offerings Are Currently In Preparation"
                description="No service mandates have been published yet. Ceylon Wealth Capital (Pvt) Ltd. will list approved services here once formal corporate confirmation is complete. In the meantime, please contact us for general corporate enquiries."
                icon={Briefcase}
                primaryCta={{ label: "Contact Our Team", href: "/contact" }}
                secondaryCta={{
                  label: "Explore Our Approach",
                  href: "/our-approach",
                }}
              />
            )}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
