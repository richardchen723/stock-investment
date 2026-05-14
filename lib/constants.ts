import type {
  CatalystStatus,
  CatalystType,
  EvidenceDirection,
  IdeaStatus,
  SourceType,
} from "@/lib/types";

export const appName = "Investment Research Copilot";

export const researchDisclaimer =
  "Research assistance only. This is not financial advice; AI-generated or manually entered analysis may be incomplete or incorrect. Verify primary sources before making investment decisions.";

export const statusLabels: Record<IdeaStatus, string> = {
  new: "New",
  researching: "Researching",
  needs_review: "Needs Review",
  watchlist: "Watchlist",
  active: "Active",
  rejected: "Rejected",
  archived: "Archived",
};

export const sourceTypeLabels: Record<SourceType, string> = {
  x_post: "X post",
  article: "Article",
  company_filing: "Company filing",
  earnings_call: "Earnings call",
  press_release: "Press release",
  industry_report: "Industry report",
  user_note: "User note",
  uploaded_document: "Uploaded document",
  other: "Other",
};

export const evidenceDirectionLabels: Record<EvidenceDirection, string> = {
  supports: "Supports",
  contradicts: "Contradicts",
  neutral: "Neutral",
};

export const catalystStatusLabels: Record<CatalystStatus, string> = {
  upcoming: "Upcoming",
  completed: "Completed",
  delayed: "Delayed",
  cancelled: "Cancelled",
  unknown: "Unknown",
};

export const catalystTypeLabels: Record<CatalystType, string> = {
  earnings: "Earnings",
  investor_day: "Investor day",
  product_launch: "Product launch",
  customer_order: "Customer order",
  regulatory: "Regulatory",
  export_control: "Export control",
  policy: "Policy",
  m_and_a: "M&A",
  financing: "Financing",
  technical_milestone: "Technical milestone",
  macro: "Macro",
  other: "Other",
};

export const scoreBands = [
  { min: 85, label: "Exceptional", tone: "emerald" },
  { min: 70, label: "Strong", tone: "sky" },
  { min: 55, label: "Incomplete", tone: "amber" },
  { min: 40, label: "Weak", tone: "orange" },
  { min: 0, label: "Reject/Archive", tone: "rose" },
] as const;

export const defaultThemes = [
  "AI / Semiconductor Inputs",
  "Photonics / CPO",
  "Power / Grid / Data Centers",
  "Critical Minerals / Rare Earths",
  "Logistics / Shipping / Ports",
  "Defense / Drones",
  "Specialty Chemicals",
  "Neocloud / AI Infrastructure",
  "Other",
];
