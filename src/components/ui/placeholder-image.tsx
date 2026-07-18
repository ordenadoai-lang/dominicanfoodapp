import { cn } from "@/lib/utilities/cn";

export function PlaceholderImage({
  alt,
  className,
  seed = 1,
}: {
  alt: string;
  className?: string;
  seed?: number;
}) {
  return (
    <div
      aria-label={alt}
      role="img"
      className={cn(
        "relative overflow-hidden rounded-md border border-border bg-muted",
        className,
      )}
      style={{
        backgroundImage: `linear-gradient(135deg, color-mix(in srgb, var(--primary) 12%, white), color-mix(in srgb, var(--accent) 18%, white))`,
      }}
    >
      <div className="absolute inset-0 flex items-end p-3">
        <span className="rounded bg-card/90 px-2 py-1 text-xs font-medium text-muted-foreground">
          Photo coming soon
        </span>
      </div>
      <span className="sr-only">{alt}</span>
      <span className="sr-only">Placeholder variant {seed}</span>
    </div>
  );
}
