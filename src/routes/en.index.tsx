import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { HomePage } from "@/components/pages/Home";

export const Route = createFileRoute("/en/")({
  staticData: { sitemap: true },
  head: () => pageHead("home", "en"),
  component: () => <HomePage lang="en" />,
});
