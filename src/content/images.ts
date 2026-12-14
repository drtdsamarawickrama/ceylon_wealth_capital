/**
 * Central list of every photo used outside the hero slideshow and the service pages.
 * To replace a photo: save the new file in /public/images/ (same folder as shown) and change the
 * `src` below. Recommended size is in the comment. Hero slides live in company.ts,
 * service images and banners live in services.ts.
 */
export const siteImages = {
  /** Home: tall arch photo beside "Empowering Lives…" — portrait, min 1200 x 1500 */
  homeAbout: {
    src: "/images/village/g_home_about.jpg",
    alt: "A Sri Lankan family standing together in front of their village home",
  },
  /** Home: small floating photo over the arch — landscape, min 1000 x 750 */
  homeAboutInset: {
    src: "/images/village/g_aerial_village.jpg",
    alt: "Green paddy fields and village houses with a white stupa in the distance",
  },
  /** Home: closing call-to-action photo — landscape, min 1400 x 1000 */
  ctaFamily: {
    src: "/images/village/g_family_porch.jpg",
    alt: "A Sri Lankan family sitting together on the veranda of their home",
  },
  /** Home "Which loan is right for you?" — landscape, min 1400 x 1000 each */
  serveSelfEmployed: {
    src: "/images/village/g_carpenters.jpg",
    alt: "Two carpenters working together in an open village workshop",
  },
  serveSmallBusiness: {
    src: "/images/village/g_shop_couple.jpg",
    alt: "A couple standing proudly beside their small village shop",
  },
  serveEntrepreneur: {
    src: "/images/village/g_fruit_stall.jpg",
    alt: "A smiling woman selling fresh fruit and vegetables at her roadside stall",
  },
  serveVehicle: {
    src: "/images/services/auto-loans-keys.jpg",
    alt: "A car key being handed over with a handshake in front of a car",
  },
  /** Vision page — landscape, min 1400 x 1000 */
  vision: {
    src: "/images/village/g_tea_family.webp",
    alt: "A family standing among terraced tea bushes in the hill country",
  },
  /** Link-preview image (WhatsApp / Facebook) — exactly 1200 x 630 */
  og: "/images/village/og.jpg",
} as const;
