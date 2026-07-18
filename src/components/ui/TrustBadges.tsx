import type { RestaurantLocation } from "@/types";
import { hasDirectOrdering } from "@/lib/actions/primary-action";

interface BadgeProps {
  children: React.ReactNode;
  tone: "verified" | "claimed" | "neutral" | "direct";
}

const toneClasses: Record<BadgeProps["tone"], string> = {
  verified: "bg-blue/10 text-blue-dark",
  claimed: "bg-navy/10 text-navy",
  neutral: "bg-cream text-navy-soft",
  direct: "bg-yellow/25 text-navy",
};

function Badge({ children, tone }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}

/**
 * Renders honest trust badges for a location. Never implies that unverified
 * information has been confirmed.
 */
export function TrustBadges({ location }: { location: RestaurantLocation }) {
  return (
    <div className="flex flex-wrap gap-2">
      {location.claimStatus === "verified" && <Badge tone="verified">Verified</Badge>}
      {location.claimStatus === "claimed" && <Badge tone="claimed">Claimed</Badge>}
      {location.claimStatus === "unclaimed" && (
        <Badge tone="neutral">Unclaimed</Badge>
      )}
      {hasDirectOrdering(location) && (
        <Badge tone="direct">Direct ordering available</Badge>
      )}
    </div>
  );
}
