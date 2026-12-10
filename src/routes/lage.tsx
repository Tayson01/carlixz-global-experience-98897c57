import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { LocationPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/lage")({
  staticData: { sitemap: true },
  head: () => pageHead("location", "de"),
  component: () => <LocationPage lang="de" />,
});
