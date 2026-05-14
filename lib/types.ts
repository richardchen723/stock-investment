export const ideaStatuses = [
  "new",
  "researching",
  "needs_review",
  "watchlist",
  "active",
  "rejected",
  "archived",
] as const;

export type IdeaStatus = (typeof ideaStatuses)[number];

export const sourceTypes = [
  "x_post",
  "article",
  "company_filing",
  "earnings_call",
  "press_release",
  "industry_report",
  "user_note",
  "uploaded_document",
  "other",
] as const;

export type SourceType = (typeof sourceTypes)[number];

export const evidenceDirections = [
  "supports",
  "contradicts",
  "neutral",
] as const;

export type EvidenceDirection = (typeof evidenceDirections)[number];

export const catalystStatuses = [
  "upcoming",
  "completed",
  "delayed",
  "cancelled",
  "unknown",
] as const;

export type CatalystStatus = (typeof catalystStatuses)[number];

export const catalystTypes = [
  "earnings",
  "investor_day",
  "product_launch",
  "customer_order",
  "regulatory",
  "export_control",
  "policy",
  "m_and_a",
  "financing",
  "technical_milestone",
  "macro",
  "other",
] as const;

export type CatalystType = (typeof catalystTypes)[number];

export const humanReviewStatuses = [
  "accepted",
  "rejected",
  "needs_follow_up",
  "unreviewed",
] as const;

export type HumanReviewStatus = (typeof humanReviewStatuses)[number];

export type Nullable<T> = T | null;

export interface User {
  id: string;
  email: string;
  name: Nullable<string>;
  createdAt: string;
  updatedAt: string;
}

export interface Idea {
  id: string;
  userId: string;
  title: string;
  ticker: Nullable<string>;
  companyName: Nullable<string>;
  assetType: string;
  exchange: Nullable<string>;
  theme: Nullable<string>;
  sector: Nullable<string>;
  geography: Nullable<string>;
  rawInput: Nullable<string>;
  sourceUrl: Nullable<string>;
  initialThesis: Nullable<string>;
  status: IdeaStatus;
  priority: number;
  aiConvictionScore: Nullable<number>;
  humanConvictionScore: Nullable<number>;
  asymmetryScore: Nullable<number>;
  researchConfidenceScore: Nullable<number>;
  upsideScore: Nullable<number>;
  downsideRiskScore: Nullable<number>;
  evidenceStrengthScore: Nullable<number>;
  catalystClarityScore: Nullable<number>;
  crowdingRiskScore: Nullable<number>;
  timingRiskScore: Nullable<number>;
  balanceSheetRiskScore: Nullable<number>;
  dilutionRiskScore: Nullable<number>;
  finalScore: Nullable<number>;
  nextAction: Nullable<string>;
  invalidationTrigger: Nullable<string>;
  rejectionReason: Nullable<string>;
  createdAt: string;
  updatedAt: string;
}

export interface Claim {
  id: string;
  ideaId: string;
  researchRunId: Nullable<string>;
  claimText: string;
  claimType: Nullable<string>;
  importanceScore: Nullable<number>;
  verificationStatus: Nullable<string>;
  aiReasoningSummary: Nullable<string>;
  createdAt: string;
}

export interface EvidenceItem {
  id: string;
  ideaId: string;
  claimId: Nullable<string>;
  researchRunId: Nullable<string>;
  sourceTitle: Nullable<string>;
  sourceUrl: Nullable<string>;
  sourceType: SourceType;
  publishedDate: Nullable<string>;
  retrievedAt: string;
  evidenceDirection: EvidenceDirection;
  summary: string;
  excerpt: Nullable<string>;
  reliabilityScore: Nullable<number>;
  strengthScore: Nullable<number>;
  notes: Nullable<string>;
  humanReviewStatus: Nullable<HumanReviewStatus>;
  createdAt: string;
  updatedAt: string;
}

export interface Catalyst {
  id: string;
  ideaId: string;
  title: string;
  description: Nullable<string>;
  catalystType: CatalystType;
  expectedDate: Nullable<string>;
  expectedTimeframe: Nullable<string>;
  expectedImpact: Nullable<string>;
  status: CatalystStatus;
  sourceUrl: Nullable<string>;
  createdAt: string;
  updatedAt: string;
}

export interface Memo {
  id: string;
  ideaId: string;
  researchRunId: Nullable<string>;
  title: Nullable<string>;
  oneSentenceThesis: Nullable<string>;
  variantPerception: Nullable<string>;
  whyNow: Nullable<string>;
  businessSummary: Nullable<string>;
  supplyChainContext: Nullable<string>;
  bullCase: Nullable<string>;
  bearCase: Nullable<string>;
  riskRewardSummary: Nullable<string>;
  valuationNotes: Nullable<string>;
  catalystSummary: Nullable<string>;
  invalidationTrigger: Nullable<string>;
  aiGeneratedMarkdown: Nullable<string>;
  humanEditedMarkdown: Nullable<string>;
  createdAt: string;
  updatedAt: string;
}

export interface WatchlistItem {
  id: string;
  ideaId: string;
  userId: string;
  ticker: Nullable<string>;
  companyName: Nullable<string>;
  targetEntryZone: Nullable<string>;
  currentPrice: Nullable<number>;
  targetPriceBase: Nullable<number>;
  targetPriceBull: Nullable<number>;
  downsidePrice: Nullable<number>;
  positionStatus: Nullable<string>;
  reviewFrequency: Nullable<string>;
  nextReviewDate: Nullable<string>;
  notes: Nullable<string>;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentRecord {
  id: string;
  userId: string;
  ideaId: Nullable<string>;
  fileName: string;
  fileType: string;
  storagePath: string;
  extractedText: Nullable<string>;
  summary: Nullable<string>;
  createdAt: string;
  updatedAt: string;
}

export interface ResearchRun {
  id: string;
  ideaId: string;
  userId: string;
  status: string;
  model: Nullable<string>;
  promptVersion: Nullable<string>;
  rawInputSnapshot: Nullable<string>;
  outputJson: unknown;
  errorMessage: Nullable<string>;
  startedAt: Nullable<string>;
  completedAt: Nullable<string>;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: Nullable<string>;
  entityType: string;
  entityId: Nullable<string>;
  action: string;
  beforeJson: unknown;
  afterJson: unknown;
  createdAt: string;
}

export interface Store {
  users: User[];
  ideas: Idea[];
  claims: Claim[];
  evidenceItems: EvidenceItem[];
  catalysts: Catalyst[];
  memos: Memo[];
  watchlistItems: WatchlistItem[];
  documents: DocumentRecord[];
  researchRuns: ResearchRun[];
  auditLogs: AuditLog[];
}

export interface IdeaBundle {
  idea: Idea;
  memo: Nullable<Memo>;
  claims: Claim[];
  evidenceItems: EvidenceItem[];
  catalysts: Catalyst[];
  watchlistItem: Nullable<WatchlistItem>;
  researchRuns: ResearchRun[];
  documents: DocumentRecord[];
}
