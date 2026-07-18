export const SITE_NAME = "DominicanFood App";

export const SITE_TAGLINE = "Dominican food, wherever you are.";

export const SITE_DESCRIPTION =
  "Discover Dominican restaurants, bakeries, food trucks, and local favorites—and order through their official channels.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://dominicanfood.app";

/** Demo content must not be indexed in production until real data ships. */
export function shouldIndexDemoContent(): boolean {
  if (process.env.NODE_ENV !== "production") {
    return false;
  }

  return process.env.NEXT_PUBLIC_ALLOW_DEMO_INDEXING === "true";
}

export function getRobotsDirective(): string {
  return shouldIndexDemoContent()
    ? "index, follow"
    : "noindex, nofollow";
}

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL.replace(/\/$/, "")}${normalized}`;
}
