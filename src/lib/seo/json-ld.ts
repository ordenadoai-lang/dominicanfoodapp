import type { RestaurantListing } from "@/types";
import { canonicalUrl } from "./site";

export interface LocalBusinessJsonLd {
  "@context": "https://schema.org";
  "@type": "Restaurant";
  name: string;
  description?: string;
  url: string;
  telephone?: string;
  address?: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  servesCuisine?: string;
}

export function buildRestaurantJsonLd(
  listing: RestaurantListing,
): LocalBusinessJsonLd {
  const { restaurant, location } = listing;

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    description: restaurant.description,
    url: canonicalUrl(`/restaurants/${restaurant.slug}`),
    ...(location.phone ? { telephone: location.phone } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: [location.addressLine1, location.addressLine2]
        .filter(Boolean)
        .join(", "),
      addressLocality: location.city,
      addressRegion: location.state,
      postalCode: location.postalCode,
      addressCountry: location.country,
    },
    servesCuisine: "Dominican",
  };
}
