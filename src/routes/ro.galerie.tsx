import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { GalleryPage, gallerySearch } from "@/components/pages/Gallery";

export const Route = createFileRoute("/ro/galerie")({
  staticData: { sitemap: false },
  validateSearch: gallerySearch,
  head: () => pageHead("gallery", "ro"),
  component: () => <GalleryPage lang="ro" />,
});
