import type { ApproachPillar, BrandPillar, SocialLink, ValueItem } from "@/types";

export const companyContent = {
  name: "Ceylon Wealth Capital (Pvt) Ltd.",
  shortName: "Ceylon Wealth Capital",
  tagline: "A More Considered Perspective on Wealth and Capital.",
  logoPath: "/images/cwc-logo.png",

  hero: {
    eyebrow: "Ceylon Wealth Capital (Pvt) Ltd.",
    headline: "A More Considered Perspective on Wealth and Capital.",
    supportingText:
      "Discover Ceylon Wealth Capital — a corporate identity built around clarity, confidence and a forward-looking perspective.",
    primaryCta: {
      label: "Explore Our Company",
      href: "/about",
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/contact",
    },
    image: "/images/hero/hero-architecture.png",
    imageAlt:
      "Contemporary architectural facade illuminated at dusk in deep navy and warm gold tones",
  },

  homeIntro: {
    eyebrow: "Our Institution",
    heading: "Principled Thinking for a Deliberate Future.",
    paragraphs: [
      "Ceylon Wealth Capital (Pvt) Ltd. is structured around a disciplined, long-horizon corporate philosophy. Every aspect of our identity reflects steadiness of purpose, thoughtful stewardship, and an unwavering commitment to clarity.",
      "We believe that enduring corporate relationships begin with transparency, measured judgment, and a clear understanding of long-term objectives.",
    ],
    ctaLabel: "About Our Company",
    ctaHref: "/about",
    image: "/images/about/corporate-interior.png",
    imageAlt:
      "Minimalist executive corporate interior with warm natural light and refined architectural proportions",
  },

  brandPhilosophy: {
    eyebrow: "Brand Philosophy",
    heading: "Built on a Clearer Perspective.",
    intro:
      "Our corporate positioning rests on three foundational themes that guide how we think, communicate, and engage with the future.",
    draftNote: "Conceptual brand positioning — subject to formal corporate approval.",
    pillars: [
      {
        id: "clarity",
        number: "01",
        title: "Clarity",
        summary: "Precision in communication and purpose.",
        description:
          "Complex environments demand straightforward thinking. We prioritise clear, structured dialogue over unnecessary complexity so that every conversation begins on solid ground.",
      },
      {
        id: "confidence",
        number: "02",
        title: "Confidence",
        summary: "Grounded in discipline and composure.",
        description:
          "True confidence is quiet and deliberate. It emerges from preparation, consistency, and a steady approach that remains composed across changing conditions.",
      },
      {
        id: "long-term-perspective",
        number: "03",
        title: "Long-Term Perspective",
        summary: "Measured horizons over short-term noise.",
        description:
          "We orient our corporate outlook around enduring value and multi-year thinking, valuing substance and continuity above fleeting trends.",
      },
    ] satisfies BrandPillar[],
  },

  approachPreview: {
    eyebrow: "Our Approach",
    heading: "Deliberate by Design. Forward-Looking by Nature.",
    description:
      "Our methodology centres on careful listening, structured analysis, and thoughtful execution—ensuring every engagement is grounded in context and long-term alignment.",
    ctaLabel: "Discover Our Approach",
    ctaHref: "/our-approach",
    image: "/images/company/approach-sculpture.png",
    imageAlt:
      "Modern architectural atrium with limestone columns and a sweeping staircase",
  },

  whyCwc: {
    eyebrow: "Why Ceylon Wealth Capital",
    heading: "Defined by Restraint, Discipline, and Integrity.",
    intro:
      "In a landscape often crowded by noise, Ceylon Wealth Capital chooses a quieter, more deliberate standard of corporate presence.",
    points: [
      {
        title: "Measured Corporate Governance",
        description:
          "A foundational respect for accountability, clear documentation, and responsible institutional conduct.",
      },
      {
        title: "Independent Perspective",
        description:
          "Unencumbered by short-term rhetoric, our focus remains firmly on thoughtful, objective evaluation.",
      },
      {
        title: "Enduring Identity",
        description:
          "Rooted in Sri Lankan heritage and international standards of corporate presentation, built for longevity.",
      },
      {
        title: "Transparent Engagement",
        description:
          "Open, direct communication without overstated promises or unsupported claims.",
      },
    ],
  },

  vision: {
    eyebrow: "Our Vision",
    heading: "Our Vision",
    intro:
      "A clear, forward-looking aspiration that defines the standard we strive to embody.",
    statementLabel: "Draft Vision Statement — Pending Formal Approval",
    statement:
      "To stand as a respected, forward-looking corporate institution recognised for clarity of thought, principled conduct, and an enduring long-term perspective.",
    supportingTitle: "Looking Beyond the Immediate Horizon",
    supportingParagraphs: [
      "A meaningful vision does not rely on grand proclamations. Instead, it establishes a quiet compass—guiding decisions, shaping culture, and defining how an organisation carries itself over time.",
      "This draft vision statement reflects our foundational intent as Ceylon Wealth Capital (Pvt) Ltd. formalises its institutional roadmap and approved corporate mandate.",
    ],
    image: "/images/company/vision-horizon.png",
    imageAlt:
      "Minimalist stone terrace overlooking a calm deep navy ocean horizon at golden hour",
  },

  mission: {
    eyebrow: "Our Mission",
    heading: "Our Mission",
    intro:
      "Our purpose is anchored in thoughtful execution, disciplined standards, and clear corporate stewardship.",
    statementLabel: "Draft Mission Statement — Pending Formal Approval",
    statement:
      "To build an institution defined by integrity, disciplined thinking, and transparent communication—fostering trust through consistent standards and a considered perspective.",
    purposeTitle: "Purpose in Practice",
    purposeParagraphs: [
      "While formal operational mandates are published only upon full corporate verification, our guiding mission remains clear: to uphold high standards of professionalism in every interaction.",
      "We believe that how an organisation operates—its candour, preparation, and respect for those it engages—matters just as much as what it sets out to achieve.",
    ],
  },

  values: {
    eyebrow: "Our Values",
    heading: "Principles That Anchor Our Identity",
    intro:
      "The following conceptual value themes represent our proposed corporate ethos and remain editable pending formal board adoption.",
    draftNote: "Conceptual value themes — subject to formal corporate approval.",
    items: [
      {
        id: "integrity",
        number: "01",
        title: "Integrity",
        subtitle: "Unwavering ethical alignment",
        description:
          "Acting with honesty and consistency in both public representation and private deliberation, never compromising standards for convenience.",
      },
      {
        id: "transparency",
        number: "02",
        title: "Transparency",
        subtitle: "Clarity without ambiguity",
        description:
          "Communicating openly, accurately, and without overstated claims—ensuring expectations remain grounded in verified reality.",
      },
      {
        id: "responsibility",
        number: "03",
        title: "Responsibility",
        subtitle: "Accountable stewardship",
        description:
          "Recognising the weight of institutional trust and approaching every commitment with care, diligence, and accountability.",
      },
      {
        id: "professionalism",
        number: "04",
        title: "Professionalism",
        subtitle: "International standards of conduct",
        description:
          "Maintaining composure, precision, and respect across every touchpoint, reflecting the calibre of a modern corporate institution.",
      },
      {
        id: "long-term-perspective",
        number: "05",
        title: "Long-Term Perspective",
        subtitle: "Patience and continuity",
        description:
          "Evaluating decisions through a multi-year lens, favouring sustainable foundations over short-term expediency.",
      },
    ] satisfies ValueItem[],
  },

  approach: {
    eyebrow: "Our Approach",
    heading: "A Disciplined Framework for Thoughtful Engagement",
    intro:
      "Our approach is built around restraint, structured inquiry, and respect for context. Rather than rushing to conclusions, we prioritise understanding before action.",
    pillars: [
      {
        id: "listen-and-contextualise",
        number: "01",
        title: "Listen & Contextualise",
        principle: "Understanding precedes action",
        description:
          "Every meaningful corporate conversation starts with careful listening—establishing context, objectives, and constraints before proposing a path forward.",
      },
      {
        id: "structured-evaluation",
        number: "02",
        title: "Structured Evaluation",
        principle: "Rigour over assumption",
        description:
          "We favour methodical analysis and clear frameworks over guesswork, examining both immediate considerations and longer-term implications.",
      },
      {
        id: "measured-execution",
        number: "03",
        title: "Measured Execution",
        principle: "Consistency at every step",
        description:
          "Execution is guided by discipline, transparent documentation, and clear communication—ensuring alignment throughout the engagement.",
      },
      {
        id: "continuity-and-review",
        number: "04",
        title: "Continuity & Review",
        principle: "Stewardship beyond day one",
        description:
          "Perspective evolves as circumstances change. We value ongoing dialogue and periodic reflection to keep long-term priorities in focus.",
      },
    ] satisfies ApproachPillar[],
  },

  about: {
    eyebrow: "About Us",
    heading: "Ceylon Wealth Capital (Pvt) Ltd.",
    intro:
      "An international-standard corporate presence shaped by clarity, composure, and a long-term perspective.",
    whoWeAreTitle: "Who We Are",
    whoWeAreParagraphs: [
      "Ceylon Wealth Capital (Pvt) Ltd. is a corporate entity establishing its digital and institutional presence around a refined, principled identity. Our emblem—combining a deep navy shield-like C, a golden lion, and rising architectural lines—reflects heritage, strength, and forward momentum.",
      "Official corporate milestones, leadership profiles, and approved service mandates will be published here as they are formally verified and released by the company.",
    ],
    philosophyTitle: "Our Corporate Philosophy",
    philosophyParagraphs: [
      "We believe that credibility is earned through restraint and precision. Rather than making broad, unverified assertions, we present our corporate identity clearly and transparently.",
      "Every element of our communication is designed to respect the intelligence of our audience—offering clarity of structure, calm visual authority, and honest representation.",
    ],
    commitmentTitle: "Our Commitment",
    commitmentParagraphs: [
      "We are committed to maintaining a high standard of corporate communication, safeguarding visitor privacy, and publishing only verified, approved information regarding our activities and offerings.",
    ],
  },

  contactCta: {
    eyebrow: "Connect With Us",
    heading: "Let's Start a Conversation.",
    supportingText:
      "Connect with Ceylon Wealth Capital (Pvt) Ltd. for corporate enquiries and official correspondence.",
    ctaLabel: "Get in Touch",
    ctaHref: "/contact",
  },

  contactDetails: {
    // Populate only when officially verified by the company.
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
    officeHours: null as string | null,
    mapEmbedUrl: null as string | null,
    socialLinks: [] as SocialLink[],
  },

  footer: {
    description:
      "Ceylon Wealth Capital (Pvt) Ltd. — A corporate identity built around clarity, confidence, and a forward-looking perspective.",
  },

  seo: {
    defaultTitle: "Ceylon Wealth Capital (Pvt) Ltd.",
    titleTemplate: "%s | Ceylon Wealth Capital (Pvt) Ltd.",
    defaultDescription:
      "Ceylon Wealth Capital (Pvt) Ltd. — A corporate identity built around clarity, confidence, and a forward-looking perspective.",
  },
} as const;
