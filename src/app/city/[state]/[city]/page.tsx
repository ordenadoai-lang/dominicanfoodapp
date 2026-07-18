import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCities, getListingsByCity } from "@/lib/data/restaurants";
import { RestaurantCard } from "@/components/restaurants/RestaurantCard";

interface PageProps {
  params: Promise<{ state: string; city: string }>;
}

export async function generateStaticParams() {
  const cities = await getCities();
  return cities.map((c) => {
    const [state, city] = c.slug.split("/");
    return { state, city };
  });
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { state, city } = await params;
  const data = await getListingsByCity(state, city);
  if (!data) return { title: "City not found" };
  return {
    title: `Dominican food in ${data.summary.city}, ${data.summary.state}`,
    description: `Discover ${data.summary.count} Dominican food businesses in ${data.summary.city}, ${data.summary.state}.`,
    alternates: { canonical: `/city/${data.summary.slug}` },
  };
}

export default async function CityPage({ params }: PageProps) {
  const { state, city } = await params;
  const data = await getListingsByCity(state, city);
  if (!data) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-navy-soft">
        <Link href="/cities" className="hover:text-blue">
          Cities
        </Link>
      </nav>
      <h1 className="text-2xl font-semibold text-navy">
        Dominican food in {data.summary.city}, {data.summary.state}
      </h1>
      <p className="mt-1 text-navy-soft">
        {data.summary.count}{" "}
        {data.summary.count === 1 ? "place" : "places"} found.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.listings.map((listing) => (
          <RestaurantCard key={listing.location.id} listing={listing} />
        ))}
      </div>
    </div>
  );
}
