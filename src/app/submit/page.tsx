import type { Metadata } from "next";
import { SubmitRestaurantForm } from "@/components/forms/SubmitRestaurantForm";

export const metadata: Metadata = {
  title: "Add a restaurant",
  description:
    "Submit a missing Dominican restaurant, bakery, café, or food truck.",
};

export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-semibold text-navy">Add a restaurant</h1>
      <p className="mt-2 text-navy-soft">
        Know a Dominican spot we&apos;re missing? Tell us about it. No account
        required.
      </p>
      <div className="mt-6">
        <SubmitRestaurantForm />
      </div>
    </div>
  );
}
