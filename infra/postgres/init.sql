-- Runs once, automatically, the FIRST time the postgres container initializes
-- an empty data volume. It will NOT re-run on subsequent restarts.
-- Table creation is intentionally left to agent_service/db/postgres.py so the
-- schema has a single source of truth in your application code.

CREATE EXTENSION IF NOT EXISTS vector;