import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col border border-grey-light bg-white-pure transition-all duration-500 ease-out hover:-translate-y-1 hover:border-gold-primary/60 hover:shadow-xl hover:shadow-navy-onyx/5">
      <Link
        href={`/services/${service.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-navy-onyx"
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-7">
        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-primary">
          {service.category}
        </span>
        <h3 className="mt-3 font-serif text-2xl font-medium text-navy-primary">
          <Link
            href={`/services/${service.slug}`}
            className="transition-colors hover:text-gold-primary"
          >
            {service.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-text-slate">
          {service.shortDescription}
        </p>
        <div className="mt-6 border-t border-grey-light pt-5">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-navy-primary transition-colors group-hover:text-gold-primary"
          >
            <span>View Details</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
