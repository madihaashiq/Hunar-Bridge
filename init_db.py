import sqlite3
from pathlib import Path

DB_PATH = Path("silenttalk.db")
SCHEMA_PATH = Path("schema.sql")

conn = sqlite3.connect(DB_PATH)
conn.execute("PRAGMA foreign_keys = ON;")
conn.executescript(SCHEMA_PATH.read_text(encoding="utf-8"))

conn.execute(
    """
    INSERT OR IGNORE INTO user_settings (id, speech_enabled, confidence_threshold, history_enabled)
    VALUES (1, 1, 0.75, 1)
    """
)
conn.executemany(
    """
    INSERT OR IGNORE INTO gestures (label, phrase, category, is_active)
    VALUES (?, ?, ?, 1)
    """,
    [
        ("hello", "Hello, how are you?", "greeting"),
        ("help", "I need assistance.", "request"),
    ],
)
conn.commit()

tables = [
    row[0]
    for row in conn.execute(
        "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"
    )
]
print("Tables:", tables)
conn.close()