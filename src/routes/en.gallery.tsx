import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { GalleryPage, gallerySearch } from "@/components/pages/Gallery";

export const Route = createFileRoute("/en/gallery")({
  staticData: { sitemap: true },
  validateSearch: gallerySearch,
  head: () => pageHead("gallery", "en"),
  component: () => <GalleryPage lang="en" />,
});
