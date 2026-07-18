/**
 * Typed analytics interface for meaningful product actions.
 *
 * Analytics must never block navigation to the restaurant, and must not add
 * invasive tracking or fingerprinting. In development this simply logs to the
 * console; a real sink can be wired in later without changing call sites.
 */

export type AnalyticsEvent =
  | { name: "search_performed"; query?: string; resultCount: number }
  | { name: "restaurant_profile_viewed"; locationSlug: string }
  | { name: "direct_order_clicked"; locationSlug: string }
  | { name: "third_party_order_clicked"; locationSlug: string; provider: string }
  | { name: "directions_clicked"; locationSlug: string }
  | { name: "phone_clicked"; locationSlug: string }
  | { name: "website_clicked"; locationSlug: string }
  | { name: "instagram_clicked"; locationSlug: string }
  | { name: "restaurant_submission_started" }
  | { name: "restaurant_submission_completed" }
  | { name: "claim_started"; locationSlug: string }
  | { name: "edit_suggested"; locationSlug: string };

export function trackEvent(event: AnalyticsEvent): void {
  if (process.env.NODE_ENV !== "production") {
    console.debug("[analytics]", event.name, event);
  }
  // Intentionally non-blocking: no awaiting, no navigation interference.
}
