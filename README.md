# HUNAR BRIDGE — Flask Backend & SQL Server Architecture

Production-structured Python Flask REST API with SQLAlchemy 2.x, pyodbc (ODBC Driver 18 for SQL Server), Flask-JWT-Extended, Marshmallow, ChromaDB RAG, and SSMS-executable SQL scripts.

## Quick Start
1. Create and populate `HunarBridgeDB` in **SSMS** by running `database/01_create_database.sql` through `database/10_stored_procedures.sql` in order (verify with `11_verification_queries.sql`).
2. Create a Python 3.11+ virtual environment and install dependencies:
   ```bash
   python -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Copy `.env.example` to `.env` and configure `DB_SERVER`, `DB_NAME`, and `GEMINI_API_KEY`.
4. Verify connectivity:
   ```bash
   python scripts/check_database.py
   ```
5. Create an administrator account (CLI-only; never public registration):
   ```bash
   python scripts/create_admin.py --email admin@hunarbridge.pk --name "System Admin" --password "StrongPassword123!"
   ```
6. Run the API:
   ```bash
   python run.py
   ```
