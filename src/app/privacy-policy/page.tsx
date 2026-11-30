import { LegalPageLayout } from "@/components/sections/LegalPageLayout";
import { privacyPolicyContent } from "@/content/legal";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: privacyPolicyContent.seoTitle,
  description: privacyPolicyContent.seoDescription,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <LegalPageLayout document={privacyPolicyContent} />;
}
