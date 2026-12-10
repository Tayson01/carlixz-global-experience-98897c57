import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { GalleryPage, gallerySearch } from "@/components/pages/Gallery";

export const Route = createFileRoute("/galerie")({
  staticData: { sitemap: true },
  validateSearch: gallerySearch,
  head: () => pageHead("gallery", "de"),
  component: () => <GalleryPage lang="de" />,
});
