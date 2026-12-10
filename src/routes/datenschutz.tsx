import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PrivacyPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/datenschutz")({
  staticData: { sitemap: false },
  head: () => pageHead("privacy", "de"),
  component: () => <PrivacyPage lang="de" />,
});
