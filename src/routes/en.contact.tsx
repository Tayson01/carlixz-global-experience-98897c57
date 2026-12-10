import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ContactPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/en/contact")({
  staticData: { sitemap: true },
  head: () => pageHead("contact", "en"),
  component: () => <ContactPage lang="en" />,
});
