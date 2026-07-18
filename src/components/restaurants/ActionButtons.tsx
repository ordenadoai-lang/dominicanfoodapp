"use client";

import type { RestaurantAction } from "@/lib/actions/primary-action";
import { trackEvent } from "@/lib/analytics";

interface ActionButtonsProps {
  locationSlug: string;
  actions: RestaurantAction[];
  /** When true, only the primary action is emphasized. */
  emphasizePrimary?: boolean;
}

function trackAction(locationSlug: string, action: RestaurantAction): void {
  switch (action.kind) {
    case "direct_order":
    case "reservation":
      trackEvent({ name: "direct_order_clicked", locationSlug });
      break;
    case "third_party_order":
      trackEvent({
        name: "third_party_order_clicked",
        locationSlug,
        provider: action.provider ?? "unknown",
      });
      break;
    case "directions":
      trackEvent({ name: "directions_clicked", locationSlug });
      break;
    case "phone":
      trackEvent({ name: "phone_clicked", locationSlug });
      break;
    case "website":
      trackEvent({ name: "website_clicked", locationSlug });
      break;
    case "instagram":
      trackEvent({ name: "instagram_clicked", locationSlug });
      break;
  }
}

function classesFor(action: RestaurantAction, isPrimary: boolean): string {
  const base =
    "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";
  if (isPrimary && action.isDirect) {
    return `${base} bg-blue text-warm-white hover:bg-blue-dark`;
  }
  if (isPrimary) {
    return `${base} bg-navy text-warm-white hover:bg-navy-soft`;
  }
  return `${base} border border-navy/20 bg-warm-white text-navy hover:border-blue hover:text-blue`;
}

export function ActionButtons({
  locationSlug,
  actions,
  emphasizePrimary = true,
}: ActionButtonsProps) {
  if (actions.length === 0) {
    return (
      <p className="text-sm text-navy-soft">
        No active actions available for this location yet.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action, index) => {
        const isPrimary = emphasizePrimary && index === 0;
        return (
          <a
            key={`${action.kind}-${index}`}
            href={action.href}
            className={classesFor(action, isPrimary)}
            target={action.external ? "_blank" : undefined}
            rel={action.external ? "noopener noreferrer" : undefined}
            onClick={() => trackAction(locationSlug, action)}
          >
            {action.label}
          </a>
        );
      })}
    </div>
  );
}
