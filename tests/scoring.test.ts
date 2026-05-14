import { describe, expect, it } from "vitest";

import {
  calculateAiConvictionScore,
  calculateAsymmetryScore,
  getDisplayedConviction,
} from "@/lib/scoring/scoreIdea";
import type { Idea } from "@/lib/types";

const baseIdea: Idea = {
  id: "idea",
  userId: "user",
  title: "Test idea",
  ticker: null,
  companyName: null,
  assetType: "equity",
  exchange: null,
  theme: null,
  sector: null,
  geography: null,
  rawInput: null,
  sourceUrl: null,
  initialThesis: null,
  status: "new",
  priority: 3,
  aiConvictionScore: 62,
  humanConvictionScore: null,
  asymmetryScore: null,
  researchConfidenceScore: null,
  upsideScore: null,
  downsideRiskScore: null,
  evidenceStrengthScore: null,
  catalystClarityScore: null,
  crowdingRiskScore: null,
  timingRiskScore: null,
  balanceSheetRiskScore: null,
  dilutionRiskScore: null,
  finalScore: null,
  nextAction: null,
  invalidationTrigger: null,
  rejectionReason: null,
  createdAt: "2026-05-14T00:00:00.000Z",
  updatedAt: "2026-05-14T00:00:00.000Z",
};

describe("score utilities", () => {
  it("calculates conservative AI conviction with red-flag penalty", () => {
    expect(
      calculateAiConvictionScore({
        evidenceStrength: 80,
        variantPerception: 70,
        catalystClarity: 60,
        businessSupplyChainImportance: 90,
        valuationAttractiveness: 55,
        downsideProtection: 50,
        timingQuality: 65,
        redFlagPenalty: 15,
      }),
    ).toBe(55);
  });

  it("calculates asymmetry score from upside and downside inputs", () => {
    expect(
      calculateAsymmetryScore({
        upsidePotential: 80,
        downsideProtection: 60,
        catalystConvexity: 70,
        optionality: 75,
        lowCrowding: 50,
      }),
    ).toBe(70);
  });

  it("prefers human conviction over AI conviction for display", () => {
    expect(getDisplayedConviction(baseIdea)).toEqual({
      score: 62,
      source: "AI-generated",
    });
    expect(
      getDisplayedConviction({ ...baseIdea, humanConvictionScore: 74 }),
    ).toEqual({
      score: 74,
      source: "human-adjusted",
    });
  });
});
