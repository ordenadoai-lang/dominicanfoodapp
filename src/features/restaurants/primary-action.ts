import type { OutboundLink } from "@/types";

export type PrimaryActionKind =
  | "direct_order"
  | "reservation"
  | "directions"
  | "phone"
  | "website"
  | "instagram"
  | "third_party_order"
  | "unavailable";

export interface PrimaryAction {
  kind: PrimaryActionKind;
  label: string;
  href: string | null;
  external: boolean;
  link: OutboundLink | null;
}

const THIRD_PARTY_MARKETPLACES = [
  "doordash",
  "uber eats",
  "ubereats",
  "grubhub",
  "postmates",
  "seamless",
];

function isThirdPartyMarketplace(link: OutboundLink): boolean {
  const haystack = `${link.provider ?? ""} ${link.label} ${link.url}`.toLowerCase();
  return THIRD_PARTY_MARKETPLACES.some((name) => haystack.includes(name));
}

function activeLinks(links: OutboundLink[]): OutboundLink[] {
  return [...links]
    .filter((link) => link.active)
    .sort((a, b) => a.priority - b.priority);
}

function pickByType(
  links: OutboundLink[],
  type: OutboundLink["type"],
): OutboundLink | null {
  return activeLinks(links).find((link) => link.type === type) ?? null;
}

function directOrderingLink(links: OutboundLink[]): OutboundLink | null {
  return (
    activeLinks(links).find(
      (link) =>
        link.type === "direct_ordering" &&
        link.isDirect &&
        !isThirdPartyMarketplace(link),
    ) ?? null
  );
}

function thirdPartyOrderingLink(links: OutboundLink[]): OutboundLink | null {
  return (
    activeLinks(links).find(
      (link) =>
        link.type === "third_party_ordering" || isThirdPartyMarketplace(link),
    ) ?? null
  );
}

function toAction(
  kind: PrimaryActionKind,
  label: string,
  link: OutboundLink | null,
  external = true,
): PrimaryAction {
  return {
    kind,
    label,
    href: link?.url ?? null,
    external,
    link,
  };
}

/**
 * Selects the best primary action for a location using centralized business rules.
 * Never labels a third-party marketplace as "Order Direct".
 */
export function selectPrimaryAction(links: OutboundLink[]): PrimaryAction {
  const direct = directOrderingLink(links);
  if (direct) {
    return toAction("direct_order", "Order Direct", direct);
  }

  const reservation = pickByType(links, "reservation");
  if (reservation) {
    return toAction("reservation", reservation.label || "Reserve a table", reservation);
  }

  const directions = pickByType(links, "directions");
  if (directions) {
    return toAction("directions", "Get directions", directions);
  }

  const phone = pickByType(links, "phone");
  if (phone) {
    return toAction("phone", "Call", phone, false);
  }

  const website = pickByType(links, "website");
  if (website) {
    return toAction("website", "Visit website", website);
  }

  const instagram = pickByType(links, "instagram");
  if (instagram) {
    return toAction("instagram", "View on Instagram", instagram);
  }

  const thirdParty = thirdPartyOrderingLink(links);
  if (thirdParty) {
    const provider = thirdParty.provider ?? thirdParty.label;
    return toAction(
      "third_party_order",
      provider.toLowerCase().includes("order")
        ? provider
        : `Order on ${provider}`,
      thirdParty,
    );
  }

  return {
    kind: "unavailable",
    label: "No ordering link available",
    href: null,
    external: false,
    link: null,
  };
}

export function selectSecondaryActions(
  links: OutboundLink[],
  primary: PrimaryAction,
): OutboundLink[] {
  const primaryId = primary.link?.id;

  return activeLinks(links).filter((link) => {
    if (link.id === primaryId) {
      return false;
    }

    if (
      link.type === "direct_ordering" &&
      (isThirdPartyMarketplace(link) || !link.isDirect)
    ) {
      return false;
    }

    return true;
  });
}

export function formatOutboundLinkLabel(link: OutboundLink): string {
  if (link.type === "direct_ordering" && link.isDirect) {
    return "Order Direct";
  }

  if (link.type === "third_party_ordering" || isThirdPartyMarketplace(link)) {
    const provider = link.provider ?? link.label;
    return provider.toLowerCase().includes("order")
      ? provider
      : `Order on ${provider}`;
  }

  return link.label;
}

export { isThirdPartyMarketplace };
