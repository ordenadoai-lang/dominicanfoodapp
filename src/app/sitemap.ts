import type { MetadataRoute } from "next";
import { getAllListings, getCities } from "@/lib/data/restaurants";
import { SITE_URL } from "@/lib/seo/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [listings, cities] = await Promise.all([
    getAllListings(),
    getCities(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, priority: 1 },
    { url: `${SITE_URL}/search`, priority: 0.8 },
    { url: `${SITE_URL}/cities`, priority: 0.6 },
  ];

  const restaurantRoutes: MetadataRoute.Sitemap = listings.map((listing) => ({
    url: `${SITE_URL}/restaurant/${listing.location.slug}`,
    priority: 0.7,
  }));

  const cityRoutes: MetadataRoute.Sitemap = cities.map((city) => ({
    url: `${SITE_URL}/city/${city.slug}`,
    priority: 0.5,
  }));

  return [...staticRoutes, ...restaurantRoutes, ...cityRoutes];
}
