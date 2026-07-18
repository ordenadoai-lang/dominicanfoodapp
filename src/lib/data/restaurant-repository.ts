import { buildCitySummaries, filterListings, type RestaurantRepository } from "@/features/restaurants/repository";
import { slugifyCity } from "@/features/locations/format";
import type { BusinessType, RestaurantSearchParams } from "@/types";
import { demoListings } from "@/data/demo/restaurants";

const listings = demoListings;

export const demoRestaurantRepository: RestaurantRepository = {
  async getAllListings() {
    return listings.filter(
      (listing) => listing.restaurant.active && listing.location.active,
    );
  },

  async getListingByRestaurantSlug(slug: string) {
    return (
      listings.find(
        (listing) =>
          listing.restaurant.slug === slug &&
          listing.restaurant.active &&
          listing.location.active,
      ) ?? null
    );
  },

  async searchListings(params: RestaurantSearchParams) {
    return filterListings(await this.getAllListings(), params);
  },

  async getFeaturedListings(limit = 6) {
    const active = await this.getAllListings();
    return active.slice(0, limit);
  },

  async getLaunchCities() {
    return buildCitySummaries(await this.getAllListings());
  },

  async getCityListings(state: string, citySlug: string) {
    const normalizedState = state.toUpperCase();
    const active = await this.getAllListings();
    const cityListings = active.filter(
      (listing) =>
        listing.location.state.toUpperCase() === normalizedState &&
        slugifyCity(listing.location.city) === citySlug,
    );

    if (cityListings.length === 0) {
      return null;
    }

    return {
      city: cityListings[0].location.city,
      state: cityListings[0].location.state,
      listings: cityListings,
    };
  },

  async getBusinessTypes() {
    const types = new Set<BusinessType>();
    for (const listing of await this.getAllListings()) {
      types.add(listing.restaurant.businessType);
    }
    return [...types];
  },
};

export function getRestaurantRepository(): RestaurantRepository {
  return demoRestaurantRepository;
}
