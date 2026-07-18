import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="page-shell flex flex-col items-start gap-4 py-16">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
        404
      </p>
      <h1 className="text-3xl font-semibold text-foreground">Page not found</h1>
      <p className="max-w-xl text-sm text-muted-foreground">
        The page you requested is not available. If you were looking for a
        restaurant listing, it may not exist in the current demo dataset.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button href="/restaurants">Browse restaurants</Button>
        <Link href="/" className="text-sm font-medium text-primary hover:underline">
          Back to home
        </Link>
      </div>
    </div>
  );
}
