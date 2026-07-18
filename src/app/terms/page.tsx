import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Terms",
  description: "Terms of use placeholder for DominicanFood App.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="page-shell py-8 sm:py-10">
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="section-heading">Terms</h1>
        <p className="text-sm text-muted-foreground">
          This is a minimal placeholder terms page for the foundation phase. Final
          terms will be published before public launch.
        </p>
      </div>
    </div>
  );
}
