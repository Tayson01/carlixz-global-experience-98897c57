import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { HomePage } from "@/components/pages/Home";

export const Route = createFileRoute("/ro/")({
  staticData: { sitemap: false },
  head: () => pageHead("home", "ro"),
  component: () => <HomePage lang="ro" />,
});
