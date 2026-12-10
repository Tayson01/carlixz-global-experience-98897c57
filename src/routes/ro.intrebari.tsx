import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { FaqPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/ro/intrebari")({
  staticData: { sitemap: false },
  head: () => pageHead("faq", "ro"),
  component: () => <FaqPage lang="ro" />,
});
