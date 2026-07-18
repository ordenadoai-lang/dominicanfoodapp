import Link from "next/link";
import type { RestaurantListing } from "@/types";
import { BUSINESS_TYPE_LABELS } from "@/types";
import { getPrimaryAction } from "@/lib/actions/primary-action";
import { TrustBadges } from "@/components/ui/TrustBadges";

export function RestaurantCard({ listing }: { listing: RestaurantListing }) {
  const { brand, location } = listing;
  const primary = getPrimaryAction(location);

  return (
    <article className="flex h-full flex-col gap-3 rounded-lg border border-cream bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-navy">
            <Link href={`/restaurant/${location.slug}`} className="hover:text-blue">
              {brand.name}
            </Link>
          </h3>
          <p className="text-sm text-navy-soft">
            {BUSINESS_TYPE_LABELS[brand.businessType]} ·{" "}
            {location.address.city}, {location.address.state} {location.address.zip}
          </p>
        </div>
      </div>

      <TrustBadges location={location} />

      {location.foodTags.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Food tags">
          {location.foodTags.slice(0, 4).map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-cream px-2 py-0.5 text-xs text-navy-soft"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 pt-2">
        <Link
          href={`/restaurant/${location.slug}`}
          className="text-sm font-medium text-blue hover:text-blue-dark"
        >
          View profile
        </Link>
        {primary && (
          <span className="text-xs text-navy-soft">
            Best action: {primary.label}
          </span>
        )}
      </div>
    </article>
  );
}
