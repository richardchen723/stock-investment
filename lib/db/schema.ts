import {
  date,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const ideaStatusEnum = pgEnum("idea_status", [
  "new",
  "researching",
  "needs_review",
  "watchlist",
  "active",
  "rejected",
  "archived",
]);

export const sourceTypeEnum = pgEnum("source_type", [
  "x_post",
  "article",
  "company_filing",
  "earnings_call",
  "press_release",
  "industry_report",
  "user_note",
  "uploaded_document",
  "other",
]);

export const evidenceDirectionEnum = pgEnum("evidence_direction", [
  "supports",
  "contradicts",
  "neutral",
]);

export const catalystStatusEnum = pgEnum("catalyst_status", [
  "upcoming",
  "completed",
  "delayed",
  "cancelled",
  "unknown",
]);

export const catalystTypeEnum = pgEnum("catalyst_type", [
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
]);

const timestamps = {
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
};

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").unique().notNull(),
  name: text("name"),
  ...timestamps,
});

export const ideas = pgTable("ideas", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  ticker: text("ticker"),
  companyName: text("company_name"),
  assetType: text("asset_type").default("equity"),
  exchange: text("exchange"),
  theme: text("theme"),
  sector: text("sector"),
  geography: text("geography"),
  rawInput: text("raw_input"),
  sourceUrl: text("source_url"),
  initialThesis: text("initial_thesis"),
  status: ideaStatusEnum("status").default("new").notNull(),
  priority: integer("priority").default(3),
  aiConvictionScore: numeric("ai_conviction_score"),
  humanConvictionScore: numeric("human_conviction_score"),
  asymmetryScore: numeric("asymmetry_score"),
  researchConfidenceScore: numeric("research_confidence_score"),
  upsideScore: numeric("upside_score"),
  downsideRiskScore: numeric("downside_risk_score"),
  evidenceStrengthScore: numeric("evidence_strength_score"),
  catalystClarityScore: numeric("catalyst_clarity_score"),
  crowdingRiskScore: numeric("crowding_risk_score"),
  timingRiskScore: numeric("timing_risk_score"),
  balanceSheetRiskScore: numeric("balance_sheet_risk_score"),
  dilutionRiskScore: numeric("dilution_risk_score"),
  finalScore: numeric("final_score"),
  nextAction: text("next_action"),
  invalidationTrigger: text("invalidation_trigger"),
  rejectionReason: text("rejection_reason"),
  ...timestamps,
});

export const researchRuns = pgTable("research_runs", {
  id: uuid("id").defaultRandom().primaryKey(),
  ideaId: uuid("idea_id").references(() => ideas.id, { onDelete: "cascade" }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  status: text("status").notNull(),
  model: text("model"),
  promptVersion: text("prompt_version"),
  rawInputSnapshot: text("raw_input_snapshot"),
  outputJson: jsonb("output_json"),
  errorMessage: text("error_message"),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const claims = pgTable("claims", {
  id: uuid("id").defaultRandom().primaryKey(),
  ideaId: uuid("idea_id").references(() => ideas.id, { onDelete: "cascade" }),
  researchRunId: uuid("research_run_id").references(() => researchRuns.id, {
    onDelete: "set null",
  }),
  claimText: text("claim_text").notNull(),
  claimType: text("claim_type"),
  importanceScore: numeric("importance_score"),
  verificationStatus: text("verification_status"),
  aiReasoningSummary: text("ai_reasoning_summary"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const evidenceItems = pgTable("evidence_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  ideaId: uuid("idea_id").references(() => ideas.id, { onDelete: "cascade" }),
  claimId: uuid("claim_id").references(() => claims.id, { onDelete: "set null" }),
  researchRunId: uuid("research_run_id").references(() => researchRuns.id, {
    onDelete: "set null",
  }),
  sourceTitle: text("source_title"),
  sourceUrl: text("source_url"),
  sourceType: sourceTypeEnum("source_type").default("other").notNull(),
  publishedDate: date("published_date"),
  retrievedAt: timestamp("retrieved_at").defaultNow().notNull(),
  evidenceDirection: evidenceDirectionEnum("evidence_direction").notNull(),
  summary: text("summary").notNull(),
  excerpt: text("excerpt"),
  reliabilityScore: numeric("reliability_score"),
  strengthScore: numeric("strength_score"),
  notes: text("notes"),
  humanReviewStatus: text("human_review_status"),
  ...timestamps,
});

export const catalysts = pgTable("catalysts", {
  id: uuid("id").defaultRandom().primaryKey(),
  ideaId: uuid("idea_id").references(() => ideas.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  catalystType: catalystTypeEnum("catalyst_type").default("other").notNull(),
  expectedDate: date("expected_date"),
  expectedTimeframe: text("expected_timeframe"),
  expectedImpact: text("expected_impact"),
  status: catalystStatusEnum("status").default("upcoming").notNull(),
  sourceUrl: text("source_url"),
  ...timestamps,
});

export const memos = pgTable("memos", {
  id: uuid("id").defaultRandom().primaryKey(),
  ideaId: uuid("idea_id").references(() => ideas.id, { onDelete: "cascade" }),
  researchRunId: uuid("research_run_id").references(() => researchRuns.id, {
    onDelete: "set null",
  }),
  title: text("title"),
  oneSentenceThesis: text("one_sentence_thesis"),
  variantPerception: text("variant_perception"),
  whyNow: text("why_now"),
  businessSummary: text("business_summary"),
  supplyChainContext: text("supply_chain_context"),
  bullCase: text("bull_case"),
  bearCase: text("bear_case"),
  riskRewardSummary: text("risk_reward_summary"),
  valuationNotes: text("valuation_notes"),
  catalystSummary: text("catalyst_summary"),
  invalidationTrigger: text("invalidation_trigger"),
  aiGeneratedMarkdown: text("ai_generated_markdown"),
  humanEditedMarkdown: text("human_edited_markdown"),
  ...timestamps,
});

export const watchlistItems = pgTable("watchlist_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  ideaId: uuid("idea_id").references(() => ideas.id, { onDelete: "cascade" }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  ticker: text("ticker"),
  companyName: text("company_name"),
  targetEntryZone: text("target_entry_zone"),
  currentPrice: numeric("current_price"),
  targetPriceBase: numeric("target_price_base"),
  targetPriceBull: numeric("target_price_bull"),
  downsidePrice: numeric("downside_price"),
  positionStatus: text("position_status"),
  reviewFrequency: text("review_frequency"),
  nextReviewDate: date("next_review_date"),
  notes: text("notes"),
  ...timestamps,
});

export const documents = pgTable("documents", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
  ideaId: uuid("idea_id").references(() => ideas.id, { onDelete: "set null" }),
  fileName: text("file_name"),
  fileType: text("file_type"),
  storagePath: text("storage_path"),
  extractedText: text("extracted_text"),
  summary: text("summary"),
  ...timestamps,
});

export const auditLogs = pgTable("audit_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  entityType: text("entity_type").notNull(),
  entityId: uuid("entity_id"),
  action: text("action").notNull(),
  beforeJson: jsonb("before_json"),
  afterJson: jsonb("after_json"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
