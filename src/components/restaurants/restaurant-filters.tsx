"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { BUSINESS_TYPES } from "@/types";
import { BUSINESS_TYPE_LABELS } from "@/features/locations/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export function RestaurantFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    router.push(`/restaurants?${params.toString()}`);
  }

  function handleReset() {
    router.push("/restaurants");
  }

  return (
    <aside className="card-surface space-y-4 p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-foreground">Filters</h2>
        <Button type="button" variant="ghost" size="sm" onClick={handleReset}>
          Reset
        </Button>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">Search</span>
        <Input
          defaultValue={searchParams.get("q") ?? ""}
          placeholder="Name, tag, or keyword"
          onBlur={(event) => updateParam("q", event.target.value.trim())}
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">City</span>
        <Input
          defaultValue={searchParams.get("city") ?? ""}
          placeholder="City"
          onBlur={(event) => updateParam("city", event.target.value.trim())}
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">State</span>
        <Input
          defaultValue={searchParams.get("state") ?? ""}
          placeholder="NY"
          onBlur={(event) => updateParam("state", event.target.value.trim())}
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">ZIP code</span>
        <Input
          defaultValue={searchParams.get("zip") ?? ""}
          placeholder="10040"
          onBlur={(event) => updateParam("zip", event.target.value.trim())}
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">Business type</span>
        <Select
          value={searchParams.get("businessType") ?? ""}
          onChange={(event) => updateParam("businessType", event.target.value)}
        >
          <option value="">Any type</option>
          {BUSINESS_TYPES.map((type) => (
            <option key={type} value={type}>
              {BUSINESS_TYPE_LABELS[type]}
            </option>
          ))}
        </Select>
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">Tag</span>
        <Input
          defaultValue={searchParams.get("tag") ?? ""}
          placeholder="mangu"
          onBlur={(event) => updateParam("tag", event.target.value.trim())}
        />
      </label>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={searchParams.get("direct") === "true"}
          onChange={(event) =>
            updateParam("direct", event.target.checked ? "true" : "")
          }
        />
        Direct ordering available
      </label>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={searchParams.get("verified") === "true"}
          onChange={(event) =>
            updateParam("verified", event.target.checked ? "true" : "")
          }
        />
        Verified listings only
      </label>
    </aside>
  );
}
