import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { TextLinkButton } from "@/components/ui/Buttons";
import { companyContent } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Connect with Ceylon Wealth Capital (Pvt) Ltd. Submit an enquiry or review official corporate contact information.",
  path: "/contact",
});

export default function ContactPage() {
  const { contactDetails } = companyContent;
  const hasVerifiedContact = Boolean(
    contactDetails.email ||
      contactDetails.phone ||
      contactDetails.address ||
      contactDetails.officeHours
  );

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Start a Conversation."
        description="Connect with Ceylon Wealth Capital (Pvt) Ltd. for corporate enquiries and official correspondence."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        backgroundImage="/images/hero/hero-architecture.png"
      />

      {/* Dark & Light Split Composition */}
      <section className="bg-ivory py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 5 Columns — Deep Onyx Navy Corporate Panel */}
            <div className="flex flex-col justify-between border border-gold-primary/25 bg-navy-onyx p-8 text-white-pure sm:p-12 lg:col-span-5">
              <div>
                <div className="inline-block">
                  <Image
                    src={companyContent.logoPath}
                    alt={companyContent.name}
                    width={230}
                    height={56}
                    className="h-12 w-auto object-contain sm:h-14"
                  />
                </div>

                <h2 className="mt-8 font-serif text-2xl font-medium text-white-pure sm:text-3xl">
                  {companyContent.name}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-gold-soft/80 sm:text-base">
                  We welcome considered corporate enquiries. Please use the form to direct your correspondence to our team.
                </p>

                <div className="mt-10 border-t border-white-pure/10 pt-8">
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold-champagne">
                    Direct Contact Details
                  </p>

                  {hasVerifiedContact ? (
                    <dl className="mt-6 space-y-5 text-sm">
                      {contactDetails.email && (
                        <div className="flex items-start gap-3.5">
                          <Mail
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-champagne"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="text-xs uppercase tracking-wider text-gold-soft/60">
                              Email
                            </dt>
                            <dd className="mt-1 font-medium text-white-pure">
                              <a
                                href={`mailto:${contactDetails.email}`}
                                className="hover:text-gold-champagne"
                              >
                                {contactDetails.email}
                              </a>
                            </dd>
                          </div>
                        </div>
                      )}

                      {contactDetails.phone && (
                        <div className="flex items-start gap-3.5">
                          <Phone
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-champagne"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="text-xs uppercase tracking-wider text-gold-soft/60">
                              Telephone
                            </dt>
                            <dd className="mt-1 font-medium text-white-pure">
                              {contactDetails.phone}
                            </dd>
                          </div>
                        </div>
                      )}

                      {contactDetails.address && (
                        <div className="flex items-start gap-3.5">
                          <MapPin
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-champagne"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="text-xs uppercase tracking-wider text-gold-soft/60">
                              Registered Office
                            </dt>
                            <dd className="mt-1 text-gold-soft/85">
                              {contactDetails.address}
                            </dd>
                          </div>
                        </div>
                      )}

                      {contactDetails.officeHours && (
                        <div className="flex items-start gap-3.5">
                          <Clock
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-champagne"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="text-xs uppercase tracking-wider text-gold-soft/60">
                              Office Hours
                            </dt>
                            <dd className="mt-1 text-gold-soft/85">
                              {contactDetails.officeHours}
                            </dd>
                          </div>
                        </div>
                      )}
                    </dl>
                  ) : (
                    <div className="mt-4">
                      <p className="text-sm text-gold-soft/75">Visit us at one of our branches:</p>
                      <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-white-pure">
                        {contactDetails.branches.map((b) => (
                          <li key={b.name}>{b.name} <span className="text-gold-soft/70">· {b.si}</span></li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {contactDetails.socialLinks.length > 0 && (
                    <div className="mt-8 border-t border-white-pure/10 pt-6">
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-soft/65">
                        Official Channels
                      </p>
                      <div className="mt-3 flex flex-wrap gap-5">
                        {contactDetails.socialLinks.map((social) => (
                          <a
                            key={social.platform}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-gold-champagne transition-colors hover:text-white-pure"
                          >
                            {social.platform}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-10 border-t border-white-pure/10 pt-6">
                <TextLinkButton href="/about" theme="dark">
                  Explore Corporate Profile
                </TextLinkButton>
              </div>
            </div>

            {/* Right 7 Columns — Pure White Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />

              {contactDetails.address && contactDetails.mapEmbedUrl && (
                <div className="mt-8 overflow-hidden border border-grey-light bg-white-pure p-2">
                  <iframe
                    title="Office Location Map"
                    src={contactDetails.mapEmbedUrl}
                    loading="lazy"
                    className="h-64 w-full border-0"
                  />
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
