import type { SocialLink, ValueItem } from "@/types";

export const companyContent = {
  name: "Ceylon Wealth Capital (Pvt) Ltd.",
  shortName: "Ceylon Wealth Capital",
  tagline: "Financial Solutions. Brighter Futures.",
  logoPath: "/images/cwc-logo.png",

  hero: {
    eyebrow: "Ceylon Wealth Capital (Pvt) Ltd.",
    headline: "Financial Solutions. Brighter Futures.",
    supportingText:
      "A Sri Lankan financial services company offering Auto Loans, Micro Loans and Daily Loans to individuals, entrepreneurs and small business owners, through four branches.",
    primaryCta: { label: "Apply Now", href: "/contact" },
    secondaryCta: { label: "Explore Our Services", href: "/services" },
    image: "/images/village/01_hero_sri_lankan_farming_family.jpg",
    imageAlt: "A Sri Lankan farming family tending young rice in a green paddy field",
    // Hero slideshow. To use new high-resolution photos, drop them into
    // public/images/hero/ (2560x1440 JPG) and list them here.
    slides: [
      {
        src: "/images/village/01_hero_sri_lankan_farming_family.jpg",
        alt: "A Sri Lankan farming family tending young rice in a green paddy field",
        position: "70% center",
      },
      {
        src: "/images/village/02_rice_paddy_landscape.jpg",
        alt: "Green paddy fields at sunrise with palm trees and misty hills",
        position: "center",
      },
      {
        src: "/images/village/05_tea_plantation_worker.jpg",
        alt: "A woman plucking tea leaves on a hillside plantation",
        position: "75% center",
      },
      {
        src: "/images/village/10_rural_reservoir_landscape.jpg",
        alt: "A village reservoir surrounded by forest and hills",
        position: "center",
      },
    ],
  },

  homeIntro: {
    eyebrow: "About Us",
    heading: "Empowering Lives Through Financial Opportunities",
    paragraphs: [
      "Ceylon Wealth Capital (Pvt) Ltd. is a Sri Lankan financial services company focused on providing financial solutions to individuals, entrepreneurs and small business owners.",
      "We understand that access to finance can play an important role in meeting personal needs, supporting business activities and improving livelihoods.",
    ],
    ctaLabel: "About Our Company",
    ctaHref: "/about",
    image: "/images/village/02_rice_paddy_landscape.jpg",
    imageAlt: "Green paddy fields at sunrise with palm trees and misty hills",
  },

  vision: {
    eyebrow: "Our Vision",
    heading: "Our Vision",
    intro: "Where we want to be, and who we want to serve.",
    statementLabel: "Ceylon Wealth Capital (Pvt) Ltd.",
    statement:
      "To become a trusted financial services provider in Sri Lanka by making financial solutions accessible and contributing positively to the progress of individuals, businesses and communities.",
    supportingTitle: "Accessible Finance, Shared Progress",
    supportingParagraphs: [
      "We want financial solutions to be within reach of the communities we serve, not distant or difficult to understand.",
      "Our aim is to contribute positively to the progress of individuals, businesses and communities across Sri Lanka.",
    ],
    image: "/images/village/10_rural_reservoir_landscape.jpg",
    imageAlt: "A village reservoir surrounded by forest and hills",
  },

  mission: {
    eyebrow: "Our Mission",
    heading: "Our Mission",
    intro: "How we work with every customer.",
    statementLabel: "Ceylon Wealth Capital (Pvt) Ltd.",
    statement:
      "To provide customer-focused financial services through responsible lending practices, clear communication and strong customer relationships, helping individuals and businesses work towards their financial goals.",
    purposeTitle: "Care, Clarity and Responsibility",
    purposeParagraphs: [
      "We believe financial services should be delivered with care, clarity and responsibility.",
      "Our aim is to build lasting customer relationships and support people as they work towards their financial goals.",
    ],
  },

  values: {
    eyebrow: "Our Core Values",
    heading: "Our Core Values",
    intro: "Five commitments that guide how we serve our customers.",
    draftNote: "Your Financial Partner. Your Growth. Our Commitment.",
    items: [
      {
        id: "trust",
        number: "01",
        title: "Trust",
        subtitle: "Lasting relationships",
        description: "Building positive and lasting relationships with our customers.",
      },
      {
        id: "transparency",
        number: "02",
        title: "Transparency",
        subtitle: "Clear communication",
        description: "Communicating financial terms and service information clearly.",
      },
      {
        id: "accessibility",
        number: "03",
        title: "Accessibility",
        subtitle: "Within reach",
        description: "Making our services reachable to the communities we serve.",
      },
      {
        id: "responsibility",
        number: "04",
        title: "Responsibility",
        subtitle: "Informed decisions",
        description: "Encouraging informed decisions and responsible lending practices.",
      },
      {
        id: "commitment",
        number: "05",
        title: "Commitment",
        subtitle: "Beside our customers",
        description: "Working consistently to support our customers' financial journeys.",
      },
    ] satisfies ValueItem[],
  },

  about: {
    eyebrow: "About Us",
    heading: "Empowering Lives Through Financial Opportunities",
    intro: "Financial Solutions. Brighter Futures.",
    whoWeAreTitle: "Who We Are",
    whoWeAreParagraphs: [
      "Ceylon Wealth Capital (Pvt) Ltd. is a Sri Lankan financial services company focused on providing financial solutions to individuals, entrepreneurs and small business owners.",
      "We understand that access to finance can play an important role in meeting personal needs, supporting business activities and improving livelihoods. With this in mind, we offer lending services designed to respond to different customer requirements.",
      "Our main services include Auto Loans, Micro Loans and Daily Loans, subject to applicable eligibility criteria and lending terms.",
    ],
    philosophyTitle: "Our Branch Network",
    philosophyParagraphs: [
      "We serve customers through four branches located in Badulla, Welimada, Nuwara Eliya and Bandarawela.",
      "Our branch network helps us stay connected with local communities and makes it easier for customers in these areas to reach our team.",
    ],
    commitmentTitle: "Our Commitment",
    commitmentParagraphs: [
      "We believe financial services should be delivered with care, clarity and responsibility. Our aim is to build lasting customer relationships and support people as they work towards their financial goals.",
    ],
  },

  contactCta: {
    eyebrow: "Connect With Us",
    heading: "Your Financial Partner.",
    supportingText: "Your Growth. Our Commitment.",
    ctaLabel: "Get in Touch",
    ctaHref: "/contact",
  },

  contactDetails: {
    // Add when available.
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
    officeHours: null as string | null,
    mapEmbedUrl: null as string | null,
    socialLinks: [] as SocialLink[],
    branches: [
      { name: "Badulla", si: "බදුල්ල" },
      { name: "Welimada", si: "වැලිමඩ" },
      { name: "Nuwara Eliya", si: "නුවරඑළිය" },
      { name: "Bandarawela", si: "බණ්ඩාරවෙල" },
    ],
  },

  footer: {
    description:
      "Ceylon Wealth Capital (Pvt) Ltd. — Financial Solutions. Brighter Futures. Auto Loans, Micro Loans and Daily Loans through our branches in Badulla, Welimada, Nuwara Eliya and Bandarawela.",
  },

  seo: {
    defaultTitle: "Ceylon Wealth Capital (Pvt) Ltd. — Financial Solutions. Brighter Futures.",
    titleTemplate: "%s | Ceylon Wealth Capital (Pvt) Ltd.",
    defaultDescription:
      "Auto Loans, Micro Loans and Daily Loans from Ceylon Wealth Capital (Pvt) Ltd., with branches in Badulla, Welimada, Nuwara Eliya and Bandarawela.",
  },
} as const;
