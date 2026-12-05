import Image from "next/image";
import { HomeHero } from "@/components/sections/HomeHero";
import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { companyContent } from "@/content/company";
import { getPublishedServices } from "@/content/services";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: companyContent.seo.defaultTitle,
  description: companyContent.seo.defaultDescription,
  path: "/",
});

const gallery = [
  { src: "/images/village/02_rice_paddy_landscape.jpg", alt: "Paddy fields at sunrise with palm trees and hills", cls: "col-span-2 row-span-2" },
  { src: "/images/village/04_rural_village.jpg", alt: "A village lane with a tiled-roof house and a white stupa beyond", cls: "" },
  { src: "/images/village/12_planting_seedling.jpg", alt: "Hands holding a young seedling in soil", cls: "" },
  { src: "/images/village/10_rural_reservoir_landscape.jpg", alt: "A village reservoir surrounded by forest and hills", cls: "col-span-2" },
  { src: "/images/village/13_sri_lanka_countryside.jpg", alt: "A red three-wheeler on a country road beside a Sri Lanka signboard", cls: "" },
  { src: "/images/village/11_community_farmers.jpg", alt: "Farmers working together in a vegetable plot", cls: "" },
];

export default function HomePage() {
  const services = getPublishedServices();

  return (
    <>
      <HomeHero />

      {/* About intro */}
      <section className="bg-white-pure py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <h2 className="font-display-section font-medium text-paddy-deep">
                {companyContent.homeIntro.heading}
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-text-slate sm:text-lg">
                {companyContent.homeIntro.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <div className="mt-9">
                <SecondaryButton href={companyContent.homeIntro.ctaHref} showArrow>
                  {companyContent.homeIntro.ctaLabel}
                </SecondaryButton>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paddy-deep">
                <Image src={companyContent.homeIntro.image} alt={companyContent.homeIntro.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Who we serve — road-sign selector */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <Reveal>
            <h2 className="font-display-section max-w-2xl font-medium text-paddy-deep">
              Which loan is right for you?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-text-slate sm:text-lg">
              Choose who you are, and see the service that fits. All services are subject to eligibility criteria and lending terms.
            </p>
          </Reveal>
          <div className="mt-12">
            <WhoWeServe />
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-white-pure py-20 sm:py-28">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h2 className="font-display-section max-w-xl font-medium text-paddy-deep">
                Our services
              </h2>
              <SecondaryButton href="/services" showArrow>
                See all services
              </SecondaryButton>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={(i % 3) * 0.06}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Branch network — four stops on one road */}
      <section className="relative overflow-hidden bg-paddy-deep py-20 text-white-pure sm:py-28">
        <Container>
          <Reveal>
            <h2 className="font-display-section max-w-xl font-medium">
              Four branches, close to the communities we serve.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white-pure/80 sm:text-lg">
              Our branch network helps us stay connected with local communities and makes it easier to reach our team.
            </p>
          </Reveal>
          <div className="relative mt-16">
            <svg
              aria-hidden="true"
              className="absolute left-0 top-[9px] hidden h-4 w-full lg:block"
              preserveAspectRatio="none"
              viewBox="0 0 100 2"
            >
              <line
                x1="0" y1="1" x2="100" y2="1"
                stroke="#D5BC8C" strokeWidth="2" strokeDasharray="8 8"
                vectorEffect="non-scaling-stroke"
                className="road-dash"
              />
            </svg>
            <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {companyContent.contactDetails.branches.map((b, i) => (
                <Reveal key={b.name} delay={i * 0.08}>
                  <li>
                    <span className="relative z-10 block h-5 w-5 rounded-full border-4 border-gold-champagne bg-paddy-deep" aria-hidden="true" />
                    <h3 className="mt-5 font-serif text-3xl">{b.name}</h3>
                    <p className="mt-1 text-lg text-gold-champagne">{b.si}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Core values */}
      <section className="bg-white-pure py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 className="font-display-section font-medium text-paddy-deep">Our core values</h2>
              <p className="mt-4 text-base leading-relaxed text-text-slate sm:text-lg">
                Your Financial Partner. Your Growth. Our Commitment.
              </p>
            </Reveal>
            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
              {companyContent.values.items.map((v, i) => (
                <Reveal key={v.id} delay={(i % 2) * 0.06} className="border-t-2 border-leaf/60 pt-4">
                  <dt className="font-serif text-2xl text-paddy-deep">{v.title}</dt>
                  <dd className="mt-2 text-base leading-relaxed text-text-slate">{v.description}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Rooted in the village — photo mosaic */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-4">
              <h2 className="font-display-section font-medium text-paddy-deep">
                Rooted where the rice grows.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-text-slate sm:text-lg">
                Paddy fields, tea hills, village lanes and reservoirs: this is the Sri Lanka
                we serve, from Badulla to Bandarawela.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8">
              <div className="grid auto-rows-[120px] grid-cols-4 gap-3 sm:auto-rows-[150px]">
                {gallery.map((g) => (
                  <div key={g.src} className={`relative overflow-hidden rounded-xl bg-paddy-deep ${g.cls}`}>
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-paddy-deep text-white-pure">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-5 py-20 sm:px-12 lg:px-16 xl:px-24">
            <h2 className="font-display-section font-medium">Your Financial Partner.</h2>
            <p className="mt-3 text-xl text-gold-champagne">Your Growth. Our Commitment.</p>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white-pure/85">
              Talk to our team about Auto Loans, Micro Loans or Daily Loans.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <PrimaryButton href="/contact" theme="dark">Apply Now</PrimaryButton>
              <SecondaryButton href="/about" theme="dark">About us</SecondaryButton>
            </div>
          </div>
          <div className="relative min-h-[320px]">
            <Image
              src="/images/village/06_farming_family.jpg"
              alt="A smiling Sri Lankan family standing together in a green field"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
