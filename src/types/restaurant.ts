export const BUSINESS_TYPES = [
  "full_service",
  "fast_casual",
  "bakery",
  "cafe",
  "food_truck",
  "pica_pollo",
  "catering",
] as const;

export type BusinessType = (typeof BUSINESS_TYPES)[number];

export const CLAIMED_STATUSES = ["unclaimed", "claimed", "pending"] as const;
export type ClaimedStatus = (typeof CLAIMED_STATUSES)[number];

export const VERIFICATION_STATUSES = [
  "unverified",
  "verified",
  "needs_review",
] as const;
export type VerificationStatus = (typeof VERIFICATION_STATUSES)[number];

export const OUTBOUND_LINK_TYPES = [
  "direct_ordering",
  "third_party_ordering",
  "directions",
  "phone",
  "website",
  "instagram",
  "reservation",
] as const;
export type OutboundLinkType = (typeof OUTBOUND_LINK_TYPES)[number];

export const TAG_TYPES = ["dish", "service", "business_type", "experience"] as const;
export type TagType = (typeof TAG_TYPES)[number];

export const PHOTO_SOURCE_TYPES = ["owner", "contributor", "placeholder"] as const;
export type PhotoSourceType = (typeof PHOTO_SOURCE_TYPES)[number];

export const DAYS_OF_WEEK = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;
export type DayOfWeek = (typeof DAYS_OF_WEEK)[number];

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  description: string;
  businessType: BusinessType;
  websiteUrl: string | null;
  instagramUrl: string | null;
  claimedStatus: ClaimedStatus;
  verificationStatus: VerificationStatus;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  id: string;
  restaurantId: string;
  slug: string;
  locationName: string | null;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
  timezone: string;
  phone: string | null;
  active: boolean;
  lastVerifiedAt: string | null;
}

export interface BusinessHours {
  id: string;
  locationId: string;
  dayOfWeek: DayOfWeek;
  opensAt: string | null;
  closesAt: string | null;
  closed: boolean;
  notes: string | null;
}

export interface OutboundLink {
  id: string;
  locationId: string;
  type: OutboundLinkType;
  provider: string | null;
  label: string;
  url: string;
  isDirect: boolean;
  priority: number;
  active: boolean;
}

export interface Photo {
  id: string;
  restaurantId: string;
  locationId: string | null;
  url: string;
  altText: string;
  sourceType: PhotoSourceType;
  approved: boolean;
  sortOrder: number;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  type: TagType;
}

/** Location-first listing for public surfaces */
export interface RestaurantListing {
  restaurant: Restaurant;
  location: Location;
  hours: BusinessHours[];
  outboundLinks: OutboundLink[];
  photos: Photo[];
  tags: Tag[];
}

export interface CitySummary {
  city: string;
  state: string;
  slug: string;
  listingCount: number;
  businessTypes: BusinessType[];
}

export interface RestaurantSearchParams {
  q?: string;
  city?: string;
  state?: string;
  zip?: string;
  businessType?: BusinessType;
  tag?: string;
  direct?: boolean;
  verified?: boolean;
}
