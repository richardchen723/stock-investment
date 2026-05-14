"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  createCatalyst,
  createDocument,
  createEvidenceItem,
  createIdea,
  deleteCatalyst,
  deleteDocument,
  deleteEvidenceItem,
  deleteIdea,
  deleteWatchlistItem,
  updateCatalyst,
  updateEvidenceItem,
  updateIdea,
  updateMemo,
  upsertWatchlistItem,
} from "@/lib/db/repository";
import type {
  CatalystStatus,
  CatalystType,
  EvidenceDirection,
  HumanReviewStatus,
  IdeaStatus,
  SourceType,
} from "@/lib/types";
import { clampScore, emptyToNull, integerOrDefault, numberOrNull } from "@/lib/utils";

function parseIdeaForm(formData: FormData) {
  return {
    title: String(formData.get("title") ?? "").trim(),
    ticker: emptyToNull(formData.get("ticker")),
    companyName: emptyToNull(formData.get("companyName")),
    assetType: emptyToNull(formData.get("assetType")) ?? "equity",
    exchange: emptyToNull(formData.get("exchange")),
    theme: emptyToNull(formData.get("theme")),
    sector: emptyToNull(formData.get("sector")),
    geography: emptyToNull(formData.get("geography")),
    rawInput: emptyToNull(formData.get("rawInput")),
    sourceUrl: emptyToNull(formData.get("sourceUrl")),
    initialThesis: emptyToNull(formData.get("initialThesis")),
    status: String(formData.get("status") ?? "new") as IdeaStatus,
    priority: integerOrDefault(formData.get("priority"), 3),
    aiConvictionScore: clampScore(numberOrNull(formData.get("aiConvictionScore"))),
    humanConvictionScore: clampScore(
      numberOrNull(formData.get("humanConvictionScore")),
    ),
    asymmetryScore: clampScore(numberOrNull(formData.get("asymmetryScore"))),
    researchConfidenceScore: clampScore(
      numberOrNull(formData.get("researchConfidenceScore")),
    ),
    upsideScore: clampScore(numberOrNull(formData.get("upsideScore"))),
    downsideRiskScore: clampScore(numberOrNull(formData.get("downsideRiskScore"))),
    evidenceStrengthScore: clampScore(
      numberOrNull(formData.get("evidenceStrengthScore")),
    ),
    catalystClarityScore: clampScore(
      numberOrNull(formData.get("catalystClarityScore")),
    ),
    crowdingRiskScore: clampScore(numberOrNull(formData.get("crowdingRiskScore"))),
    timingRiskScore: clampScore(numberOrNull(formData.get("timingRiskScore"))),
    balanceSheetRiskScore: clampScore(
      numberOrNull(formData.get("balanceSheetRiskScore")),
    ),
    dilutionRiskScore: clampScore(numberOrNull(formData.get("dilutionRiskScore"))),
    finalScore: clampScore(numberOrNull(formData.get("finalScore"))),
    nextAction: emptyToNull(formData.get("nextAction")),
    invalidationTrigger: emptyToNull(formData.get("invalidationTrigger")),
    rejectionReason: emptyToNull(formData.get("rejectionReason")),
  };
}

export async function createIdeaAction(formData: FormData) {
  const input = parseIdeaForm(formData);
  if (!input.title) {
    throw new Error("Title is required.");
  }

  const idea = await createIdea(input);
  revalidatePath("/dashboard");
  revalidatePath("/ideas");
  redirect(`/ideas/${idea.id}`);
}

export async function updateIdeaAction(id: string, formData: FormData) {
  const input = parseIdeaForm(formData);
  if (!input.title) {
    throw new Error("Title is required.");
  }

  await updateIdea(id, input);
  revalidatePath("/dashboard");
  revalidatePath("/ideas");
  revalidatePath(`/ideas/${id}`);
  redirect(`/ideas/${id}`);
}

export async function deleteIdeaAction(id: string) {
  await deleteIdea(id);
  revalidatePath("/dashboard");
  revalidatePath("/ideas");
  redirect("/ideas");
}

export async function updateMemoAction(ideaId: string, formData: FormData) {
  await updateMemo(ideaId, {
    title: emptyToNull(formData.get("title")),
    oneSentenceThesis: emptyToNull(formData.get("oneSentenceThesis")),
    variantPerception: emptyToNull(formData.get("variantPerception")),
    whyNow: emptyToNull(formData.get("whyNow")),
    businessSummary: emptyToNull(formData.get("businessSummary")),
    supplyChainContext: emptyToNull(formData.get("supplyChainContext")),
    bullCase: emptyToNull(formData.get("bullCase")),
    bearCase: emptyToNull(formData.get("bearCase")),
    riskRewardSummary: emptyToNull(formData.get("riskRewardSummary")),
    valuationNotes: emptyToNull(formData.get("valuationNotes")),
    catalystSummary: emptyToNull(formData.get("catalystSummary")),
    invalidationTrigger: emptyToNull(formData.get("invalidationTrigger")),
    humanEditedMarkdown: emptyToNull(formData.get("humanEditedMarkdown")),
  });
  revalidatePath(`/ideas/${ideaId}`);
  revalidatePath(`/ideas/${ideaId}/memo`);
}

