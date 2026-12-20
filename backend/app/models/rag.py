from datetime import datetime
from ..extensions import db


class KnowledgeDocument(db.Model):
    __tablename__ = "knowledge_documents"
    document_id = db.Column(db.BigInteger, primary_key=True)
    uploaded_by_user_id = db.Column(db.BigInteger, db.ForeignKey("users.user_id"), nullable=False)
    project_id = db.Column(db.BigInteger)
    company_id = db.Column(db.BigInteger)
    title = db.Column(db.String(255), nullable=False)
    storage_path = db.Column(db.String(500), nullable=False)
    access_scope = db.Column(db.String(30), default="Private", nullable=False)
    processing_status = db.Column(db.String(30), default="Pending", nullable=False)
    chroma_collection = db.Column(db.String(120), default="hunar_bridge_docs", nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)


class AIConversation(db.Model):
    __tablename__ = "ai_conversations"
    conversation_id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.user_id"), nullable=False)
    title = db.Column(db.String(200))
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)


class AIMessage(db.Model):
    __tablename__ = "ai_messages"
    message_id = db.Column(db.BigInteger, primary_key=True)
    conversation_id = db.Column(db.BigInteger, db.ForeignKey("ai_conversations.conversation_id"), nullable=False)
    sender_role = db.Column(db.String(20), nullable=False)
    content = db.Column(db.Text, nullable=False)
    citations_json = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)


class SkillGapReport(db.Model):
    __tablename__ = "skill_gap_reports"
    report_id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, nullable=False)
    target_role = db.Column(db.String(150), nullable=False)
    missing_skills_json = db.Column(db.Text, nullable=False)
    recommended_plan_json = db.Column(db.Text, nullable=False)
