import type { Metadata } from "next";
import Link from "next/link";
import { SearchBar } from "@/components/search/SearchBar";
import { RestaurantCard } from "@/components/restaurants/RestaurantCard";
import { getAllListings } from "@/lib/data/restaurants";
import { collectTags, filterListings } from "@/lib/search/filter";
import {
  firstString,
  parseBusinessType,
  type RawSearchParams,
} from "@/lib/validation/params";
import { BUSINESS_TYPE_LABELS } from "@/types";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Dominican restaurants by name, city, state, ZIP, or dish.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const params = await searchParams;
  const query = firstString(params.q);
  const businessType = parseBusinessType(params.type);
  const city = firstString(params.city);
  const state = firstString(params.state);
  const zip = firstString(params.zip);
  const tag = firstString(params.tag);

  const all = await getAllListings();
  const results = filterListings(all, {
    query,
    businessType,
    city,
    state,
    zip,
    tag,
  });
  const tags = collectTags(all);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-semibold text-navy">Search</h1>

      <SearchBar
        defaultQuery={query ?? ""}
        defaultBusinessType={businessType ?? ""}
      />

      <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter by tag">
        {tags.map((t) => {
          const isActive = tag === t;
          return (
            <Link
              key={t}
              href={`/search?tag=${encodeURIComponent(t)}`}
              className={`rounded-full px-3 py-1 text-sm ${
                isActive
                  ? "bg-blue text-warm-white"
                  : "border border-navy/20 text-navy hover:border-blue"
              }`}
            >
              {t}
            </Link>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-navy-soft" role="status">
        {results.length} {results.length === 1 ? "result" : "results"}
        {businessType ? ` · ${BUSINESS_TYPE_LABELS[businessType]}` : ""}
        {query ? ` · “${query}”` : ""}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed border-navy/20 bg-white p-8 text-center">
          <p className="text-navy">No places match your search yet.</p>
          <p className="mt-1 text-sm text-navy-soft">
            Try a different city or dish, or{" "}
            <Link href="/submit" className="text-blue hover:text-blue-dark">
              add a restaurant
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((listing) => (
            <RestaurantCard key={listing.location.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  );
}
