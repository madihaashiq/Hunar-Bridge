from app import create_app


class TestConfig:
    TESTING = True
    SECRET_KEY = "test-secret"
    JWT_SECRET_KEY = "test-jwt-secret"
    SQLALCHEMY_DATABASE_URI = "sqlite:///:memory:"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    CORS_ORIGINS = ["http://localhost:5173"]
    UPLOAD_FOLDER = "uploads"
    MAX_UPLOAD_BYTES = 10485760
    CHROMA_PERSIST_DIR = "chroma_data"
    GEMINI_API_KEY = ""
    DEBUG = False


def test_health_endpoint():
    app = create_app(TestConfig)
    client = app.test_client()
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.get_json()["success"] is True
