import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { FaqPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/faq")({
  staticData: { sitemap: true },
  head: () => pageHead("faq", "de"),
  component: () => <FaqPage lang="de" />,
});
