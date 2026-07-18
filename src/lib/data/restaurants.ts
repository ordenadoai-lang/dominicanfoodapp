/**
 * Server-side data access for restaurants.
 *
 * Today this reads from clearly fictional demo data. When Supabase is
 * introduced, only this module needs to change; the rest of the app depends on
 * these functions, not on the data source.
 */

import type {
  RestaurantBrand,
  RestaurantListing,
  RestaurantLocation,
} from "@/types";
import { demoBrands, demoLocations } from "@/data/demo/restaurants";

function findBrand(brandId: string): RestaurantBrand | undefined {
  return demoBrands.find((brand) => brand.id === brandId);
}

function toListing(
  location: RestaurantLocation,
): RestaurantListing | undefined {
  const brand = findBrand(location.brandId);
  if (!brand) return undefined;
  return { brand, location };
}

export async function getAllListings(): Promise<RestaurantListing[]> {
  return demoLocations
    .map(toListing)
    .filter((listing): listing is RestaurantListing => Boolean(listing));
}

export async function getListingByLocationSlug(
  slug: string,
): Promise<RestaurantListing | undefined> {
  const location = demoLocations.find((loc) => loc.slug === slug);
  if (!location) return undefined;
  return toListing(location);
}

export async function getLocationSlugs(): Promise<string[]> {
  return demoLocations.map((loc) => loc.slug);
}

/** Returns all other locations that share a brand with the given location. */
export async function getSiblingLocations(
  listing: RestaurantListing,
): Promise<RestaurantLocation[]> {
  return demoLocations.filter(
    (loc) =>
      loc.brandId === listing.brand.id && loc.id !== listing.location.id,
  );
}

export interface CitySummary {
  city: string;
  state: string;
  slug: string;
  count: number;
}

function cityKey(city: string, state: string): string {
  const normalizedCity = city.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return `${state.toLowerCase()}/${normalizedCity}`;
}

export async function getCities(): Promise<CitySummary[]> {
  const byKey = new Map<string, CitySummary>();
  for (const loc of demoLocations) {
    const { city, state } = loc.address;
    const slug = cityKey(city, state);
    const existing = byKey.get(slug);
    if (existing) {
      existing.count += 1;
    } else {
      byKey.set(slug, { city, state, slug, count: 1 });
    }
  }
  return [...byKey.values()].sort((a, b) => b.count - a.count);
}

export async function getListingsByCity(
  state: string,
  citySlug: string,
): Promise<{ summary: CitySummary; listings: RestaurantListing[] } | undefined> {
  const targetSlug = `${state.toLowerCase()}/${citySlug.toLowerCase()}`;
  const listings = (await getAllListings()).filter(
    (listing) =>
      cityKey(listing.location.address.city, listing.location.address.state) ===
      targetSlug,
  );
  if (listings.length === 0) return undefined;
  const first = listings[0].location.address;
  return {
    summary: {
      city: first.city,
      state: first.state,
      slug: targetSlug,
      count: listings.length,
    },
    listings,
  };
}
