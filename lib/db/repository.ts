import "server-only";

import { randomUUID } from "node:crypto";

import { createAuditLog, mutateStore, readStore } from "@/lib/db/json-store";
import type {
  Catalyst,
  CatalystStatus,
  CatalystType,
  DocumentRecord,
  EvidenceDirection,
  EvidenceItem,
  HumanReviewStatus,
  Idea,
  IdeaBundle,
  IdeaStatus,
  Memo,
  SourceType,
  Store,
  WatchlistItem,
} from "@/lib/types";
import { nowIso } from "@/lib/utils";

const demoUserId = "11111111-1111-4111-8111-111111111111";

type IdeaInput = {
  title: string;
  ticker?: string | null;
  companyName?: string | null;
  assetType?: string | null;
  exchange?: string | null;
  theme?: string | null;
  sector?: string | null;
  geography?: string | null;
  rawInput?: string | null;
  sourceUrl?: string | null;
  initialThesis?: string | null;
  status?: IdeaStatus;
  priority?: number;
  aiConvictionScore?: number | null;
  humanConvictionScore?: number | null;
  asymmetryScore?: number | null;
  researchConfidenceScore?: number | null;
  upsideScore?: number | null;
  downsideRiskScore?: number | null;
  evidenceStrengthScore?: number | null;
  catalystClarityScore?: number | null;
  crowdingRiskScore?: number | null;
  timingRiskScore?: number | null;
  balanceSheetRiskScore?: number | null;
  dilutionRiskScore?: number | null;
  finalScore?: number | null;
  nextAction?: string | null;
  invalidationTrigger?: string | null;
  rejectionReason?: string | null;
};

type EvidenceInput = {
  ideaId: string;
  sourceTitle?: string | null;
  sourceUrl?: string | null;
  sourceType?: SourceType;
  publishedDate?: string | null;
  evidenceDirection: EvidenceDirection;
  summary: string;
  excerpt?: string | null;
  reliabilityScore?: number | null;
  strengthScore?: number | null;
  notes?: string | null;
  humanReviewStatus?: HumanReviewStatus | null;
};

type CatalystInput = {
  ideaId: string;
  title: string;
  description?: string | null;
  catalystType?: CatalystType;
  expectedDate?: string | null;
  expectedTimeframe?: string | null;
  expectedImpact?: string | null;
  status?: CatalystStatus;
  sourceUrl?: string | null;
};

type WatchlistInput = {
  ideaId: string;
  ticker?: string | null;
  companyName?: string | null;
  targetEntryZone?: string | null;
  currentPrice?: number | null;
  targetPriceBase?: number | null;
  targetPriceBull?: number | null;
  downsidePrice?: number | null;
  positionStatus?: string | null;
  reviewFrequency?: string | null;
  nextReviewDate?: string | null;
  notes?: string | null;
};

type DocumentInput = {
  ideaId?: string | null;
  fileName: string;
  fileType: string;
  storagePath: string;
  extractedText?: string | null;
  summary?: string | null;
};

type MemoInput = {
  title?: string | null;
  oneSentenceThesis?: string | null;
  variantPerception?: string | null;
  whyNow?: string | null;
  businessSummary?: string | null;
  supplyChainContext?: string | null;
  bullCase?: string | null;
  bearCase?: string | null;
  riskRewardSummary?: string | null;
  valuationNotes?: string | null;
  catalystSummary?: string | null;
  invalidationTrigger?: string | null;
  humanEditedMarkdown?: string | null;
};

function sortByUpdatedAt<T extends { updatedAt: string }>(records: T[]) {
  return [...records].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
}

function sortCatalysts(records: Catalyst[]) {
  return [...records].sort((a, b) => {
    if (!a.expectedDate && !b.expectedDate) return 0;
    if (!a.expectedDate) return 1;
    if (!b.expectedDate) return -1;
    return new Date(a.expectedDate).getTime() - new Date(b.expectedDate).getTime();
  });
}

function touchIdea(store: Store, ideaId: string, timestamp = nowIso()) {
  const idea = store.ideas.find((record) => record.id === ideaId);
  if (idea) {
    idea.updatedAt = timestamp;
  }
}

export async function getCurrentUserRecord() {
  const store = await readStore();
  return store.users[0] ?? null;
}

export async function listIdeas() {
  const store = await readStore();
  return sortByUpdatedAt(store.ideas);
}

export async function getIdea(id: string) {
  const store = await readStore();
  return store.ideas.find((idea) => idea.id === id) ?? null;
}

