import { LegalPageLayout } from "@/components/sections/LegalPageLayout";
import { disclaimerContent } from "@/content/legal";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: disclaimerContent.seoTitle,
  description: disclaimerContent.seoDescription,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return <LegalPageLayout document={disclaimerContent} />;
}
