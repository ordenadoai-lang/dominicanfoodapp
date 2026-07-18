import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Learn about DominicanFood App, a discovery directory for Dominican food businesses in the United States.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="page-shell py-8 sm:py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="space-y-3">
          <h1 className="section-heading">About DominicanFood App</h1>
          <p className="section-copy">
            DominicanFood App helps people discover Dominican restaurants, bakeries,
            cafés, food trucks, pica pollos, caterers, and other Dominican food
            businesses across the United States.
          </p>
        </div>

        <section className="card-surface space-y-3 p-6 text-sm text-muted-foreground">
          <h2 className="text-lg font-semibold text-foreground">What we are building</h2>
          <p>
            A warm, trustworthy, food-focused directory that moves diners to each
            restaurant&apos;s best available channel. This is not a delivery
            marketplace, and we do not process checkout, payments, or driver
            dispatch in the initial product.
          </p>
          <p>
            Ordenado provides restaurant technology behind the scenes, but the
            consumer experience stays centered on Dominican food discovery.
          </p>
        </section>

        <section className="card-surface space-y-3 p-6 text-sm text-muted-foreground">
          <h2 className="text-lg font-semibold text-foreground">Foundation phase note</h2>
          <p>
            The current site uses fictional demo data for architecture and design
            validation. Search, claim, edit, and submission flows are intentionally
            limited until database-backed persistence is connected.
          </p>
        </section>
      </div>
    </div>
  );
}
