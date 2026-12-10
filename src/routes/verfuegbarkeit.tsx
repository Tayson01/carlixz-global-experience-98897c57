import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { availabilityHead, availabilitySearch } from "@/lib/availability-route";
import { AvailabilityPage } from "@/components/pages/Availability";

const api = getRouteApi("/verfuegbarkeit");

export const Route = createFileRoute("/verfuegbarkeit")({
  staticData: { sitemap: false },
  validateSearch: availabilitySearch,
  head: () => availabilityHead("de"),
  component: function Page() { return <AvailabilityPage lang="de" search={api.useSearch()} />; },
});
