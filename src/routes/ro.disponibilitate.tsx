import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { availabilityHead, availabilitySearch } from "@/lib/availability-route";
import { AvailabilityPage } from "@/components/pages/Availability";

const api = getRouteApi("/ro/disponibilitate");

export const Route = createFileRoute("/ro/disponibilitate")({
  staticData: { sitemap: false },
  validateSearch: availabilitySearch,
  head: () => availabilityHead("ro"),
  component: function Page() { return <AvailabilityPage lang="ro" search={api.useSearch()} />; },
});
