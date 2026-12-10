import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PrivacyPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/en/privacy")({
  staticData: { sitemap: false },
  head: () => pageHead("privacy", "en"),
  component: () => <PrivacyPage lang="en" />,
});
