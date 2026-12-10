import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { RoomsPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/ro/camere")({
  staticData: { sitemap: false },
  head: () => pageHead("rooms", "ro"),
  component: () => <RoomsPage lang="ro" />,
});
