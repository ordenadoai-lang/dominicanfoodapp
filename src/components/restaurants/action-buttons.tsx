import type { OutboundLink } from "@/types";
import type { PrimaryAction } from "@/features/restaurants/primary-action";
import { formatOutboundLinkLabel } from "@/features/restaurants/primary-action";
import { Button } from "@/components/ui/button";

export function ActionButtons({
  primaryAction,
  secondaryLinks,
}: {
  primaryAction: PrimaryAction;
  secondaryLinks: OutboundLink[];
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {primaryAction.href ? (
          <Button
            href={primaryAction.href}
            size="lg"
            {...(primaryAction.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {primaryAction.label}
          </Button>
        ) : (
          <Button size="lg" disabled>
            {primaryAction.label}
          </Button>
        )}
      </div>

      {secondaryLinks.length > 0 ? (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-foreground">More actions</h3>
          <div className="flex flex-wrap gap-2">
            {secondaryLinks.map((link) => (
              <Button
                key={link.id}
                href={link.url}
                variant="outline"
                size="sm"
                {...(link.type === "phone"
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
              >
                {formatOutboundLinkLabel(link)}
              </Button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
