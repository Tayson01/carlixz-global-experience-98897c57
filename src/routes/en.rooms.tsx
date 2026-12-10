import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { RoomsPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/en/rooms")({
  staticData: { sitemap: true },
  head: () => pageHead("rooms", "en"),
  component: () => <RoomsPage lang="en" />,
});