export async function getIdeaBundle(id: string): Promise<IdeaBundle | null> {
  const store = await readStore();
  const idea = store.ideas.find((record) => record.id === id);
  if (!idea) {
    return null;
  }

  return {
    idea,
    memo: store.memos.find((memo) => memo.ideaId === id) ?? null,
    claims: store.claims.filter((claim) => claim.ideaId === id),
    evidenceItems: store.evidenceItems.filter((item) => item.ideaId === id),
    catalysts: sortCatalysts(
      store.catalysts.filter((catalyst) => catalyst.ideaId === id),
    ),
    watchlistItem:
      store.watchlistItems.find((item) => item.ideaId === id) ?? null,
    researchRuns: store.researchRuns.filter((run) => run.ideaId === id),
    documents: store.documents.filter((document) => document.ideaId === id),
  };
}

export async function createIdea(input: IdeaInput) {
  return mutateStore((store) => {
    const timestamp = nowIso();
    const idea: Idea = {
      id: randomUUID(),
      userId: demoUserId,
      title: input.title,
      ticker: input.ticker ?? null,
      companyName: input.companyName ?? null,
      assetType: input.assetType ?? "equity",
      exchange: input.exchange ?? null,
      theme: input.theme ?? null,
      sector: input.sector ?? null,
      geography: input.geography ?? null,
      rawInput: input.rawInput ?? null,
      sourceUrl: input.sourceUrl ?? null,
      initialThesis: input.initialThesis ?? null,
      status: input.status ?? "new",
      priority: input.priority ?? 3,
      aiConvictionScore: input.aiConvictionScore ?? null,
      humanConvictionScore: input.humanConvictionScore ?? null,
      asymmetryScore: input.asymmetryScore ?? null,
      researchConfidenceScore: input.researchConfidenceScore ?? null,
      upsideScore: input.upsideScore ?? null,
      downsideRiskScore: input.downsideRiskScore ?? null,
      evidenceStrengthScore: input.evidenceStrengthScore ?? null,
      catalystClarityScore: input.catalystClarityScore ?? null,
      crowdingRiskScore: input.crowdingRiskScore ?? null,
      timingRiskScore: input.timingRiskScore ?? null,
      balanceSheetRiskScore: input.balanceSheetRiskScore ?? null,
      dilutionRiskScore: input.dilutionRiskScore ?? null,
      finalScore: input.finalScore ?? null,
      nextAction: input.nextAction ?? null,
      invalidationTrigger: input.invalidationTrigger ?? null,
      rejectionReason: input.rejectionReason ?? null,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    const memo: Memo = {
      id: randomUUID(),
      ideaId: idea.id,
      researchRunId: null,
      title: idea.title,
      oneSentenceThesis: idea.initialThesis,
      variantPerception: null,
      whyNow: null,
      businessSummary: null,
      supplyChainContext: null,
      bullCase: null,
      bearCase: null,
      riskRewardSummary: null,
      valuationNotes: null,
      catalystSummary: null,
      invalidationTrigger: idea.invalidationTrigger,
      aiGeneratedMarkdown: null,
      humanEditedMarkdown: null,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    store.ideas.push(idea);
    store.memos.push(memo);
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "idea",
        entityId: idea.id,
        action: "create",
        beforeJson: null,
        afterJson: idea,
      }),
    );

    return idea;
  });
}

export async function updateIdea(id: string, input: Partial<IdeaInput>) {
  return mutateStore((store) => {
    const idea = store.ideas.find((record) => record.id === id);
    if (!idea) {
      return null;
    }

    const beforeJson = { ...idea };
    Object.assign(idea, input, { updatedAt: nowIso() });

    const memo = store.memos.find((record) => record.ideaId === id);
    if (memo) {
      memo.title = input.title ?? memo.title;
      memo.oneSentenceThesis =
        input.initialThesis === undefined
          ? memo.oneSentenceThesis
          : input.initialThesis;
      memo.invalidationTrigger =
        input.invalidationTrigger === undefined
          ? memo.invalidationTrigger
          : input.invalidationTrigger;
      memo.updatedAt = idea.updatedAt;
    }

    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "idea",
        entityId: id,
        action: "update",
        beforeJson,
        afterJson: idea,
      }),
    );

    return idea;
  });
}

