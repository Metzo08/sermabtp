-- =============================================================================
-- SERMA BTP (sermabtp.sn) — SCHEMA POSTGRESQL 17 MULTI-ENTITES (10 Go -> 10 To)
-- Ecosysteme Magatte NIANG (7 entites, cle de repartition : entity_slug)
-- =============================================================================

CREATE TABLE IF NOT EXISTS serma_schema_migrations (
  version TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS serma_entities (
  entity_slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT '',
  url TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Actif',
  quota_gb INTEGER NOT NULL DEFAULT 1430,
  sort_order INTEGER NOT NULL DEFAULT 0,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS serma_site_content (
  id BIGSERIAL PRIMARY KEY,
  entity_slug TEXT NOT NULL DEFAULT 'serma-btp',
  content_key TEXT NOT NULL,
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (entity_slug, content_key)
);

CREATE TABLE IF NOT EXISTS serma_projects (
  id TEXT PRIMARY KEY,
  entity_slug TEXT NOT NULL DEFAULT 'serma-btp',
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT '',
  client TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT 'Dakar',
  year TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  cover_url TEXT NOT NULL DEFAULT '',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_serma_projects_entity ON serma_projects (entity_slug, sort_order);

CREATE TABLE IF NOT EXISTS serma_raf_workspace (
  entity_slug TEXT PRIMARY KEY DEFAULT 'serma-btp',
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS serma_contacts (
  id BIGSERIAL PRIMARY KEY,
  entity_slug TEXT NOT NULL DEFAULT 'serma-btp',
  full_name TEXT NOT NULL,
  company TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'Nouveau',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_serma_contacts_entity ON serma_contacts (entity_slug, created_at DESC);

CREATE TABLE IF NOT EXISTS serma_appointments (
  id BIGSERIAL PRIMARY KEY,
  entity_slug TEXT NOT NULL DEFAULT 'serma-btp',
  full_name TEXT NOT NULL,
  company TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  preferred_date TEXT NOT NULL DEFAULT '',
  preferred_time TEXT NOT NULL DEFAULT '',
  topic TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Confirmé',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_serma_appointments_entity ON serma_appointments (entity_slug, created_at DESC);

CREATE TABLE IF NOT EXISTS serma_recruitments (
  id BIGSERIAL PRIMARY KEY,
  entity_slug TEXT NOT NULL DEFAULT 'serma-btp',
  full_name TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  position TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  cv_filename TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Reçue',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_serma_recruitments_entity ON serma_recruitments (entity_slug, created_at DESC);

INSERT INTO serma_schema_migrations (version)
VALUES ('2026_12_09_001_initial_serma_pg17')
ON CONFLICT (version) DO NOTHING;
