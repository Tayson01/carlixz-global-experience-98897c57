import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { LocationPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/ro/locatie")({
  staticData: { sitemap: false },
  head: () => pageHead("location", "ro"),
  component: () => <LocationPage lang="ro" />,
});
