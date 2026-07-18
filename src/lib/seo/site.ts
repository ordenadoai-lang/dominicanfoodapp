/**
 * Central place for the site's canonical base URL. Configure via
 * NEXT_PUBLIC_SITE_URL in production; falls back to localhost in development.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

/**
 * Whether the current deployment serves real, indexable data. The demo data
 * used in development must never be indexed in production.
 */
export const IS_INDEXABLE = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