function parseEvidenceForm(formData: FormData) {
  return {
    ideaId: String(formData.get("ideaId") ?? ""),
    sourceTitle: emptyToNull(formData.get("sourceTitle")),
    sourceUrl: emptyToNull(formData.get("sourceUrl")),
    sourceType: String(formData.get("sourceType") ?? "other") as SourceType,
    publishedDate: emptyToNull(formData.get("publishedDate")),
    evidenceDirection: String(
      formData.get("evidenceDirection") ?? "neutral",
    ) as EvidenceDirection,
    summary: String(formData.get("summary") ?? "").trim(),
    excerpt: emptyToNull(formData.get("excerpt")),
    reliabilityScore: clampScore(numberOrNull(formData.get("reliabilityScore"))),
    strengthScore: clampScore(numberOrNull(formData.get("strengthScore"))),
    notes: emptyToNull(formData.get("notes")),
    humanReviewStatus: String(
      formData.get("humanReviewStatus") ?? "unreviewed",
    ) as HumanReviewStatus,
  };
}

export async function createEvidenceAction(formData: FormData) {
  const input = parseEvidenceForm(formData);
  if (!input.ideaId || !input.summary) {
    throw new Error("Evidence requires an idea and summary.");
  }

  await createEvidenceItem(input);
  revalidatePath("/dashboard");
  revalidatePath("/evidence");
  revalidatePath(`/ideas/${input.ideaId}/evidence`);
}

export async function updateEvidenceAction(id: string, formData: FormData) {
  const input = parseEvidenceForm(formData);
  await updateEvidenceItem(id, input);
  revalidatePath("/evidence");
  revalidatePath(`/ideas/${input.ideaId}/evidence`);
}

export async function deleteEvidenceAction(id: string) {
  await deleteEvidenceItem(id);
  revalidatePath("/dashboard");
  revalidatePath("/evidence");
}

function parseCatalystForm(formData: FormData) {
  return {
    ideaId: String(formData.get("ideaId") ?? ""),
    title: String(formData.get("title") ?? "").trim(),
    description: emptyToNull(formData.get("description")),
    catalystType: String(formData.get("catalystType") ?? "other") as CatalystType,
    expectedDate: emptyToNull(formData.get("expectedDate")),
    expectedTimeframe: emptyToNull(formData.get("expectedTimeframe")),
    expectedImpact: emptyToNull(formData.get("expectedImpact")),
    status: String(formData.get("status") ?? "upcoming") as CatalystStatus,
    sourceUrl: emptyToNull(formData.get("sourceUrl")),
  };
}

export async function createCatalystAction(formData: FormData) {
  const input = parseCatalystForm(formData);
  if (!input.ideaId || !input.title) {
    throw new Error("Catalyst requires an idea and title.");
  }

  await createCatalyst(input);
  revalidatePath("/dashboard");
  revalidatePath("/catalysts");
  revalidatePath(`/ideas/${input.ideaId}/catalysts`);
}

export async function updateCatalystAction(id: string, formData: FormData) {
  const input = parseCatalystForm(formData);
  await updateCatalyst(id, input);
  revalidatePath("/dashboard");
  revalidatePath("/catalysts");
  revalidatePath(`/ideas/${input.ideaId}/catalysts`);
}

export async function deleteCatalystAction(id: string) {
  await deleteCatalyst(id);
  revalidatePath("/dashboard");
  revalidatePath("/catalysts");
}

function parseWatchlistForm(formData: FormData) {
  return {
    ideaId: String(formData.get("ideaId") ?? ""),
    ticker: emptyToNull(formData.get("ticker")),
    companyName: emptyToNull(formData.get("companyName")),
    targetEntryZone: emptyToNull(formData.get("targetEntryZone")),
    currentPrice: numberOrNull(formData.get("currentPrice")),
    targetPriceBase: numberOrNull(formData.get("targetPriceBase")),
    targetPriceBull: numberOrNull(formData.get("targetPriceBull")),
    downsidePrice: numberOrNull(formData.get("downsidePrice")),
    positionStatus: emptyToNull(formData.get("positionStatus")),
    reviewFrequency: emptyToNull(formData.get("reviewFrequency")),
    nextReviewDate: emptyToNull(formData.get("nextReviewDate")),
    notes: emptyToNull(formData.get("notes")),
  };
}

export async function upsertWatchlistAction(formData: FormData) {
  const input = parseWatchlistForm(formData);
  if (!input.ideaId) {
    throw new Error("Watchlist item requires an idea.");
  }

  await upsertWatchlistItem(input);
  revalidatePath("/dashboard");
  revalidatePath("/watchlist");
  revalidatePath(`/ideas/${input.ideaId}`);
}

export async function deleteWatchlistAction(id: string) {
  await deleteWatchlistItem(id);
  revalidatePath("/dashboard");
  revalidatePath("/watchlist");
}

export async function createDocumentAction(formData: FormData) {
  const fileName = String(formData.get("fileName") ?? "").trim();
  if (!fileName) {
    throw new Error("Document name is required.");
  }

  await createDocument({
    ideaId: emptyToNull(formData.get("ideaId")),
    fileName,
    fileType: emptyToNull(formData.get("fileType")) ?? "text",
    storagePath: emptyToNull(formData.get("storagePath")) ?? fileName,
    extractedText: emptyToNull(formData.get("extractedText")),
    summary: emptyToNull(formData.get("summary")),
  });
  revalidatePath("/documents");
}

export async function deleteDocumentAction(id: string) {
  await deleteDocument(id);
  revalidatePath("/documents");
}
