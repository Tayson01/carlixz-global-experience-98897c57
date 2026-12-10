import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { availabilityHead, availabilitySearch } from "@/lib/availability-route";
import { AvailabilityPage } from "@/components/pages/Availability";

const api = getRouteApi("/en/availability");

export const Route = createFileRoute("/en/availability")({
  staticData: { sitemap: false },
  validateSearch: availabilitySearch,
  head: () => availabilityHead("en"),
  component: function Page() { return <AvailabilityPage lang="en" search={api.useSearch()} />; },
});
