import type { ServiceItem } from "@/types";

/**
 * Central approved services registry for Ceylon Wealth Capital (Pvt) Ltd.
 *
 * IMPORTANT:
 * Only add services here once they have been officially approved and verified
 * by the company, and set `published: true`.
 * Never publish fictional or unverified financial products or regulated services.
 */
/** Services as provided by Ceylon Wealth Capital (Pvt) Ltd. */
export const servicesData: ServiceItem[] = [
  {
    id: "auto-loans",
    slug: "auto-loans",
    title: "Auto Loans",
    shortDescription:
      "Financial solutions intended to help customers meet their vehicle financing requirements and take steps towards vehicle ownership.",
    fullDescription: [
      "Auto Loans are intended to help customers meet their vehicle financing requirements and take steps towards vehicle ownership.",
      "Availability is subject to applicable eligibility criteria and lending terms.",
    ],
    category: "Auto",
    image: "/images/services/auto-loans-keys.jpg",
    banner: "/images/banners/auto-loan.jpg",
    published: true,
    seoTitle: "Auto Loans",
    seoDescription:
      "Financial solutions intended to help customers meet their vehicle financing requirements and take steps towards vehicle ownership.",
    highlights: ["Vehicle financing", "Steps towards vehicle ownership", "Subject to eligibility criteria and lending terms"],
  },
  {
    id: "micro-loans",
    slug: "micro-loans",
    title: "Micro Loans",
    shortDescription:
      "Financing options for individuals, self-employed people and small business owners who need support for personal or business-related requirements.",
    fullDescription: [
      "Micro Loans are financing options designed for individuals, self-employed people and small business owners who need support for personal or business-related requirements.",
      "Availability is subject to applicable eligibility criteria and lending terms.",
    ],
    category: "Micro",
    image: "/images/village/07_local_small_business.jpg",
    banner: "/images/banners/micro-loan.jpg",
    published: true,
    seoTitle: "Micro Loans",
    seoDescription:
      "Financing options for individuals, self-employed people and small business owners who need support for personal or business-related requirements.",
    highlights: ["Individuals and self-employed people", "Small business owners", "Personal or business-related requirements"],
  },
  {
    id: "daily-loans",
    slug: "daily-loans",
    title: "Daily Loans",
    shortDescription:
      "Loan options intended to address customers' short-term financial requirements, subject to the company's lending terms and repayment conditions.",
    fullDescription: [
      "Daily Loans are loan options intended to address customers' short-term financial requirements.",
      "They are subject to the company's lending terms and repayment conditions, which our team will explain to you.",
    ],
    category: "Daily",
    image: "/images/village/11_community_farmers.jpg",
    banner: "/images/banners/daily-loan.jpg",
    published: true,
    seoTitle: "Daily Loans",
    seoDescription:
      "Loan options intended to address customers' short-term financial requirements, subject to the company's lending terms and repayment conditions.",
    highlights: ["Short-term financial requirements", "Lending terms and repayment conditions explained by our team"],
  },
]

export function getPublishedServices(): ServiceItem[] {
  return servicesData.filter((service) => service.published);
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug && service.published);
}

export function getRelatedServices(
  currentSlug: string,
  limit = 3
): ServiceItem[] {
  return getPublishedServices()
    .filter((service) => service.slug !== currentSlug)
    .slice(0, limit);
}
