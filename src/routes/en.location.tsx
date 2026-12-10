import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { LocationPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/en/location")({
  staticData: { sitemap: true },
  head: () => pageHead("location", "en"),
  component: () => <LocationPage lang="en" />,
});
