import { describe, expect, it } from "vitest";

import { ideasToCsv } from "@/lib/export/csv";
import type { Idea } from "@/lib/types";

const idea: Idea = {
  id: "idea",
  userId: "user",
  title: "Comma, quoted idea",
  ticker: "TST",
  companyName: "Test Co",
  assetType: "equity",
  exchange: null,
  theme: "Other",
  sector: null,
  geography: null,
  rawInput: null,
  sourceUrl: null,
  initialThesis: null,
  status: "new",
  priority: 3,
  aiConvictionScore: 70,
  humanConvictionScore: null,
  asymmetryScore: 65,
  researchConfidenceScore: 55,
  upsideScore: null,
  downsideRiskScore: null,
  evidenceStrengthScore: null,
  catalystClarityScore: null,
  crowdingRiskScore: null,
  timingRiskScore: null,
  balanceSheetRiskScore: null,
  dilutionRiskScore: null,
  finalScore: null,
  nextAction: "Verify \"primary\" source",
  invalidationTrigger: null,
  rejectionReason: null,
  createdAt: "2026-05-14T00:00:00.000Z",
  updatedAt: "2026-05-14T00:00:00.000Z",
};

describe("CSV export", () => {
  it("escapes commas and quotes", () => {
    const csv = ideasToCsv([idea]);
    expect(csv).toContain('"Comma, quoted idea"');
    expect(csv).toContain('"Verify ""primary"" source"');
  });
});
