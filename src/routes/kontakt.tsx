import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ContactPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/kontakt")({
  staticData: { sitemap: true },
  head: () => pageHead("contact", "de"),
  component: () => <ContactPage lang="de" />,
});
