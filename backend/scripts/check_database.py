import os
import sys
from dotenv import load_dotenv
from sqlalchemy import text

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
load_dotenv()

from app import create_app
from app.extensions import db

app = create_app()
with app.app_context():
    result = db.session.execute(text("SELECT DB_NAME() AS db_name, @@VERSION AS version")).fetchone()
    print(f"Connected to SQL Server database: {result.db_name}")
