"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { BUSINESS_TYPES } from "@/types";
import { BUSINESS_TYPE_LABELS } from "@/features/locations/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { UseLocationButton } from "@/components/search/use-location-button";

export function SearchForm({
  initialQuery = "",
  initialBusinessType = "",
  compact = false,
}: {
  initialQuery?: string;
  initialBusinessType?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [businessType, setBusinessType] = useState(initialBusinessType);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();

    if (query.trim()) {
      params.set("q", query.trim());
    }

    if (businessType) {
      params.set("businessType", businessType);
    }

    const suffix = params.toString();
    router.push(suffix ? `/restaurants?${suffix}` : "/restaurants");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={compact ? "space-y-3" : "card-surface space-y-4 p-4 sm:p-5"}
    >
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="block space-y-1.5 sm:col-span-2">
          <span className="text-sm font-medium text-foreground">
            Search restaurants, cities, ZIP codes, or food tags
          </span>
          <Input
            name="q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try mangú, Miami, 10040, bakery..."
            autoComplete="off"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-foreground">Business type</span>
          <Select
            name="businessType"
            value={businessType}
            onChange={(event) => setBusinessType(event.target.value)}
          >
            <option value="">Any type</option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {BUSINESS_TYPE_LABELS[type]}
              </option>
            ))}
          </Select>
        </label>

        <div className="flex items-end">
          <Button type="submit" size="lg" className="w-full">
            Search
          </Button>
        </div>
      </div>

      <UseLocationButton />
    </form>
  );
}
