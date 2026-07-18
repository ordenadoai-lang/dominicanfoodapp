"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function UseLocationButton() {
  const [status, setStatus] = useState<"idle" | "unavailable">("idle");

  function handleClick() {
    setStatus("unavailable");
  }

  return (
    <div className="flex flex-col gap-2 rounded-md border border-dashed border-border bg-muted/60 p-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-medium text-foreground">Use my location</p>
        <p className="text-xs text-muted-foreground">
          {status === "unavailable"
            ? "Location search is not connected yet in this foundation phase."
            : "Find listings near you once location search is enabled."}
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleClick}
        aria-describedby="location-status"
      >
        Use my location
      </Button>
      <span id="location-status" className="sr-only">
        Location feature not yet connected
      </span>
    </div>
  );
}
