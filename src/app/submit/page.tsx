import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Add a missing restaurant",
  description:
    "Tell us about a Dominican food business that should be listed in DominicanFood App.",
  path: "/submit",
});

export default function SubmitPage() {
  return (
    <div className="page-shell py-8 sm:py-10">
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="space-y-2">
          <h1 className="section-heading">Add a missing restaurant</h1>
          <p className="section-copy">
            Help us grow the directory by sharing a Dominican restaurant, bakery,
            café, food truck, or caterer that should be listed.
          </p>
        </div>

        <div className="card-surface space-y-4 p-6">
          <p className="text-sm text-muted-foreground">
            Submission persistence is not connected in this foundation phase. The
            form below is a placeholder showing the intended public flow.
          </p>

          <form className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">Restaurant name</span>
              <input
                disabled
                className="w-full rounded-md border border-border bg-muted px-3 py-2 text-sm"
                placeholder="Business name"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">City and state</span>
              <input
                disabled
                className="w-full rounded-md border border-border bg-muted px-3 py-2 text-sm"
                placeholder="City, ST"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">Website or Instagram</span>
              <input
                disabled
                className="w-full rounded-md border border-border bg-muted px-3 py-2 text-sm"
                placeholder="https://"
              />
            </label>
            <Button type="button" disabled>
              Submit listing (coming soon)
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
