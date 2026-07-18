import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getListingByLocationSlug,
  getLocationSlugs,
  getSiblingLocations,
} from "@/lib/data/restaurants";
import { getAvailableActions } from "@/lib/actions/primary-action";
import { ActionButtons } from "@/components/restaurants/ActionButtons";
import { TrustBadges } from "@/components/ui/TrustBadges";
import { BUSINESS_TYPE_LABELS, SERVICE_OPTION_LABELS } from "@/types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getLocationSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListingByLocationSlug(slug);
  if (!listing) return { title: "Restaurant not found" };
  const { brand, location } = listing;
  return {
    title: `${brand.name} — ${location.address.city}, ${location.address.state}`,
    description: brand.description,
    alternates: { canonical: `/restaurant/${location.slug}` },
  };
}

export default async function RestaurantPage({ params }: PageProps) {
  const { slug } = await params;
  const listing = await getListingByLocationSlug(slug);
  if (!listing) notFound();

  const { brand, location } = listing;
  const actions = getAvailableActions(location);
  const siblings = await getSiblingLocations(listing);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-navy-soft">
        <Link href="/search" className="hover:text-blue">
          Search
        </Link>{" "}
        /{" "}
        <Link
          href={`/city/${location.address.state.toLowerCase()}/${location.address.city
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")}`}
          className="hover:text-blue"
        >
          {location.address.city}, {location.address.state}
        </Link>
      </nav>

      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold text-navy">{brand.name}</h1>
          <span className="rounded-full bg-cream px-3 py-1 text-sm text-navy-soft">
            {BUSINESS_TYPE_LABELS[brand.businessType]}
          </span>
        </div>
        {location.label && (
          <p className="text-sm font-medium text-navy-soft">{location.label}</p>
        )}
        <TrustBadges location={location} />
        <p className="text-navy-soft">{brand.description}</p>
      </header>

      <section className="mt-8" aria-labelledby="actions-heading">
        <h2 id="actions-heading" className="mb-3 text-lg font-semibold text-navy">
          Take action
        </h2>
        <ActionButtons locationSlug={location.slug} actions={actions} />
      </section>

      <section className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <h2 className="mb-2 text-lg font-semibold text-navy">Location</h2>
          <address className="not-italic text-navy-soft">
            {location.address.street}
            <br />
            {location.address.city}, {location.address.state}{" "}
            {location.address.zip}
          </address>
          {location.phone && (
            <p className="mt-2 text-navy-soft">{location.phone}</p>
          )}
          {location.hours && (
            <p className="mt-2 text-sm text-navy-soft">{location.hours}</p>
          )}
        </div>

        <div>
          <h2 className="mb-2 text-lg font-semibold text-navy">
            Service options
          </h2>
          <ul className="flex flex-wrap gap-2">
            {location.serviceOptions.map((option) => (
              <li
                key={option}
                className="rounded-full bg-cream px-3 py-1 text-sm text-navy-soft"
              >
                {SERVICE_OPTION_LABELS[option]}
              </li>
            ))}
          </ul>

          {location.foodTags.length > 0 && (
            <>
              <h2 className="mb-2 mt-4 text-lg font-semibold text-navy">Tags</h2>
              <ul className="flex flex-wrap gap-2">
                {location.foodTags.map((tag) => (
                  <li key={tag}>
                    <Link
                      href={`/search?tag=${encodeURIComponent(tag)}`}
                      className="rounded-full border border-navy/20 px-3 py-1 text-sm text-navy hover:border-blue"
                    >
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      {siblings.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-semibold text-navy">
            Other locations
          </h2>
          <ul className="flex flex-col gap-2">
            {siblings.map((sib) => (
              <li key={sib.id}>
                <Link
                  href={`/restaurant/${sib.slug}`}
                  className="text-blue hover:text-blue-dark"
                >
                  {sib.label ?? `${sib.address.city}, ${sib.address.state}`} —{" "}
                  {sib.address.street}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10 flex flex-wrap items-center gap-4 border-t border-cream pt-6 text-sm">
        <Link href="/submit" className="text-blue hover:text-blue-dark">
          Suggest a correction
        </Link>
        <Link href="/submit" className="text-blue hover:text-blue-dark">
          Claim this listing
        </Link>
        <span className="text-navy-soft">
          {location.lastVerified
            ? `Last verified ${location.lastVerified}`
            : "Not yet verified"}
        </span>
      </section>
    </div>
  );
}
