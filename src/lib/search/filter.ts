/**
 * Centralized search + filtering logic. Do not duplicate this across pages.
 */

import type { BusinessType, RestaurantListing } from "@/types";

export interface SearchFilters {
  /** Free-text query matched against name, city, state, zip, and tags. */
  query?: string;
  city?: string;
  state?: string;
  zip?: string;
  businessType?: BusinessType;
  tag?: string;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function matchesQuery(listing: RestaurantListing, query: string): boolean {
  const q = normalize(query);
  if (!q) return true;
  const haystack = [
    listing.brand.name,
    listing.location.address.city,
    listing.location.address.state,
    listing.location.address.zip,
    listing.location.label ?? "",
    ...listing.location.foodTags,
  ]
    .map(normalize)
    .join(" ");
  return haystack.includes(q);
}

export function filterListings(
  listings: RestaurantListing[],
  filters: SearchFilters,
): RestaurantListing[] {
  return listings.filter((listing) => {
    if (filters.query && !matchesQuery(listing, filters.query)) return false;

    if (
      filters.city &&
      normalize(listing.location.address.city) !== normalize(filters.city)
    ) {
      return false;
    }

    if (
      filters.state &&
      normalize(listing.location.address.state) !== normalize(filters.state)
    ) {
      return false;
    }

    if (filters.zip && listing.location.address.zip !== filters.zip.trim()) {
      return false;
    }

    if (
      filters.businessType &&
      listing.brand.businessType !== filters.businessType
    ) {
      return false;
    }

    if (
      filters.tag &&
      !listing.location.foodTags.some((t) => normalize(t) === normalize(filters.tag!))
    ) {
      return false;
    }

    return true;
  });
}

/** Collects the distinct food tags present across a set of listings. */
export function collectTags(listings: RestaurantListing[]): string[] {
  const tags = new Set<string>();
  for (const listing of listings) {
    for (const tag of listing.location.foodTags) tags.add(tag);
  }
  return [...tags].sort();
}
