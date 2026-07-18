import { Suspense } from "react";
import { RestaurantCard } from "@/components/restaurants/restaurant-card";
import { RestaurantFilters } from "@/components/restaurants/restaurant-filters";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import {
  describeSearchContext,
  parseRestaurantSearchParams,
} from "@/features/search/search-params";
import { getRestaurantRepository } from "@/lib/data/restaurant-repository";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Find Dominican restaurants",
  description:
    "Search Dominican restaurants, bakeries, cafés, food trucks, and more across the United States.",
  path: "/restaurants",
});

type RestaurantsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function RestaurantsPage({ searchParams }: RestaurantsPageProps) {
  const params = parseRestaurantSearchParams(await searchParams);
  const repository = getRestaurantRepository();
  const results = await repository.searchListings(params);

  return (
    <div className="page-shell py-8 sm:py-10">
      <div className="mb-8 space-y-2">
        <h1 className="section-heading">Find Dominican food</h1>
        <p className="section-copy">
          Search demo listings by restaurant, city, ZIP code, business type, or
          food tag.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Suspense fallback={<div className="card-surface h-64 animate-pulse p-4" />}>
          <RestaurantFilters />
        </Suspense>

        <div className="space-y-6">
          <div className="card-surface space-y-1 p-4">
            <p className="text-sm font-medium text-foreground">
              {results.length} result{results.length === 1 ? "" : "s"}
            </p>
            <p className="text-sm text-muted-foreground">
              Showing listings {describeSearchContext(params)}.
            </p>
          </div>

          {results.length === 0 ? (
            <EmptyState
              title="No listings match your search"
              description="Try removing filters or searching another city, ZIP code, or food tag from the demo dataset."
              action={
                <Button href="/restaurants" variant="outline">
                  Reset search
                </Button>
              }
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {results.map((listing) => (
                <RestaurantCard key={listing.restaurant.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
