import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-cream bg-warm-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-navy-soft sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-navy">DominicanFood</span>
          <span>Dominican food, wherever you are.</span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-4">
          <Link href="/search" className="hover:text-blue">
            Search
          </Link>
          <Link href="/cities" className="hover:text-blue">
            Cities
          </Link>
          <Link href="/submit" className="hover:text-blue">
            Add a restaurant
          </Link>
        </nav>
        {/* Restrained, secondary Ordenado attribution. */}
        <span className="text-xs text-navy-soft/70">Powered by Ordenado</span>
      </div>
    </footer>
  );
}
