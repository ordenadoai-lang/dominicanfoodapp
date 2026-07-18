import type {
  BusinessType,
  CitySummary,
  RestaurantListing,
  RestaurantSearchParams,
} from "@/types";
import { slugifyCity } from "@/features/locations/format";

export interface RestaurantRepository {
  getAllListings(): Promise<RestaurantListing[]>;
  getListingByRestaurantSlug(slug: string): Promise<RestaurantListing | null>;
  searchListings(params: RestaurantSearchParams): Promise<RestaurantListing[]>;
  getFeaturedListings(limit?: number): Promise<RestaurantListing[]>;
  getLaunchCities(): Promise<CitySummary[]>;
  getCityListings(state: string, citySlug: string): Promise<{
    city: string;
    state: string;
    listings: RestaurantListing[];
  } | null>;
  getBusinessTypes(): Promise<BusinessType[]>;
}

function normalize(value: string | undefined): string {
  return (value ?? "").trim().toLowerCase();
}

function listingMatchesQuery(listing: RestaurantListing, q: string): boolean {
  const haystack = [
    listing.restaurant.name,
    listing.restaurant.description,
    listing.location.city,
    listing.location.state,
    listing.location.postalCode,
    listing.location.addressLine1,
    ...listing.tags.map((tag) => tag.name),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(q);
}

function hasDirectOrdering(listing: RestaurantListing): boolean {
  return listing.outboundLinks.some(
    (link) =>
      link.active &&
      link.type === "direct_ordering" &&
      link.isDirect,
  );
}

export function filterListings(
  listings: RestaurantListing[],
  params: RestaurantSearchParams,
): RestaurantListing[] {
  const q = normalize(params.q);
  const city = normalize(params.city);
  const state = normalize(params.state);
  const zip = normalize(params.zip);
  const tag = normalize(params.tag);

  return listings.filter((listing) => {
    if (!listing.restaurant.active || !listing.location.active) {
      return false;
    }

    if (q && !listingMatchesQuery(listing, q)) {
      return false;
    }

    if (city && normalize(listing.location.city) !== city) {
      return false;
    }

    if (state && normalize(listing.location.state) !== state) {
      return false;
    }

    if (zip && normalize(listing.location.postalCode) !== zip) {
      return false;
    }

    if (
      params.businessType &&
      listing.restaurant.businessType !== params.businessType
    ) {
      return false;
    }

    if (
      tag &&
      !listing.tags.some((item) => normalize(item.slug) === tag)
    ) {
      return false;
    }

    if (params.direct === true && !hasDirectOrdering(listing)) {
      return false;
    }

    if (
      params.verified === true &&
      listing.restaurant.verificationStatus !== "verified"
    ) {
      return false;
    }

    return true;
  });
}

export function buildCitySummaries(
  listings: RestaurantListing[],
): CitySummary[] {
  const map = new Map<string, CitySummary>();

  for (const listing of listings) {
    if (!listing.restaurant.active || !listing.location.active) {
      continue;
    }

    const key = `${listing.location.state}:${listing.location.city}`;
    const existing = map.get(key);

    if (existing) {
      existing.listingCount += 1;
      if (!existing.businessTypes.includes(listing.restaurant.businessType)) {
        existing.businessTypes.push(listing.restaurant.businessType);
      }
      continue;
    }

    map.set(key, {
      city: listing.location.city,
      state: listing.location.state,
      slug: slugifyCity(listing.location.city),
      listingCount: 1,
      businessTypes: [listing.restaurant.businessType],
    });
  }

  return [...map.values()].sort((a, b) => b.listingCount - a.listingCount);
}
