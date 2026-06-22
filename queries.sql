-- =====================================================
-- QuizIQ – queries.sql
-- All SQL statements used by the backend
-- =====================================================

-- ── Table: users ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT    NOT NULL UNIQUE COLLATE NOCASE,
    email    TEXT    NOT NULL UNIQUE COLLATE NOCASE,
    password TEXT    NOT NULL,
    created  TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- ── Table: quiz_results ───────────────────────────────
CREATE TABLE IF NOT EXISTS quiz_results (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category   TEXT    NOT NULL,
    score      INTEGER NOT NULL,
    total      INTEGER NOT NULL DEFAULT 10,
    pct        INTEGER NOT NULL,
    played_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- ── Table: questions ──────────────────────────────────
CREATE TABLE IF NOT EXISTS questions (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    category   TEXT    NOT NULL,
    question   TEXT    NOT NULL,
    option_a   TEXT    NOT NULL,
    option_b   TEXT    NOT NULL,
    option_c   TEXT    NOT NULL,
    option_d   TEXT    NOT NULL,
    answer     INTEGER NOT NULL  -- 0=A, 1=B, 2=C, 3=D
);

-- ── Queries used at runtime ───────────────────────────

-- Register user
-- INSERT INTO users (username, email, password) VALUES (?, ?, ?);

-- Find user by username (login)
-- SELECT id, username, email, password FROM users WHERE username = ? COLLATE NOCASE;

-- Check username exists
-- SELECT id FROM users WHERE username = ? COLLATE NOCASE;

-- Check email exists
-- SELECT id FROM users WHERE email = ? COLLATE NOCASE;

-- Get questions by category (random 10)
-- SELECT id, question, option_a, option_b, option_c, option_d, answer
--   FROM questions WHERE category = ? ORDER BY RANDOM() LIMIT 10;

-- Save quiz result
-- INSERT INTO quiz_results (user_id, category, score, total, pct) VALUES (?, ?, ?, ?, ?);

-- Get quiz history for a user (newest first)
-- SELECT r.id, r.category, r.score, r.total, r.pct, r.played_at
--   FROM quiz_results r WHERE r.user_id = ? ORDER BY r.played_at DESC;

-- Get stats for a user
-- SELECT COUNT(*) as played,
--        MAX(score) as best,
--        ROUND(AVG(score), 1) as avg,
--        (SELECT score FROM quiz_results WHERE user_id = ? ORDER BY played_at DESC LIMIT 1) as last
--   FROM quiz_results WHERE user_id = ?;
