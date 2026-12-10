import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ImprintPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/impressum")({
  staticData: { sitemap: false },
  head: () => pageHead("imprint", "de"),
  component: () => <ImprintPage lang="de" />,
});
