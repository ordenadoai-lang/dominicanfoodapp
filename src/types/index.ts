/**
 * Core domain types for DominicanFood App.
 *
 * The public experience is location-first: a restaurant brand may have many
 * locations, and each location owns its own address, hours, ordering links,
 * and trust state.
 */

export type BusinessType =
  | "restaurant"
  | "bakery"
  | "cafe"
  | "food_truck"
  | "pica_pollo"
  | "caterer"
  | "colmado";

export const BUSINESS_TYPE_LABELS: Record<BusinessType, string> = {
  restaurant: "Restaurant",
  bakery: "Bakery",
  cafe: "Café",
  food_truck: "Food Truck",
  pica_pollo: "Pica Pollo",
  caterer: "Caterer",
  colmado: "Colmado",
};

/**
 * Whether the business has taken ownership of the profile, and whether the
 * published information has been reviewed. These states are intentionally
 * separate: a claimed listing is not automatically verified.
 */
export type ClaimStatus = "unclaimed" | "claimed" | "verified";

/** Third-party marketplaces are never labeled as direct ordering. */
export type ThirdPartyProvider =
  | "doordash"
  | "ubereats"
  | "grubhub"
  | "postmates";

export const THIRD_PARTY_LABELS: Record<ThirdPartyProvider, string> = {
  doordash: "DoorDash",
  ubereats: "Uber Eats",
  grubhub: "Grubhub",
  postmates: "Postmates",
};

export interface ThirdPartyOrderingLink {
  provider: ThirdPartyProvider;
  url: string;
}

/**
 * Ordering channels for a location. `directOrderUrl` MUST point to a
 * restaurant-controlled destination. Third-party marketplaces live in their
 * own list and are always labeled with their provider.
 */
export interface OrderingLinks {
  directOrderUrl?: string;
  reservationUrl?: string;
  thirdParty: ThirdPartyOrderingLink[];
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  coordinates: Coordinates;
}

export type ServiceOption =
  | "dine_in"
  | "takeout"
  | "delivery"
  | "catering"
  | "outdoor_seating";

export const SERVICE_OPTION_LABELS: Record<ServiceOption, string> = {
  dine_in: "Dine-in",
  takeout: "Takeout",
  delivery: "Delivery",
  catering: "Catering",
  outdoor_seating: "Outdoor seating",
};

export interface LocationPhoto {
  url: string;
  alt: string;
}

export interface RestaurantLocation {
  id: string;
  brandId: string;
  slug: string;
  /** Optional label to disambiguate multiple locations of one brand. */
  label?: string;
  address: Address;
  phone?: string;
  hours?: string;
  website?: string;
  instagram?: string;
  ordering: OrderingLinks;
  serviceOptions: ServiceOption[];
  claimStatus: ClaimStatus;
  /** ISO date string of when the info was last verified, if ever. */
  lastVerified?: string;
  foodTags: string[];
  photos: LocationPhoto[];
}

export interface RestaurantBrand {
  id: string;
  slug: string;
  name: string;
  description: string;
  businessType: BusinessType;
  website?: string;
  instagram?: string;
  /** Brand-level hero image. */
  heroImage?: LocationPhoto;
}

/** A brand joined with one of its locations, used across the public UI. */
export interface RestaurantListing {
  brand: RestaurantBrand;
  location: RestaurantLocation;
}
