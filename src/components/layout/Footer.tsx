import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { companyContent } from "@/content/company";
import { footerNavigation } from "@/content/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { socialLinks } = companyContent.contactDetails;

  return (
    <footer className="border-t border-gold-primary/30 bg-navy-onyx text-white-pure">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center border border-gold-primary/20 bg-white-pure px-4 py-2.5"
            >
              <Image
                src={companyContent.logoPath}
                alt={companyContent.name}
                width={170}
                height={56}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-gold-soft/75">
              {companyContent.footer.description}
            </p>
            <p className="mt-5 text-sm text-gold-champagne">
              {companyContent.contactDetails.branches.map((b) => b.name).join(" · ")}
            </p>
            {socialLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium uppercase tracking-[0.16em] text-gold-champagne transition-colors hover:text-white-pure"
                  >
                    {social.platform}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-gold-champagne">
                Navigation
              </h3>
              <ul className="mt-5 space-y-3">
                {footerNavigation.quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gold-soft/80 transition-colors hover:text-white-pure"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-gold-champagne">
                Company
              </h3>
              <ul className="mt-5 space-y-3">
                {footerNavigation.companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gold-soft/80 transition-colors hover:text-white-pure"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-gold-champagne">
                Legal &amp; Notices
              </h3>
              <ul className="mt-5 space-y-3">
                {footerNavigation.legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gold-soft/80 transition-colors hover:text-white-pure"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white-pure/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs tracking-wide text-gold-soft/65">
            &copy; {currentYear} {companyContent.name} All rights reserved.
          </p>
          <p className="text-xs tracking-wide text-gold-soft/50">
            Corporate Information &amp; Enquiries
          </p>
        </div>
      </Container>
    </footer>
  );
}
