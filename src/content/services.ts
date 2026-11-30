import type { ServiceItem } from "@/types";

/**
 * Central approved services registry for Ceylon Wealth Capital (Pvt) Ltd.
 *
 * IMPORTANT:
 * Only add services here once they have been officially approved and verified
 * by the company, and set `published: true`.
 * Never publish fictional or unverified financial products or regulated services.
 */
export const servicesData: ServiceItem[] = [];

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
