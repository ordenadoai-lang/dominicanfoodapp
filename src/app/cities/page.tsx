import type { Metadata } from "next";
import Link from "next/link";
import { getCities } from "@/lib/data/restaurants";

export const metadata: Metadata = {
  title: "Cities",
  description: "Browse Dominican food businesses by city.",
};

export default async function CitiesPage() {
  const cities = await getCities();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold text-navy">Explore by city</h1>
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
    </div>
  );
}
