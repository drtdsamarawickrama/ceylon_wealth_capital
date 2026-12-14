import Image from "next/image";
import { Eye, Handshake, MapPin, Scale, ShieldCheck, type LucideIcon } from "lucide-react";
import { HomeHero } from "@/components/sections/HomeHero";
import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { BranchRoad } from "@/components/sections/BranchRoad";
import { BannerCarousel } from "@/components/sections/BannerCarousel";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { companyContent } from "@/content/company";
import { siteImages } from "@/content/images";
import { getPublishedServices } from "@/content/services";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: companyContent.seo.defaultTitle,
  description: companyContent.seo.defaultDescription,
  path: "/",
});

const valueIcons: Record<string, LucideIcon> = {
  trust: ShieldCheck,
  transparency: Eye,
  accessibility: MapPin,
  responsibility: Scale,
  commitment: Handshake,
};

const ticker = [
  "Auto Loans",
  "Micro Loans",
  "Daily Loans",
  "Badulla",
  "Welimada",
  "Nuwara Eliya",
  "Bandarawela",
];

export default function HomePage() {
  const services = getPublishedServices();
  const { homeIntro, contactDetails, values } = companyContent;

  return (
    <>
      <HomeHero />
      <Marquee items={ticker} />

      {/* About intro — arch photo with floating inset */}
      <section className="overflow-hidden bg-white-pure py-12 sm:py-14 lg:py-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <h2 className="font-display-section font-medium text-paddy-deep">
                {homeIntro.heading}
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-text-slate sm:text-lg">
                {homeIntro.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <div className="mt-9">
                <SecondaryButton href={homeIntro.ctaHref} showArrow>
                  {homeIntro.ctaLabel}
                </SecondaryButton>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative mx-auto w-full max-w-md pb-8 pl-4 sm:max-w-lg sm:pb-10 sm:pl-6 lg:max-w-none lg:pl-12">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-6 h-full w-[88%] rounded-t-[999px] border-2 border-gold-champagne"
                />
                <div className="relative aspect-[4/5] w-[88%] overflow-hidden rounded-t-[999px] bg-paddy-deep shadow-xl shadow-paddy-deep/20 sm:aspect-[5/6]">
                  <Image
                    src={siteImages.homeAbout.src}
                    alt={siteImages.homeAbout.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="floaty absolute bottom-0 left-0 aspect-[4/3] w-[48%] overflow-hidden rounded-2xl border-4 border-white-pure bg-paddy-deep shadow-xl">
                  <Image
                    src={siteImages.homeAboutInset.src}
                    alt={siteImages.homeAboutInset.alt}
                    fill
                    sizes="(min-width: 1024px) 20vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Who we serve — road-sign selector */}
      <section className="bg-paper py-12 sm:py-14 lg:py-16">
        <Container>
          <WhoWeServe
            title="Which loan is right for you?"
            subtitle="Choose who you are, and see the service that fits. All services are subject to eligibility criteria and lending terms."
          />
        </Container>
      </section>

      {/* Services */}
      <section className="bg-white-pure py-12 sm:py-14 lg:py-16">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h2 className="font-display-section max-w-xl font-medium text-paddy-deep">Our services</h2>
              <SecondaryButton href="/services" showArrow>
                See all services
              </SecondaryButton>
            </div>
          </Reveal>
          <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-8">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={(i % 3) * 0.08} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Offers carousel */}
      <section className="bg-paper pb-6 pt-12 sm:pb-8 sm:pt-14 lg:pb-10 lg:pt-16">
        <Container>
          <Reveal className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-display-section font-medium text-paddy-deep">Apply today</h2>
            <p className="text-base text-text-slate sm:text-lg">
              Daily, Micro and Auto Loans, one conversation away.
            </p>
          </Reveal>
          <BannerCarousel
            slides={services
              .filter((x) => x.banner)
              .map((x) => ({
                src: x.banner as string,
                alt: `${x.title} — learn more`,
                href: `/services/${x.slug}`,
              }))}
          />
        </Container>
      </section>

      <div className="bg-paper">
        <WaveDivider className="text-paddy-deep" />
      </div>

      {/* Branch network — a tuk-tuk drives the road between four stops */}
      <section className="relative overflow-hidden bg-paddy-deep pb-6 pt-2 text-white-pure lg:pb-10">
        <Container>
          <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2 className="font-display-section font-medium lg:col-span-7">
              Four branches, close to the communities we serve.
            </h2>
            <p className="text-base leading-relaxed text-white-pure/80 sm:text-lg lg:col-span-5">
              Our branch network helps us stay connected with local communities and makes it easier to reach our team.
            </p>
          </Reveal>
          <BranchRoad branches={[...contactDetails.branches]} />
        </Container>
      </section>

      <div className="bg-white-pure">
        <WaveDivider flip className="text-paddy-deep" />
      </div>

      {/* Core values */}
      <section className="bg-white-pure pb-12 pt-6 sm:pb-14 lg:pb-16">
        <Container>
          <Reveal className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
            <h2 className="font-display-section font-medium text-paddy-deep">Our core values</h2>
            <p className="text-base text-text-slate sm:text-lg">
              Your Financial Partner. Your Growth. Our Commitment.
            </p>
          </Reveal>
          <dl className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:mt-10 lg:grid-cols-5">
            {values.items.map((v, i) => {
              const Icon = valueIcons[v.id] ?? ShieldCheck;
              return (
                <Reveal key={v.id} delay={(i % 5) * 0.07} className={`h-full ${i === values.items.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}>
                  <div className="group flex h-full flex-col rounded-2xl border border-paddy/15 bg-paper p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-primary/60 hover:shadow-lg hover:shadow-paddy-deep/10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paddy text-white-pure transition-all duration-300 group-hover:rotate-[360deg] group-hover:bg-gold-primary">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <dt className="mt-4 font-serif text-lg text-paddy-deep sm:mt-5 sm:text-2xl">{v.title}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-text-slate sm:text-base">{v.description}</dd>
                  </div>
                </Reveal>
              );
            })}
          </dl>
        </Container>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-paddy-deep text-white-pure">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-5 py-14 sm:px-12 lg:px-16 lg:py-16 xl:px-24">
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
          <div className="relative min-h-[260px] overflow-hidden">
            <Image
              src={siteImages.ctaFamily.src}
              alt={siteImages.ctaFamily.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-[2500ms] ease-out hover:scale-105"
            />
          </div>
        </div>
      </section>
    </>
  );
}
