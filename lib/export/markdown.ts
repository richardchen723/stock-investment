import type { Idea, Memo } from "@/lib/types";

export function memoToMarkdown(idea: Idea, memo: Memo | null) {
  if (memo?.humanEditedMarkdown) {
    return memo.humanEditedMarkdown;
  }

  if (memo?.aiGeneratedMarkdown) {
    return memo.aiGeneratedMarkdown;
  }

  return [
    `# ${memo?.title ?? idea.title}`,
    "",
    `**Ticker:** ${idea.ticker ?? "TBD"}`,
    `**Company:** ${idea.companyName ?? "TBD"}`,
    `**Theme:** ${idea.theme ?? "Unassigned"}`,
    `**Status:** ${idea.status}`,
    "",
    "## Initial Thesis",
    "",
    idea.initialThesis ?? "No thesis entered yet.",
    "",
    "## Variant Perception",
    "",
    memo?.variantPerception ?? "Not written yet.",
    "",
    "## Risk / Reward",
    "",
    memo?.riskRewardSummary ?? "Not written yet.",
    "",
    "> Research assistance only. Not financial advice.",
  ].join("\n");
}
