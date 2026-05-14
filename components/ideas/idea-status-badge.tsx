import { Badge } from "@/components/ui/badge";
import { statusLabels } from "@/lib/constants";
import type { IdeaStatus } from "@/lib/types";

const toneByStatus: Record<IdeaStatus, Parameters<typeof Badge>[0]["tone"]> = {
  new: "sky",
  researching: "amber",
  needs_review: "orange",
  watchlist: "emerald",
  active: "default",
  rejected: "rose",
  archived: "muted",
};

export function IdeaStatusBadge({ status }: { status: IdeaStatus }) {
  return <Badge tone={toneByStatus[status]}>{statusLabels[status]}</Badge>;
}
