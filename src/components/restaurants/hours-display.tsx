import type { BusinessHours } from "@/types";
import { formatDayLabel, formatTime } from "@/features/locations/format";

export function HoursDisplay({ hours }: { hours: BusinessHours[] }) {
  const ordered = [...hours].sort((a, b) => {
    const order = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday",
    ];
    return order.indexOf(a.dayOfWeek) - order.indexOf(b.dayOfWeek);
  });

  return (
    <dl className="space-y-2 text-sm">
      {ordered.map((entry) => (
        <div key={entry.id} className="flex items-start justify-between gap-4">
          <dt className="font-medium text-foreground">{formatDayLabel(entry.dayOfWeek)}</dt>
          <dd className="text-right text-muted-foreground">
            {entry.closed
              ? "Closed"
              : `${formatTime(entry.opensAt)} – ${formatTime(entry.closesAt)}`}
          </dd>
        </div>
      ))}
    </dl>
  );
}
