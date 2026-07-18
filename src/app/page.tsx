import Link from "next/link";
import { SearchBar } from "@/components/search/SearchBar";
import { RestaurantCard } from "@/components/restaurants/RestaurantCard";
import { getAllListings, getCities } from "@/lib/data/restaurants";
import { BUSINESS_TYPE_LABELS } from "@/types";

export default async function Home() {
  const [listings, cities] = await Promise.all([getAllListings(), getCities()]);
  const featured = listings.slice(0, 3);

  return (
    <div>
      <section className="bg-navy text-warm-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Dominican food, wherever you are.
            </h1>
            <p className="mt-4 text-lg text-warm-white/80">
              Discover Dominican restaurants, bakeries, food trucks, and local
              favorites—and order through their official channels.
            </p>
          </div>
          <SearchBar />
          <div className="flex flex-wrap gap-2">
            {Object.entries(BUSINESS_TYPE_LABELS).map(([value, label]) => (
              <Link
                key={value}
                href={`/search?type=${value}`}
                className="rounded-full border border-warm-white/30 px-3 py-1 text-sm text-warm-white hover:bg-warm-white/10"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold text-navy">Featured places</h2>
          <Link href="/search" className="text-sm font-medium text-blue hover:text-blue-dark">
            Browse all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((listing) => (
            <RestaurantCard key={listing.location.id} listing={listing} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="mb-6 text-2xl font-semibold text-navy">Explore by city</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/city/${city.slug}`}
              className="flex items-center justify-between rounded-lg border border-cream bg-white px-4 py-3 hover:border-blue"
            >
              <span className="font-medium text-navy">
                {city.city}, {city.state}
              </span>
              <span className="text-sm text-navy-soft">
                {city.count} {city.count === 1 ? "place" : "places"}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
