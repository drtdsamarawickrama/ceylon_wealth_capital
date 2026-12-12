export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface BrandPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  description: string;
}

export interface ValueItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ApproachPillar {
  id: string;
  number: string;
  title: string;
  description: string;
  principle: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string[];
  category: string;
  image: string;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
  highlights?: string[];
  /** Optional wide promotional banner (1600x600) shown on the service page and home carousel. */
  banner?: string;
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  image: string;
  author: string;
  publishedDate: string;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
  readTime?: string;
}

export interface LegalSection {
  number: string;
  title: string;
  paragraphs: string[];
}

export interface LegalDocument {
  title: string;
  subtitle: string;
  lastUpdated: string;
  reviewNotice: string;
  seoTitle: string;
  seoDescription: string;
  sections: LegalSection[];
}

export interface SocialLink {
  platform: "LinkedIn" | "X" | "Facebook" | "Instagram" | "YouTube";
  url: string;
}
