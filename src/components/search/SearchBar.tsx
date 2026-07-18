import { BUSINESS_TYPE_LABELS } from "@/types";

interface SearchBarProps {
  action?: string;
  defaultQuery?: string;
  defaultBusinessType?: string;
  compact?: boolean;
}

/**
 * A server-rendered GET form. Submitting navigates to the search route with
 * typed query parameters, so search works without client-side JavaScript.
 */
export function SearchBar({
  action = "/search",
  defaultQuery = "",
  defaultBusinessType = "",
  compact = false,
}: SearchBarProps) {
  return (
    <form
      action={action}
      method="get"
      role="search"
      className={`flex w-full flex-col gap-3 sm:flex-row ${
        compact ? "" : "rounded-xl bg-white p-3 shadow-sm"
      }`}
    >
      <div className="flex-1">
        <label htmlFor="q" className="sr-only">
          Search by name, city, state, ZIP, or tag
        </label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={defaultQuery}
          placeholder="Restaurant, city, state, ZIP, or dish…"
          className="w-full rounded-lg border border-navy/20 bg-warm-white px-4 py-3 text-navy placeholder:text-navy-soft/60 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30"
        />
      </div>

      <div className="sm:w-52">
        <label htmlFor="type" className="sr-only">
          Business type
        </label>
        <select
          id="type"
          name="type"
          defaultValue={defaultBusinessType}
          className="w-full rounded-lg border border-navy/20 bg-warm-white px-4 py-3 text-navy focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30"
        >
          <option value="">All types</option>
          {Object.entries(BUSINESS_TYPE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="rounded-lg bg-blue px-6 py-3 font-medium text-warm-white hover:bg-blue-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
      >
        Search
      </button>
    </form>
  );
}
