/**
 * Centralized action-selection logic.
 *
 * This is the single source of truth for deciding which actions a location
 * supports and which one is "primary". Do not duplicate this logic elsewhere.
 *
 * Preferred hierarchy:
 *   1. Active official direct-ordering link
 *   2. Active reservation link
 *   3. Directions
 *   4. Phone
 *   5. Restaurant website
 *   6. Instagram
 *   7. Clearly labeled third-party ordering channel
 */

import type { RestaurantLocation, ThirdPartyProvider } from "@/types";
import { THIRD_PARTY_LABELS } from "@/types";

export type ActionKind =
  | "direct_order"
  | "reservation"
  | "directions"
  | "phone"
  | "website"
  | "instagram"
  | "third_party_order";

export interface RestaurantAction {
  kind: ActionKind;
  /** User-facing label, e.g. "Order Direct" or "Order on DoorDash". */
  label: string;
  href: string;
  /** True only for restaurant-controlled ordering destinations. */
  isDirect: boolean;
  /** For third-party actions, which provider this links to. */
  provider?: ThirdPartyProvider;
  external: boolean;
}

function directionsHref(location: RestaurantLocation): string {
  const { street, city, state, zip } = location.address;
  const query = encodeURIComponent(`${street}, ${city}, ${state} ${zip}`);
  return `https://www.google.com/maps/dir/?api=1&destination=${query}`;
}

function telHref(phone: string): string {
  return `tel:${phone.replace(/[^0-9+]/g, "")}`;
}

/**
 * Returns every active action for a location, ordered by the preferred
 * hierarchy. Dead, invented, or unsupported actions are never returned.
 */
export function getAvailableActions(
  location: RestaurantLocation,
): RestaurantAction[] {
  const actions: RestaurantAction[] = [];
  const { ordering } = location;

  if (ordering.directOrderUrl) {
    actions.push({
      kind: "direct_order",
      label: "Order Direct",
      href: ordering.directOrderUrl,
      isDirect: true,
      external: true,
    });
  }

  if (ordering.reservationUrl) {
    actions.push({
      kind: "reservation",
      label: "Reserve a table",
      href: ordering.reservationUrl,
      isDirect: true,
      external: true,
    });
  }

  actions.push({
    kind: "directions",
    label: "Directions",
    href: directionsHref(location),
    isDirect: false,
    external: true,
  });

  if (location.phone) {
    actions.push({
      kind: "phone",
      label: "Call",
      href: telHref(location.phone),
      isDirect: false,
      external: false,
    });
  }

  if (location.website) {
    actions.push({
      kind: "website",
      label: "Website",
      href: location.website,
      isDirect: false,
      external: true,
    });
  }

  if (location.instagram) {
    actions.push({
      kind: "instagram",
      label: "Instagram",
      href: location.instagram,
      isDirect: false,
      external: true,
    });
  }

  for (const link of ordering.thirdParty) {
    actions.push({
      kind: "third_party_order",
      label: `Order on ${THIRD_PARTY_LABELS[link.provider]}`,
      href: link.url,
      isDirect: false,
      provider: link.provider,
      external: true,
    });
  }

  return actions;
}

/**
 * Returns the single most useful action for a location, or null if none are
 * available. Never returns a placeholder or unsupported action.
 */
export function getPrimaryAction(
  location: RestaurantLocation,
): RestaurantAction | null {
  return getAvailableActions(location)[0] ?? null;
}

/** True when a location has a restaurant-controlled ordering channel. */
export function hasDirectOrdering(location: RestaurantLocation): boolean {
  return Boolean(location.ordering.directOrderUrl);
}
