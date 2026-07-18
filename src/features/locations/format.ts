export const BUSINESS_TYPE_LABELS = {
  full_service: "Full-service restaurant",
  fast_casual: "Fast casual",
  bakery: "Bakery",
  cafe: "Café",
  food_truck: "Food truck",
  pica_pollo: "Pica pollo",
  catering: "Catering",
} as const;

export function formatBusinessType(type: keyof typeof BUSINESS_TYPE_LABELS): string {
  return BUSINESS_TYPE_LABELS[type];
}

export function slugifyCity(city: string): string {
  return city.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function formatLocationLine(location: {
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
}): string {
  return `${location.addressLine1}, ${location.city}, ${location.state} ${location.postalCode}`;
}

export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    const local = digits.slice(1);
    return `(${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return phone;
}

export function formatDayLabel(day: string): string {
  return day.charAt(0).toUpperCase() + day.slice(1);
}

export function formatTime(time: string | null): string {
  if (!time) {
    return "";
  }

  const [hourPart, minutePart] = time.split(":");
  const hour = Number(hourPart);
  const minute = Number(minutePart);
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minute.toString().padStart(2, "0")} ${period}`;
}
