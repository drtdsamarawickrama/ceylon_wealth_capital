import type { Metadata } from "next";
import { DM_Sans, Noto_Sans_Sinhala, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  MotionProvider,
  ScrollProgressBar,
} from "@/components/ui/MotionPrimitives";
import { companyContent } from "@/content/company";
import { getMainNavigation } from "@/content/navigation";
import { getSiteUrl } from "@/lib/metadata";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const notoSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "500", "700"],
  variable: "--font-sinhala",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || "http://localhost:3000"),
  title: {
    default: companyContent.seo.defaultTitle,
    template: companyContent.seo.titleTemplate,
  },
  description: companyContent.seo.defaultDescription,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: companyContent.name,
    title: companyContent.seo.defaultTitle,
    description: companyContent.seo.defaultDescription,
    images: [
      {
        url: "/images/village/og.jpg",
        width: 1200,
        height: 630,
        alt: companyContent.name,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navItems = getMainNavigation();

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: companyContent.name,
    ...(siteUrl ? { url: siteUrl } : {}),
    ...(siteUrl ? { logo: `${siteUrl}${companyContent.logoPath}` } : {}),
  };

  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable} ${notoSinhala.variable}`}>
      <body className="flex min-h-screen flex-col bg-white-pure font-sans text-text-dark">
        <MotionProvider>
          <ScrollProgressBar />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-navy-primary focus:px-4 focus:py-2 focus:text-sm focus:text-white-pure"
          >
            Skip to main content
          </a>

          <Header navItems={navItems} />

          <main id="main-content" className="flex-1">
            {children}
          </main>

          <Footer />
        </MotionProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </body>
    </html>
  );
}
