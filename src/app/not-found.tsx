import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-navy">Page not found</h1>
      <p className="text-navy-soft">
        We couldn&apos;t find what you were looking for.
      </p>
      <Link
        href="/"
        className="rounded-full bg-blue px-6 py-3 font-medium text-warm-white hover:bg-blue-dark"
      >
        Back home
      </Link>
    </div>
  );
}
