import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "For restaurants",
  description:
    "Learn how Dominican restaurants can claim listings and keep official ordering channels up to date.",
  path: "/for-restaurants",
});

export default function ForRestaurantsPage() {
  return (
    <div className="page-shell py-8 sm:py-10">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-3">
          <h1 className="section-heading">For restaurants</h1>
          <p className="section-copy">
            DominicanFood App is a discovery directory. Restaurants are included
            whether or not they use Ordenado, and listings are not secretly
            favored based on platform affiliation.
          </p>
        </div>

        <section className="card-surface space-y-3 p-6">
          <h2 className="text-xl font-semibold text-foreground">What you can do soon</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>Claim your listing and verify ownership.</li>
            <li>Update hours, phone, and official ordering links.</li>
            <li>Highlight direct ordering when you control the destination.</li>
            <li>Suggest corrections without waiting for a full account setup.</li>
          </ul>
        </section>

        <section className="card-surface space-y-3 p-6">
          <h2 className="text-xl font-semibold text-foreground">Official channels matter</h2>
          <p className="text-sm text-muted-foreground">
            We prioritize the restaurant&apos;s own ordering, reservation, and contact
            destinations. Third-party marketplaces may appear, but they are always
            labeled clearly and never shown as direct ordering.
          </p>
        </section>

        <div className="flex flex-wrap gap-3">
          <Button disabled>Claim a listing (coming soon)</Button>
          <Button href="/submit" variant="outline">
            Suggest a new listing
          </Button>
        </div>
      </div>
    </div>
  );
}
