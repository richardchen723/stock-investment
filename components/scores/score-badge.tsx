import { Badge } from "@/components/ui/badge";
import { scoreBands } from "@/lib/constants";

export function ScoreBadge({
  score,
  label,
}: {
  score: number | null;
  label?: string;
}) {
  if (score === null) {
    return <Badge tone="muted">{label ? `${label}: ` : ""}Unscored</Badge>;
  }

  const band = scoreBands.find((item) => score >= item.min) ?? scoreBands.at(-1);
  return (
    <Badge tone={band?.tone ?? "muted"}>
      {label ? `${label}: ` : ""}
      {score}
      {band ? ` · ${band.label}` : null}
    </Badge>
  );
}
