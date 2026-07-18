"use client";

import { useState } from "react";
import { BUSINESS_TYPE_LABELS } from "@/types";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "submitted";

export function SubmitRestaurantForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Persistence is not configured in this environment, so we do not pretend
    // the submission was saved.
    trackEvent({ name: "restaurant_submission_started" });
    setStatus("submitted");
  }

  if (status === "submitted") {
    return (
      <div
        role="status"
        className="rounded-lg border border-blue/30 bg-blue/5 p-6"
      >
        <h2 className="text-lg font-semibold text-navy">Thanks!</h2>
        <p className="mt-2 text-navy-soft">
          Your submission was received in this demo. Persistence is not yet
          connected in this environment, so nothing has been saved to a
          database.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 rounded-full border border-navy/20 px-4 py-2 text-sm font-medium text-navy hover:border-blue"
        >
          Submit another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-navy">
          Restaurant name
        </label>
        <input
          id="name"
          name="name"
          required
          className="w-full rounded-lg border border-navy/20 bg-warm-white px-4 py-2.5 text-navy focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="city" className="mb-1 block text-sm font-medium text-navy">
            City
          </label>
          <input
            id="city"
            name="city"
            required
            className="w-full rounded-lg border border-navy/20 bg-warm-white px-4 py-2.5 text-navy focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30"
          />
        </div>
        <div>
          <label htmlFor="state" className="mb-1 block text-sm font-medium text-navy">
            State
          </label>
          <input
            id="state"
            name="state"
            required
            className="w-full rounded-lg border border-navy/20 bg-warm-white px-4 py-2.5 text-navy focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30"
          />
        </div>
      </div>

      <div>
        <label htmlFor="business_type" className="mb-1 block text-sm font-medium text-navy">
          Business type
        </label>
        <select
          id="business_type"
          name="business_type"
          className="w-full rounded-lg border border-navy/20 bg-warm-white px-4 py-2.5 text-navy focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30"
        >
          {Object.entries(BUSINESS_TYPE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="self-start rounded-full bg-blue px-6 py-3 font-medium text-warm-white hover:bg-blue-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
      >
        Submit restaurant
      </button>
    </form>
  );
}
