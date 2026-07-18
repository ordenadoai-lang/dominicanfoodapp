import { notFound } from "next/navigation";
import { RestaurantCard } from "@/components/restaurants/restaurant-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { BUSINESS_TYPE_LABELS } from "@/features/locations/format";
import { getRestaurantRepository } from "@/lib/data/restaurant-repository";
import { createPageMetadata } from "@/lib/seo/metadata";

type CityPageProps = {
  params: Promise<{ state: string; city: string }>;
};

export async function generateMetadata({ params }: CityPageProps) {
  const { state, city } = await params;
  const cityData = await getRestaurantRepository().getCityListings(state, city);

  if (!cityData) {
    return createPageMetadata({
      title: "City not found",
      description: "No demo listings are available for this city yet.",
      path: `/cities/${state}/${city}`,
    });
  }

  return createPageMetadata({
    title: `Dominican food in ${cityData.city}, ${cityData.state}`,
    description: `Browse ${cityData.listings.length} demo Dominican food listings in ${cityData.city}, ${cityData.state}.`,
    path: `/cities/${state}/${city}`,
  });
}

export default async function CityPage({ params }: CityPageProps) {
  const { state, city } = await params;
  const cityData = await getRestaurantRepository().getCityListings(state, city);

  if (!cityData) {
    notFound();
  }

  const businessTypes = [
    ...new Set(cityData.listings.map((listing) => listing.restaurant.businessType)),
  ];

  return (
    <div className="page-shell py-8 sm:py-10">
      <div className="mb-8 max-w-3xl space-y-3">
        <h1 className="section-heading">
          Dominican food in {cityData.city}, {cityData.state}
        </h1>
        <p className="section-copy">
          Explore fictional demo listings in {cityData.city}. This page only
          appears for launch cities with available demo data.
        </p>
        <p className="text-sm text-foreground">
          {cityData.listings.length} listing
          {cityData.listings.length === 1 ? "" : "s"} available
        </p>
      </div>

      {businessTypes.length > 0 ? (
        <section className="mb-8">
          <h2 className="mb-3 text-lg font-semibold text-foreground">
            Business types in this city
          </h2>
          <div className="flex flex-wrap gap-2">
            {businessTypes.map((type) => (
              <Button
                key={type}
                href={`/restaurants?city=${encodeURIComponent(cityData.city)}&state=${cityData.state}&businessType=${type}`}
                variant="outline"
                size="sm"
              >
                {BUSINESS_TYPE_LABELS[type]}
              </Button>
            ))}
          </div>
        </section>
      ) : null}

      {cityData.listings.length === 0 ? (
        <EmptyState
          title="No listings in this city yet"
          description="We do not publish empty city pages in navigation. Check back after more listings are added."
          action={<Button href="/restaurants">Browse all listings</Button>}
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cityData.listings.map((listing) => (
            <RestaurantCard key={listing.restaurant.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  );
}
