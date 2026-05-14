import type { Idea } from "@/lib/types";
import { clampScore } from "@/lib/utils";

export interface ScoreInputs {
  evidenceStrength: number;
  variantPerception: number;
  catalystClarity: number;
  businessSupplyChainImportance: number;
  valuationAttractiveness: number;
  downsideProtection: number;
  timingQuality: number;
  redFlagPenalty: number;
}

export interface AsymmetryInputs {
  upsidePotential: number;
  downsideProtection: number;
  catalystConvexity: number;
  optionality: number;
  lowCrowding: number;
}

export function calculateAiConvictionScore(input: ScoreInputs) {
  return clampScore(
    0.25 * input.evidenceStrength +
      0.15 * input.variantPerception +
      0.15 * input.catalystClarity +
      0.15 * input.businessSupplyChainImportance +
      0.1 * input.valuationAttractiveness +
      0.1 * input.downsideProtection +
      0.1 * input.timingQuality -
      input.redFlagPenalty,
  );
}

export function calculateAsymmetryScore(input: AsymmetryInputs) {
  return clampScore(
    0.35 * input.upsidePotential +
      0.25 * input.downsideProtection +
      0.15 * input.catalystConvexity +
      0.15 * input.optionality +
      0.1 * input.lowCrowding,
  );
}

export function getDisplayedConviction(idea: Idea) {
  if (idea.humanConvictionScore !== null) {
    return {
      score: idea.humanConvictionScore,
      source: "human-adjusted" as const,
    };
  }

  if (idea.aiConvictionScore !== null) {
    return {
      score: idea.aiConvictionScore,
      source: "AI-generated" as const,
    };
  }

  return {
    score: null,
    source: "unscored" as const,
  };
}

export function getFinalScore(idea: Idea) {
  return (
    idea.finalScore ??
    idea.humanConvictionScore ??
    idea.aiConvictionScore ??
    idea.asymmetryScore ??
    null
  );
}