export async function updateMemo(ideaId: string, input: MemoInput) {
  return mutateStore((store) => {
    const timestamp = nowIso();
    let memo = store.memos.find((record) => record.ideaId === ideaId);
    const beforeJson = memo ? { ...memo } : null;

    if (!memo) {
      memo = {
        id: randomUUID(),
        ideaId,
        researchRunId: null,
        title: input.title ?? null,
        oneSentenceThesis: input.oneSentenceThesis ?? null,
        variantPerception: input.variantPerception ?? null,
        whyNow: input.whyNow ?? null,
        businessSummary: input.businessSummary ?? null,
        supplyChainContext: input.supplyChainContext ?? null,
        bullCase: input.bullCase ?? null,
        bearCase: input.bearCase ?? null,
        riskRewardSummary: input.riskRewardSummary ?? null,
        valuationNotes: input.valuationNotes ?? null,
        catalystSummary: input.catalystSummary ?? null,
        invalidationTrigger: input.invalidationTrigger ?? null,
        aiGeneratedMarkdown: null,
        humanEditedMarkdown: input.humanEditedMarkdown ?? null,
        createdAt: timestamp,
        updatedAt: timestamp,
      };
      store.memos.push(memo);
    } else {
      Object.assign(memo, input, { updatedAt: timestamp });
    }

    touchIdea(store, ideaId, timestamp);
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "memo",
        entityId: memo.id,
        action: beforeJson ? "update" : "create",
        beforeJson,
        afterJson: memo,
      }),
    );
    return memo;
  });
}

export async function deleteIdea(id: string) {
  return mutateStore((store) => {
    const idea = store.ideas.find((record) => record.id === id);
    if (!idea) {
      return false;
    }

    store.ideas = store.ideas.filter((record) => record.id !== id);
    store.claims = store.claims.filter((record) => record.ideaId !== id);
    store.evidenceItems = store.evidenceItems.filter(
      (record) => record.ideaId !== id,
    );
    store.catalysts = store.catalysts.filter((record) => record.ideaId !== id);
    store.memos = store.memos.filter((record) => record.ideaId !== id);
    store.watchlistItems = store.watchlistItems.filter(
      (record) => record.ideaId !== id,
    );
    store.documents = store.documents.filter((record) => record.ideaId !== id);
    store.researchRuns = store.researchRuns.filter(
      (record) => record.ideaId !== id,
    );
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "idea",
        entityId: id,
        action: "delete",
        beforeJson: idea,
        afterJson: null,
      }),
    );

    return true;
  });
}

export async function listEvidenceItems() {
  const store = await readStore();
  return sortByUpdatedAt(store.evidenceItems);
}

export async function createEvidenceItem(input: EvidenceInput) {
  return mutateStore((store) => {
    const timestamp = nowIso();
    const record: EvidenceItem = {
      id: randomUUID(),
      ideaId: input.ideaId,
      claimId: null,
      researchRunId: null,
      sourceTitle: input.sourceTitle ?? null,
      sourceUrl: input.sourceUrl ?? null,
      sourceType: input.sourceType ?? "other",
      publishedDate: input.publishedDate ?? null,
      retrievedAt: timestamp,
      evidenceDirection: input.evidenceDirection,
      summary: input.summary,
      excerpt: input.excerpt ?? null,
      reliabilityScore: input.reliabilityScore ?? null,
      strengthScore: input.strengthScore ?? null,
      notes: input.notes ?? null,
      humanReviewStatus: input.humanReviewStatus ?? "unreviewed",
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    store.evidenceItems.push(record);
    touchIdea(store, input.ideaId, timestamp);
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "evidence_item",
        entityId: record.id,
        action: "create",
        beforeJson: null,
        afterJson: record,
      }),
    );
    return record;
  });
}

export async function updateEvidenceItem(
  id: string,
  input: Partial<EvidenceInput>,
) {
  return mutateStore((store) => {
    const record = store.evidenceItems.find((item) => item.id === id);
    if (!record) {
      return null;
    }

    const beforeJson = { ...record };
    Object.assign(record, input, { updatedAt: nowIso() });
    touchIdea(store, record.ideaId, record.updatedAt);
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "evidence_item",
        entityId: id,
        action: "update",
        beforeJson,
        afterJson: record,
      }),
    );
    return record;
  });
}

export async function deleteEvidenceItem(id: string) {
  return mutateStore((store) => {
    const record = store.evidenceItems.find((item) => item.id === id);
    if (!record) {
      return false;
    }

    store.evidenceItems = store.evidenceItems.filter((item) => item.id !== id);
    touchIdea(store, record.ideaId);
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "evidence_item",
        entityId: id,
        action: "delete",
        beforeJson: record,
        afterJson: null,
      }),
    );
    return true;
  });
}

export async function listCatalysts() {
  const store = await readStore();
  return sortCatalysts(store.catalysts);
}

