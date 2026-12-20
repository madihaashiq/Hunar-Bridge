import os
from flask import Flask, jsonify
from .config import Config
from .extensions import db, migrate, jwt, cors
from .middleware.error_handlers import register_error_handlers
from .routes.auth_routes import auth_bp
from .routes.student_routes import student_bp
from .routes.company_routes import company_bp
from .routes.project_routes import project_bp
from .routes.application_routes import application_bp
from .routes.team_routes import team_bp
from .routes.mentor_routes import mentor_bp
from .routes.submission_routes import submission_bp
from .routes.portfolio_routes import portfolio_bp
from .routes.rag_routes import rag_bp
from .routes.notification_routes import notification_bp
from .routes.admin_routes import admin_bp


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)
    os.makedirs(app.config["CHROMA_PERSIST_DIR"], exist_ok=True)

    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    cors.init_app(
        app,
        resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}},
        supports_credentials=True,
    )

    register_error_handlers(app)

    @app.get("/api/health")
    def health():
        return jsonify({"success": True, "message": "Hunar Bridge API healthy", "data": {"status": "ok"}})

    blueprints = [
        auth_bp,
        student_bp,
        company_bp,
        project_bp,
        application_bp,
        team_bp,
        mentor_bp,
        submission_bp,
        portfolio_bp,
        rag_bp,
        notification_bp,
        admin_bp,
    ]
    for bp in blueprints:
        app.register_blueprint(bp)

    return app
