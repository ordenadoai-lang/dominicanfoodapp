import Link from "next/link";
import type { RestaurantListing } from "@/types";
import {
  formatBusinessType,
  formatLocationLine,
} from "@/features/locations/format";
import {
  selectPrimaryAction,
} from "@/features/restaurants/primary-action";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlaceholderImage } from "@/components/ui/placeholder-image";

export function RestaurantCard({ listing }: { listing: RestaurantListing }) {
  const { restaurant, location, tags } = listing;
  const primaryAction = selectPrimaryAction(listing.outboundLinks);

  return (
    <article className="card-surface flex h-full flex-col overflow-hidden">
      <PlaceholderImage
        alt={`${restaurant.name} placeholder`}
        className="aspect-[16/10] w-full rounded-none border-0 border-b border-border"
        seed={restaurant.slug.length}
      />

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-foreground">
            <Link
              href={`/restaurants/${restaurant.slug}`}
              className="hover:text-primary"
            >
              {restaurant.name}
            </Link>
          </h2>
          <p className="text-sm text-muted-foreground">
            {formatBusinessType(restaurant.businessType)} · {location.city},{" "}
            {location.state}
          </p>
          <p className="text-sm text-muted-foreground">
            {formatLocationLine(location)}
          </p>
        </div>

        <p className="line-clamp-2 text-sm text-foreground">
          {restaurant.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 3).map((tag) => (
            <Badge key={tag.id}>{tag.name}</Badge>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Button href={`/restaurants/${restaurant.slug}`} variant="outline" size="sm">
            View details
          </Button>
          {primaryAction.href ? (
            <Button
              href={primaryAction.href}
              size="sm"
              {...(primaryAction.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {primaryAction.label}
            </Button>
          ) : (
            <Button size="sm" disabled>
              {primaryAction.label}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
