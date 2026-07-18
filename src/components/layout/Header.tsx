import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-cream bg-warm-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-navy"
          aria-label="DominicanFood App home"
        >
          <span
            aria-hidden
            className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-navy text-lg font-bold text-warm-white"
          >
            DF
          </span>
          <span className="text-lg font-semibold tracking-tight">
            DominicanFood
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-5 text-sm font-medium">
          <Link href="/search" className="text-navy hover:text-blue">
            Search
          </Link>
          <Link href="/cities" className="text-navy hover:text-blue">
            Cities
          </Link>
          <Link
            href="/submit"
            className="rounded-full bg-blue px-4 py-2 text-warm-white hover:bg-blue-dark"
          >
            Add a restaurant
          </Link>
        </nav>
      </div>
    </header>
  );
}
