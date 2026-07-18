import type { RestaurantSearchParams } from "@/types";
import type { BusinessType } from "@/types";

export function parseRestaurantSearchParams(
  searchParams: Record<string, string | string[] | undefined>,
): RestaurantSearchParams {
  const get = (key: string) => {
    const value = searchParams[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const businessType = get("businessType");
  const validBusinessTypes: BusinessType[] = [
    "full_service",
    "fast_casual",
    "bakery",
    "cafe",
    "food_truck",
    "pica_pollo",
    "catering",
  ];

  return {
    q: get("q"),
    city: get("city"),
    state: get("state"),
    zip: get("zip"),
    businessType: validBusinessTypes.includes(businessType as BusinessType)
      ? (businessType as BusinessType)
      : undefined,
    tag: get("tag"),
    direct: get("direct") === "true" ? true : undefined,
    verified: get("verified") === "true" ? true : undefined,
  };
}

export function describeSearchContext(params: RestaurantSearchParams): string {
  const parts: string[] = [];

  if (params.q) {
    parts.push(`matching “${params.q}”`);
  }

  if (params.city) {
    parts.push(`in ${params.city}`);
  }

  if (params.state) {
    parts.push(`(${params.state.toUpperCase()})`);
  }

  if (params.zip) {
    parts.push(`near ZIP ${params.zip}`);
  }

  if (params.businessType) {
    parts.push(`type: ${params.businessType.replaceAll("_", " ")}`);
  }

  if (params.tag) {
    parts.push(`tag: ${params.tag}`);
  }

  if (params.direct) {
    parts.push("with direct ordering");
  }

  if (params.verified) {
    parts.push("verified only");
  }

  return parts.length > 0 ? parts.join(" · ") : "all demo listings";
}
