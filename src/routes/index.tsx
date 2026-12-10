import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { HomePage } from "@/components/pages/Home";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => pageHead("home", "de"),
  component: () => <HomePage lang="de" />,
});
