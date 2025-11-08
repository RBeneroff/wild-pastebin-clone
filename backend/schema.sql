-- create paste table
CREATE TABLE IF NOT EXISTS pastes (
  id VARCHAR(12) PRIMARY KEY,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP
);

-- create index for cleanup
CREATE INDEX IF NOT EXISTS idx_expires_at ON pastes(expires_at);