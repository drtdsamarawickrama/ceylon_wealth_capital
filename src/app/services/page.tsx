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
    "Auto Loans, Micro Loans and Daily Loans from Ceylon Wealth Capital (Pvt) Ltd.",
  path: "/services",
});

export default function ServicesPage() {
  const services = getPublishedServices();
  const categories = Array.from(new Set(services.map((s) => s.category)));

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Our Main Services"
        description="Auto Loans, Micro Loans and Daily Loans, designed to respond to different customer requirements."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-white-pure py-12 sm:py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="How we can help"
            description="All services are subject to applicable eligibility criteria and lending terms."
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
                  label: "About Us",
                  href: "/about",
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
