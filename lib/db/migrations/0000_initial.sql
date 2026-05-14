CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TYPE idea_status AS ENUM (
  'new',
  'researching',
  'needs_review',
  'watchlist',
  'active',
  'rejected',
  'archived'
);

CREATE TYPE source_type AS ENUM (
  'x_post',
  'article',
  'company_filing',
  'earnings_call',
  'press_release',
  'industry_report',
  'user_note',
  'uploaded_document',
  'other'
);

CREATE TYPE evidence_direction AS ENUM (
  'supports',
  'contradicts',
  'neutral'
);

CREATE TYPE catalyst_status AS ENUM (
  'upcoming',
  'completed',
  'delayed',
  'cancelled',
  'unknown'
);

CREATE TYPE catalyst_type AS ENUM (
  'earnings',
  'investor_day',
  'product_launch',
  'customer_order',
  'regulatory',
  'export_control',
  'policy',
  'm_and_a',
  'financing',
  'technical_milestone',
  'macro',
  'other'
);

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  created_at TIMESTAMP DEFAULT now() NOT NULL,
  updated_at TIMESTAMP DEFAULT now() NOT NULL
);

CREATE TABLE ideas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  ticker TEXT,
  company_name TEXT,
  asset_type TEXT DEFAULT 'equity',
  exchange TEXT,
  theme TEXT,
  sector TEXT,
  geography TEXT,
  raw_input TEXT,
  source_url TEXT,
  initial_thesis TEXT,
  status idea_status DEFAULT 'new' NOT NULL,
  priority INTEGER DEFAULT 3,
  ai_conviction_score NUMERIC,
  human_conviction_score NUMERIC,
  asymmetry_score NUMERIC,
  research_confidence_score NUMERIC,
  upside_score NUMERIC,
  downside_risk_score NUMERIC,
  evidence_strength_score NUMERIC,
  catalyst_clarity_score NUMERIC,
  crowding_risk_score NUMERIC,
  timing_risk_score NUMERIC,
  balance_sheet_risk_score NUMERIC,
  dilution_risk_score NUMERIC,
  final_score NUMERIC,
  next_action TEXT,
  invalidation_trigger TEXT,
  rejection_reason TEXT,
  created_at TIMESTAMP DEFAULT now() NOT NULL,
  updated_at TIMESTAMP DEFAULT now() NOT NULL
);

CREATE TABLE research_runs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  idea_id UUID REFERENCES ideas(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  model TEXT,
  prompt_version TEXT,
  raw_input_snapshot TEXT,
  output_json JSONB,
  error_message TEXT,
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT now() NOT NULL
);

CREATE TABLE claims (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  idea_id UUID REFERENCES ideas(id) ON DELETE CASCADE,
  research_run_id UUID REFERENCES research_runs(id) ON DELETE SET NULL,
  claim_text TEXT NOT NULL,
  claim_type TEXT,
  importance_score NUMERIC,
  verification_status TEXT,
  ai_reasoning_summary TEXT,
  created_at TIMESTAMP DEFAULT now() NOT NULL
);

CREATE TABLE evidence_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  idea_id UUID REFERENCES ideas(id) ON DELETE CASCADE,
  claim_id UUID REFERENCES claims(id) ON DELETE SET NULL,
  research_run_id UUID REFERENCES research_runs(id) ON DELETE SET NULL,
  source_title TEXT,
  source_url TEXT,
  source_type source_type DEFAULT 'other' NOT NULL,
  published_date DATE,
  retrieved_at TIMESTAMP DEFAULT now() NOT NULL,
  evidence_direction evidence_direction NOT NULL,
  summary TEXT NOT NULL,
  excerpt TEXT,
  reliability_score NUMERIC,
  strength_score NUMERIC,
  notes TEXT,
  human_review_status TEXT,
  created_at TIMESTAMP DEFAULT now() NOT NULL,
  updated_at TIMESTAMP DEFAULT now() NOT NULL
);

CREATE TABLE catalysts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  idea_id UUID REFERENCES ideas(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  catalyst_type catalyst_type DEFAULT 'other' NOT NULL,
  expected_date DATE,
  expected_timeframe TEXT,
  expected_impact TEXT,
  status catalyst_status DEFAULT 'upcoming' NOT NULL,
  source_url TEXT,
  created_at TIMESTAMP DEFAULT now() NOT NULL,
  updated_at TIMESTAMP DEFAULT now() NOT NULL
);

CREATE TABLE memos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  idea_id UUID REFERENCES ideas(id) ON DELETE CASCADE,
  research_run_id UUID REFERENCES research_runs(id) ON DELETE SET NULL,
  title TEXT,
  one_sentence_thesis TEXT,
  variant_perception TEXT,
  why_now TEXT,
  business_summary TEXT,
  supply_chain_context TEXT,
  bull_case TEXT,
  bear_case TEXT,
  risk_reward_summary TEXT,
  valuation_notes TEXT,
  catalyst_summary TEXT,
  invalidation_trigger TEXT,
  ai_generated_markdown TEXT,
  human_edited_markdown TEXT,
  created_at TIMESTAMP DEFAULT now() NOT NULL,
  updated_at TIMESTAMP DEFAULT now() NOT NULL
);

CREATE TABLE watchlist_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  idea_id UUID REFERENCES ideas(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  ticker TEXT,
  company_name TEXT,
  target_entry_zone TEXT,
  current_price NUMERIC,
  target_price_base NUMERIC,
  target_price_bull NUMERIC,
  downside_price NUMERIC,
  position_status TEXT,
  review_frequency TEXT,
  next_review_date DATE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT now() NOT NULL,
  updated_at TIMESTAMP DEFAULT now() NOT NULL
);

CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  idea_id UUID REFERENCES ideas(id) ON DELETE SET NULL,
  file_name TEXT,
  file_type TEXT,
  storage_path TEXT,
  extracted_text TEXT,
  summary TEXT,
  created_at TIMESTAMP DEFAULT now() NOT NULL,
  updated_at TIMESTAMP DEFAULT now() NOT NULL
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  action TEXT NOT NULL,
  before_json JSONB,
  after_json JSONB,
  created_at TIMESTAMP DEFAULT now() NOT NULL
);