export async function createCatalyst(input: CatalystInput) {
  return mutateStore((store) => {
    const timestamp = nowIso();
    const record: Catalyst = {
      id: randomUUID(),
      ideaId: input.ideaId,
      title: input.title,
      description: input.description ?? null,
      catalystType: input.catalystType ?? "other",
      expectedDate: input.expectedDate ?? null,
      expectedTimeframe: input.expectedTimeframe ?? null,
      expectedImpact: input.expectedImpact ?? null,
      status: input.status ?? "upcoming",
      sourceUrl: input.sourceUrl ?? null,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    store.catalysts.push(record);
    touchIdea(store, input.ideaId, timestamp);
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "catalyst",
        entityId: record.id,
        action: "create",
        beforeJson: null,
        afterJson: record,
      }),
    );
    return record;
  });
}

export async function updateCatalyst(id: string, input: Partial<CatalystInput>) {
  return mutateStore((store) => {
    const record = store.catalysts.find((item) => item.id === id);
    if (!record) {
      return null;
    }

    const beforeJson = { ...record };
    Object.assign(record, input, { updatedAt: nowIso() });
    touchIdea(store, record.ideaId, record.updatedAt);
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "catalyst",
        entityId: id,
        action: "update",
        beforeJson,
        afterJson: record,
      }),
    );
    return record;
  });
}

export async function deleteCatalyst(id: string) {
  return mutateStore((store) => {
    const record = store.catalysts.find((item) => item.id === id);
    if (!record) {
      return false;
    }

    store.catalysts = store.catalysts.filter((item) => item.id !== id);
    touchIdea(store, record.ideaId);
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "catalyst",
        entityId: id,
        action: "delete",
        beforeJson: record,
        afterJson: null,
      }),
    );
    return true;
  });
}

export async function listWatchlistItems() {
  const store = await readStore();
  return sortByUpdatedAt(store.watchlistItems);
}

export async function upsertWatchlistItem(input: WatchlistInput) {
  return mutateStore((store) => {
    const timestamp = nowIso();
    const idea = store.ideas.find((record) => record.id === input.ideaId);
    const existing = store.watchlistItems.find(
      (record) => record.ideaId === input.ideaId,
    );

    if (existing) {
      const beforeJson = { ...existing };
      Object.assign(existing, input, {
        ticker: input.ticker ?? existing.ticker,
        companyName: input.companyName ?? existing.companyName,
        updatedAt: timestamp,
      });
      store.auditLogs.push(
        createAuditLog({
          userId: demoUserId,
          entityType: "watchlist_item",
          entityId: existing.id,
          action: "update",
          beforeJson,
          afterJson: existing,
        }),
      );
      touchIdea(store, input.ideaId, timestamp);
      return existing;
    }

    const record: WatchlistItem = {
      id: randomUUID(),
      ideaId: input.ideaId,
      userId: demoUserId,
      ticker: input.ticker ?? idea?.ticker ?? null,
      companyName: input.companyName ?? idea?.companyName ?? null,
      targetEntryZone: input.targetEntryZone ?? null,
      currentPrice: input.currentPrice ?? null,
      targetPriceBase: input.targetPriceBase ?? null,
      targetPriceBull: input.targetPriceBull ?? null,
      downsidePrice: input.downsidePrice ?? null,
      positionStatus: input.positionStatus ?? "Watchlist",
      reviewFrequency: input.reviewFrequency ?? "Weekly",
      nextReviewDate: input.nextReviewDate ?? null,
      notes: input.notes ?? null,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    store.watchlistItems.push(record);
    if (idea && idea.status !== "active") {
      idea.status = "watchlist";
      idea.updatedAt = timestamp;
    }
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "watchlist_item",
        entityId: record.id,
        action: "create",
        beforeJson: null,
        afterJson: record,
      }),
    );
    return record;
  });
}

export async function deleteWatchlistItem(id: string) {
  return mutateStore((store) => {
    const record = store.watchlistItems.find((item) => item.id === id);
    if (!record) {
      return false;
    }

    store.watchlistItems = store.watchlistItems.filter((item) => item.id !== id);
    const idea = store.ideas.find((item) => item.id === record.ideaId);
    if (idea && idea.status === "watchlist") {
      idea.status = "needs_review";
      idea.updatedAt = nowIso();
    }
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "watchlist_item",
        entityId: id,
        action: "delete",
        beforeJson: record,
        afterJson: null,
      }),
    );
    return true;
  });
}

export async function listDocuments() {
  const store = await readStore();
  return sortByUpdatedAt(store.documents);
}

