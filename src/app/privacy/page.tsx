import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Privacy",
  description: "Privacy policy placeholder for DominicanFood App.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="page-shell py-8 sm:py-10">
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="section-heading">Privacy</h1>
        <p className="text-sm text-muted-foreground">
          This is a minimal placeholder privacy notice for the foundation phase.
          A full policy will be published before consumer data collection begins.
        </p>
      </div>
    </div>
  );
}
