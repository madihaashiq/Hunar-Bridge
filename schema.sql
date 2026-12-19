PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS gestures (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    label TEXT NOT NULL UNIQUE,
    phrase TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'general',
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS training_samples (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    gesture_id INTEGER NOT NULL,
    vector_path TEXT NOT NULL,
    source TEXT NOT NULL DEFAULT 'webcam',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (gesture_id) REFERENCES gestures(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS user_settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    speech_enabled INTEGER NOT NULL DEFAULT 1,
    confidence_threshold REAL NOT NULL DEFAULT 0.75,
    history_enabled INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS message_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    gesture_id INTEGER,
    gesture_label TEXT NOT NULL,
    output_text TEXT NOT NULL,
    confidence REAL,
    timestamp TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (gesture_id) REFERENCES gestures(id) ON DELETE SET NULL
);