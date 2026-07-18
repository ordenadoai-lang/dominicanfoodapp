import Link from "next/link";
import { SearchForm } from "@/components/search/search-form";
import { RestaurantCard } from "@/components/restaurants/restaurant-card";
import { Button } from "@/components/ui/button";
import { BUSINESS_TYPE_LABELS } from "@/features/locations/format";
import { getRestaurantRepository } from "@/lib/data/restaurant-repository";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Discover Dominican food",
  description:
    "Discover Dominican restaurants, bakeries, food trucks, and local favorites—and order through their official channels.",
  path: "/",
});

export default async function HomePage() {
  const repository = getRestaurantRepository();
  const [cities, featured, businessTypes] = await Promise.all([
    repository.getLaunchCities(),
    repository.getFeaturedListings(6),
    repository.getBusinessTypes(),
  ]);

  return (
    <div>
      <section className="border-b border-border bg-card">
        <div className="page-shell py-10 sm:py-14">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <div className="space-y-3">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
                DominicanFood App
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Dominican food, wherever you are.
              </h1>
              <p className="text-base text-muted-foreground sm:text-lg">
                Discover Dominican restaurants, bakeries, food trucks, and local
                favorites—and order through their official channels.
              </p>
            </div>

            <SearchForm />
          </div>
        </div>
      </section>

      <section className="page-shell py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="section-heading">Launch cities</h2>
            <p className="section-copy">
              Explore demo listings in our first launch markets.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {cities.map((city) => (
            <Link
              key={`${city.state}-${city.slug}`}
              href={`/cities/${city.state.toLowerCase()}/${city.slug}`}
              className="card-surface p-5 transition-colors hover:border-primary/40"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {city.city}, {city.state}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {city.listingCount} listing{city.listingCount === 1 ? "" : "s"}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-10">
        <div className="page-shell">
          <div className="mb-6">
            <h2 className="section-heading">Explore by business type</h2>
            <p className="section-copy">
              Browse Dominican food businesses by the kind of place you want.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {businessTypes.map((type) => (
              <Button
                key={type}
                href={`/restaurants?businessType=${type}`}
                variant="outline"
              >
                {BUSINESS_TYPE_LABELS[type]}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell py-10">
        <div className="mb-6">
          <h2 className="section-heading">Featured demo listings</h2>
          <p className="section-copy">
            Fictional examples showing how discovery and official-channel actions
            will work.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((listing) => (
            <RestaurantCard key={listing.restaurant.id} listing={listing} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card py-10">
        <div className="page-shell grid gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            <h2 className="section-heading">Missing a restaurant?</h2>
            <p className="section-copy">
              Help us grow the directory by sharing a Dominican food business that
              should be listed.
            </p>
            <Button href="/submit">Add a missing restaurant</Button>
          </div>

          <div className="space-y-3">
            <h2 className="section-heading">Restaurant owners</h2>
            <p className="section-copy">
              Claim your listing, keep your hours current, and make sure diners
              reach your official ordering channels.
            </p>
            <Button href="/for-restaurants" variant="secondary">
              Learn more for restaurants
            </Button>
          </div>
        </div>
      </section>

      <section className="page-shell py-10">
        <div className="card-surface max-w-3xl space-y-3 p-6">
          <h2 className="text-xl font-semibold text-foreground">
            Official channels first
          </h2>
          <p className="text-sm text-muted-foreground">
            DominicanFood App helps people find Dominican food businesses and move
            to the restaurant&apos;s best available channel. When a restaurant offers
            direct ordering, we highlight it clearly. When it does not, we surface
            directions, phone, website, Instagram, and clearly labeled third-party
            options—never pretending a marketplace link is direct ordering.
          </p>
        </div>
      </section>
    </div>
  );
}
