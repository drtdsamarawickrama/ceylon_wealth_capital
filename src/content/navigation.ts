import type { NavItem } from "@/types";
import { getPublishedServices } from "./services";

export function getMainNavigation(): NavItem[] {
  const approvedServices = getPublishedServices();

  const serviceChildren: NavItem[] = [
    { label: "Services Overview", href: "/services" },
    ...approvedServices.map((service) => ({
      label: service.title,
      href: `/services/${service.slug}`,
    })),
  ];

  return [
    { label: "Home", href: "/" },
    {
      label: "About Us",
      href: "/about",
      children: [
        { label: "About Us", href: "/about" },
        { label: "Our Vision", href: "/vision" },
        { label: "Our Mission", href: "/mission" },
        { label: "Our Values", href: "/our-values" },
      ],
    },
    {
      label: "Services",
      href: "/services",
      children: serviceChildren,
    },
    { label: "Contact Us", href: "/contact" },
  ];
}

export const footerNavigation = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Contact Us", href: "/contact" },
  ],
  companyLinks: [
    { label: "About Us", href: "/about" },
    { label: "Our Vision", href: "/vision" },
    { label: "Our Mission", href: "/mission" },
    { label: "Our Values", href: "/our-values" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
};
