import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ImprintPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/en/imprint")({
  staticData: { sitemap: false },
  head: () => pageHead("imprint", "en"),
  component: () => <ImprintPage lang="en" />,
});
