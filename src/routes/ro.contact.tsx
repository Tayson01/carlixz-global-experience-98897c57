import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ContactPage } from "@/components/pages/Inner";

export const Route = createFileRoute("/ro/contact")({
  staticData: { sitemap: false },
  head: () => pageHead("contact", "ro"),
  component: () => <ContactPage lang="ro" />,
});
