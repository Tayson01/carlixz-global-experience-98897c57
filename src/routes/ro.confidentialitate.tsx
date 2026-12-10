import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PrivacyPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/ro/confidentialitate")({
  staticData: { sitemap: false },
  head: () => pageHead("privacy", "ro"),
  component: () => <PrivacyPage lang="ro" />,
});
