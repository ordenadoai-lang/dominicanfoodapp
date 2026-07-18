/**
 * Small helpers to safely read untrusted query/route parameters.
 */

import type { BusinessType } from "@/types";
import { BUSINESS_TYPE_LABELS } from "@/types";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function firstString(
  value: string | string[] | undefined,
): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();
  return trimmed ? trimmed : undefined;
}

export function parseBusinessType(
  value: string | string[] | undefined,
): BusinessType | undefined {
  const raw = firstString(value);
  if (raw && raw in BUSINESS_TYPE_LABELS) {
    return raw as BusinessType;
  }
  return undefined;
}
