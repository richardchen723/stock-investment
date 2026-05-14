import { statusLabels } from "@/lib/constants";
import type { Idea } from "@/lib/types";
import { csvEscape } from "@/lib/utils";

export function ideasToCsv(ideas: Idea[]) {
  const headers = [
    "Title",
    "Ticker",
    "Company",
    "Theme",
    "Status",
    "AI Conviction",
    "Human Conviction",
    "Asymmetry",
    "Research Confidence",
    "Priority",
    "Next Action",
    "Updated At",
  ];

  const rows = ideas.map((idea) => [
    idea.title,
    idea.ticker,
    idea.companyName,
    idea.theme,
    statusLabels[idea.status],
    idea.aiConvictionScore,
    idea.humanConvictionScore,
    idea.asymmetryScore,
    idea.researchConfidenceScore,
    idea.priority,
    idea.nextAction,
    idea.updatedAt,
  ]);

  return [headers, ...rows]
    .map((row) => row.map((value) => csvEscape(value)).join(","))
    .join("\n");
}
