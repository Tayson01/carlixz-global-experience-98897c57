import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { RoomsPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/zimmer")({
  staticData: { sitemap: true },
  head: () => pageHead("rooms", "de"),
  component: () => <RoomsPage lang="de" />,
});
