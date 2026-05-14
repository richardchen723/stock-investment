import { Badge } from "@/components/ui/badge";
import { evidenceDirectionLabels } from "@/lib/constants";
import type { EvidenceDirection } from "@/lib/types";

const toneByDirection: Record<
  EvidenceDirection,
  Parameters<typeof Badge>[0]["tone"]
> = {
  supports: "emerald",
  contradicts: "rose",
  neutral: "muted",
};

export function EvidenceDirectionBadge({
  direction,
}: {
  direction: EvidenceDirection;
}) {
  return (
    <Badge tone={toneByDirection[direction]}>
      {evidenceDirectionLabels[direction]}
    </Badge>
  );
}
