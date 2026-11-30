import { LegalPageLayout } from "@/components/sections/LegalPageLayout";
import { termsAndConditionsContent } from "@/content/legal";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: termsAndConditionsContent.seoTitle,
  description: termsAndConditionsContent.seoDescription,
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return <LegalPageLayout document={termsAndConditionsContent} />;
}
