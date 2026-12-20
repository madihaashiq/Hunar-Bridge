import os
from urllib.parse import quote_plus


def build_sql_server_uri() -> str:
    server = os.getenv("DB_SERVER", "localhost\\SQLEXPRESS01")
    database = os.getenv("DB_NAME", "HunarBridgeDB")
    driver = os.getenv("DB_DRIVER", "ODBC Driver 18 for SQL Server")
    trust_cert = os.getenv("DB_TRUST_SERVER_CERT", "yes")
    use_windows_auth = os.getenv("DB_USE_WINDOWS_AUTH", "true").lower() == "true"

    if use_windows_auth:
        odbc_str = (
            f"DRIVER={{{driver}}};SERVER={server};DATABASE={database};"
            f"Trusted_Connection=yes;TrustServerCertificate={trust_cert};"
        )
    else:
        user = os.getenv("DB_USERNAME", "")
        password = os.getenv("DB_PASSWORD", "")
        odbc_str = (
            f"DRIVER={{{driver}}};SERVER={server};DATABASE={database};"
            f"UID={user};PWD={password};TrustServerCertificate={trust_cert};"
        )
    return f"mssql+pyodbc:///?odbc_connect={quote_plus(odbc_str)}"


class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "dev-jwt-secret-key")
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL") or build_sql_server_uri()
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {"pool_pre_ping": True, "pool_recycle": 1800}

    CORS_ORIGINS = [o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")]
    UPLOAD_FOLDER = os.getenv("UPLOAD_FOLDER", "uploads")
    MAX_UPLOAD_BYTES = int(os.getenv("MAX_UPLOAD_BYTES", str(10 * 1024 * 1024)))
    CHROMA_PERSIST_DIR = os.getenv("CHROMA_PERSIST_DIR", "chroma_data")
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
    DEBUG = os.getenv("FLASK_ENV", "development") == "development"
