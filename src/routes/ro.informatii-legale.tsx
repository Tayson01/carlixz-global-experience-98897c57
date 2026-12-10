import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ImprintPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/ro/informatii-legale")({
  staticData: { sitemap: false },
  head: () => pageHead("imprint", "ro"),
  component: () => <ImprintPage lang="ro" />,
});