export async function createDocument(input: DocumentInput) {
  return mutateStore((store) => {
    const timestamp = nowIso();
    const record: DocumentRecord = {
      id: randomUUID(),
      userId: demoUserId,
      ideaId: input.ideaId ?? null,
      fileName: input.fileName,
      fileType: input.fileType,
      storagePath: input.storagePath,
      extractedText: input.extractedText ?? null,
      summary: input.summary ?? null,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    store.documents.push(record);
    if (record.ideaId) {
      touchIdea(store, record.ideaId, timestamp);
    }
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "document",
        entityId: record.id,
        action: "create",
        beforeJson: null,
        afterJson: record,
      }),
    );
    return record;
  });
}

export async function deleteDocument(id: string) {
  return mutateStore((store) => {
    const record = store.documents.find((item) => item.id === id);
    if (!record) {
      return false;
    }

    store.documents = store.documents.filter((item) => item.id !== id);
    if (record.ideaId) {
      touchIdea(store, record.ideaId);
    }
    store.auditLogs.push(
      createAuditLog({
        userId: demoUserId,
        entityType: "document",
        entityId: id,
        action: "delete",
        beforeJson: record,
        afterJson: null,
      }),
    );
    return true;
  });
}

export async function listAuditLogs() {
  const store = await readStore();
  return [...store.auditLogs].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export async function getDashboardSnapshot() {
  const store = await readStore();
  const activeIdeas = store.ideas.filter(
    (idea) => idea.status !== "archived" && idea.status !== "rejected",
  );
  const upcomingCatalysts = store.catalysts.filter((catalyst) => {
    if (catalyst.status !== "upcoming" || !catalyst.expectedDate) {
      return false;
    }
    const date = new Date(catalyst.expectedDate);
    const today = new Date("2026-05-14T00:00:00.000Z");
    const inThirtyDays = new Date(today);
    inThirtyDays.setDate(today.getDate() + 30);
    return date >= today && date <= inThirtyDays;
  });

  const average = (values: Array<number | null>) => {
    const scored = values.filter((value): value is number => value !== null);
    if (scored.length === 0) {
      return null;
    }
    return Math.round(
      scored.reduce((total, value) => total + value, 0) / scored.length,
    );
  };

  const statusCounts = activeIdeas.reduce<Record<string, number>>((acc, idea) => {
    acc[idea.status] = (acc[idea.status] ?? 0) + 1;
    return acc;
  }, {});

  const themeCounts = activeIdeas.reduce<Record<string, number>>((acc, idea) => {
    const key = idea.theme ?? "Unassigned";
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  return {
    metrics: {
      totalIdeas: store.ideas.length,
      needsReview: store.ideas.filter((idea) => idea.status === "needs_review")
        .length,
      watchlistIdeas: store.watchlistItems.length,
      activeIdeas: store.ideas.filter((idea) => idea.status === "active").length,
      averageAiConviction: average(
        activeIdeas.map((idea) => idea.aiConvictionScore),
      ),
      averageHumanConviction: average(
        activeIdeas.map((idea) => idea.humanConvictionScore),
      ),
      averageAsymmetry: average(activeIdeas.map((idea) => idea.asymmetryScore)),
      upcomingCatalysts: upcomingCatalysts.length,
    },
    ideas: activeIdeas,
    allIdeas: store.ideas,
    statusChart: Object.entries(statusCounts).map(([name, value]) => ({
      name,
      value,
    })),
    themeChart: Object.entries(themeCounts).map(([name, value]) => ({
      name,
      value,
    })),
    convictionDistribution: [
      { name: "0-39", value: activeIdeas.filter(scoreInRange(0, 39)).length },
      { name: "40-54", value: activeIdeas.filter(scoreInRange(40, 54)).length },
      { name: "55-69", value: activeIdeas.filter(scoreInRange(55, 69)).length },
      { name: "70-84", value: activeIdeas.filter(scoreInRange(70, 84)).length },
      { name: "85-100", value: activeIdeas.filter(scoreInRange(85, 100)).length },
    ],
    researchQueue: [...store.ideas]
      .filter((idea) =>
        ["new", "researching", "needs_review"].includes(idea.status),
      )
      .sort((a, b) => a.priority - b.priority)
      .slice(0, 8),
    upcomingCatalysts: sortCatalysts(upcomingCatalysts).slice(0, 10),
  };
}

function scoreInRange(min: number, max: number) {
  return (idea: Idea) => {
    const score = idea.humanConvictionScore ?? idea.aiConvictionScore;
    return score !== null && score >= min && score <= max;
  };
}
