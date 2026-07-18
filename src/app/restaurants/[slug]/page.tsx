import { notFound } from "next/navigation";
import { ActionButtons } from "@/components/restaurants/action-buttons";
import { HoursDisplay } from "@/components/restaurants/hours-display";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import {
  formatBusinessType,
  formatLocationLine,
  formatPhoneDisplay,
} from "@/features/locations/format";
import {
  formatOutboundLinkLabel,
  selectPrimaryAction,
  selectSecondaryActions,
} from "@/features/restaurants/primary-action";
import { getRestaurantRepository } from "@/lib/data/restaurant-repository";
import { buildRestaurantJsonLd } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

type RestaurantProfilePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: RestaurantProfilePageProps) {
  const { slug } = await params;
  const listing = await getRestaurantRepository().getListingByRestaurantSlug(slug);

  if (!listing) {
    return createPageMetadata({
      title: "Restaurant not found",
      description: "The requested restaurant listing could not be found.",
      path: `/restaurants/${slug}`,
    });
  }

  return createPageMetadata({
    title: listing.restaurant.name,
    description: listing.restaurant.description,
    path: `/restaurants/${listing.restaurant.slug}`,
  });
}

export default async function RestaurantProfilePage({
  params,
}: RestaurantProfilePageProps) {
  const { slug } = await params;
  const listing = await getRestaurantRepository().getListingByRestaurantSlug(slug);

  if (!listing) {
    notFound();
  }

  const { restaurant, location, hours, outboundLinks, tags } = listing;
  const primaryAction = selectPrimaryAction(outboundLinks);
  const secondaryActions = selectSecondaryActions(outboundLinks, primaryAction);
  const orderingLinks = outboundLinks.filter(
    (link) =>
      link.active &&
      (link.type === "direct_ordering" || link.type === "third_party_ordering"),
  );

  const jsonLd = buildRestaurantJsonLd(listing);

  return (
    <div className="page-shell py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge>{formatBusinessType(restaurant.businessType)}</Badge>
              {restaurant.verificationStatus === "verified" ? (
                <Badge className="border-primary/20 bg-primary/5 text-primary">
                  Verified listing
                </Badge>
              ) : null}
              {restaurant.claimedStatus === "claimed" ? (
                <Badge>Claimed</Badge>
              ) : restaurant.claimedStatus === "pending" ? (
                <Badge>Claim pending</Badge>
              ) : (
                <Badge>Unclaimed</Badge>
              )}
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {restaurant.name}
            </h1>
            <p className="text-muted-foreground">
              {location.locationName ? `${location.locationName} · ` : ""}
              {formatLocationLine(location)}
            </p>
          </div>

          <PlaceholderImage
            alt={`${restaurant.name} placeholder`}
            className="aspect-[16/9] w-full"
          />

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-foreground">About</h2>
            <p className="text-sm leading-7 text-foreground">
              {restaurant.description}
            </p>
          </div>

          <ActionButtons
            primaryAction={primaryAction}
            secondaryLinks={secondaryActions}
          />

          {orderingLinks.length > 0 ? (
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">
                Ordering options
              </h2>
              <ul className="space-y-2 text-sm">
                {orderingLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      className="font-medium text-primary hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {formatOutboundLinkLabel(link)}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {tags.length > 0 ? (
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Badge key={tag.id}>{tag.name}</Badge>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="space-y-6">
          <section className="card-surface space-y-4 p-5">
            <h2 className="text-lg font-semibold text-foreground">Hours</h2>
            <HoursDisplay hours={hours} />
          </section>

          <section className="card-surface space-y-3 p-5 text-sm">
            <h2 className="text-lg font-semibold text-foreground">Contact</h2>
            {location.phone ? (
              <p>
                <span className="font-medium">Phone:</span>{" "}
                <a href={`tel:${location.phone}`} className="text-primary hover:underline">
                  {formatPhoneDisplay(location.phone)}
                </a>
              </p>
            ) : (
              <p className="text-muted-foreground">Phone not available.</p>
            )}
            {restaurant.websiteUrl ? (
              <p>
                <span className="font-medium">Website:</span>{" "}
                <a
                  href={restaurant.websiteUrl}
                  className="text-primary hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {restaurant.websiteUrl.replace(/^https?:\/\//, "")}
                </a>
              </p>
            ) : null}
            {restaurant.instagramUrl ? (
              <p>
                <span className="font-medium">Instagram:</span>{" "}
                <a
                  href={restaurant.instagramUrl}
                  className="text-primary hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View profile
                </a>
              </p>
            ) : null}
            {location.lastVerifiedAt ? (
              <p className="text-muted-foreground">
                Last verified{" "}
                {new Date(location.lastVerifiedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            ) : (
              <p className="text-muted-foreground">Verification date not available.</p>
            )}
          </section>

          <section className="card-surface space-y-3 p-5">
            <h2 className="text-lg font-semibold text-foreground">Listing tools</h2>
            <p className="text-sm text-muted-foreground">
              These owner tools are planned for a later phase and are not active
              in the foundation release.
            </p>
            <Button variant="outline" size="sm" disabled>
              Suggest an edit (coming soon)
            </Button>
            <Button variant="outline" size="sm" disabled>
              Claim this listing (coming soon)
            </Button>
          </section>
        </aside>
      </div>
    </div>
  );
}
